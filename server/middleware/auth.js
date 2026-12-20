const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { env } = require('../config/env');

const COOKIE_NAME = 'bluecorn_admin_token';

function signToken(adminId) {
  return jwt.sign({ id: adminId, role: 'ADMIN' }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

function getCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
}

async function requireAdmin(req, res, next) {
  try {
    let token = req.cookies?.[COOKIE_NAME];

    if (!token && req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    const decoded = jwt.verify(token, env.jwtSecret);
    if (decoded.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    const admin = await Admin.findById(decoded.id).select('_id name email role lastLoginAt');
    if (!admin || admin.role !== 'ADMIN') {
      return res.status(401).json({ success: false, message: 'Invalid or expired session.' });
    }

    req.admin = admin;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired session.' });
  }
}

module.exports = { COOKIE_NAME, signToken, getCookieOptions, requireAdmin };
