const mongoose = require('mongoose');
const { env } = require('./env');

async function connectDB() {
  if (!env.mongodbUri) {
    console.warn('[DB] MONGODB_URI is not set. Database connection skipped until configured.');
    return false;
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(env.mongodbUri, {
      autoIndex: !env.isProd,
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    console.error('[DB] MongoDB connection error:', err.message);
    if (env.isProd) process.exit(1);
    return false;
  }
}

module.exports = connectDB;
