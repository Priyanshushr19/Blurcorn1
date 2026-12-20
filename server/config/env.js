const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  clientUrl: process.env.CLIENT_URL || process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  mongodbUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  adminEmail: process.env.ADMIN_EMAIL || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
  adminName: process.env.ADMIN_NAME || 'Bluecorn Administrator',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
};

function validateEnv({ requireDb = true, requireJwt = true } = {}) {
  const missing = [];
  if (requireDb && !env.mongodbUri) missing.push('MONGODB_URI');
  if (requireJwt && (!env.jwtSecret || env.jwtSecret.length < 16)) {
    missing.push('JWT_SECRET (at least 16 characters)');
  }
  if (missing.length > 0) {
    console.warn(`[ENV] Missing required environment variables: ${missing.join(', ')}`);
    if (env.isProd) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
  }
}

module.exports = { env, validateEnv };
