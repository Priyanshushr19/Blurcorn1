const Admin = require('../models/Admin');
const { COOKIE_NAME, signToken, getCookieOptions } = require('../middleware/auth');
const { isValidEmail } = require('../utils/validators');

// POST /api/admin/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    if (!email || !password || !isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email and password.',
      });
    }

    const admin = await Admin.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await admin.comparePassword(String(password));
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = signToken(admin._id);
    res.cookie(COOKIE_NAME, token, getCookieOptions());

    res.json({
      success: true,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

// POST /api/admin/auth/logout
function logout(_req, res) {
  res.clearCookie(COOKIE_NAME, {
    ...getCookieOptions(),
    maxAge: 0,
  });
  res.json({ success: true, message: 'Logged out successfully.' });
}

// GET /api/admin/auth/me
function me(req, res) {
  res.json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
}

// Explicitly block any registration attempt
function blockRegistration(_req, res) {
  res.status(403).json({
    success: false,
    message: 'Public admin registration is disabled. Only one administrator account is permitted.',
  });
}

// PUT /api/admin/auth/password
async function updatePassword(req, res, next) {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body || {};

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.',
      });
    }
    if (String(newPassword).length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long.',
      });
    }
    if (confirmPassword !== undefined && newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password and confirm password do not match.',
      });
    }

    const admin = await Admin.findById(req.admin._id).select('+password');
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Administrator account not found.' });
    }

    const isMatch = await admin.comparePassword(String(currentPassword));
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    admin.password = String(newPassword);
    await admin.save();

    res.json({ success: true, message: 'Password updated successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { login, logout, me, updatePassword, blockRegistration };
