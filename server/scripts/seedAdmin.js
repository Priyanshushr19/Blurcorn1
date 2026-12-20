/**
 * Secure Single-Admin Seed Script.
 * Reads credentials strictly from environment variables (never hardcoded).
 * Refuses to create a second administrator if one already exists.
 *
 * Usage:
 *   cd server
 *   npm run seed:admin
 */
const mongoose = require('mongoose');
const { env } = require('../config/env');
const Admin = require('../models/Admin');
const CompanySettings = require('../models/CompanySettings');

async function seedAdmin() {
  if (!env.mongodbUri) {
    throw new Error('MONGODB_URI is required in server/.env');
  }
  if (!env.adminEmail || !env.adminPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in server/.env');
  }
  if (env.adminPassword.length < 8) {
    throw new Error('ADMIN_PASSWORD must be at least 8 characters long.');
  }

  await mongoose.connect(env.mongodbUri);

  // Ensure singleton company settings exists
  await CompanySettings.getSingleton();

  const existing = await Admin.findOne();
  if (existing) {
    console.log(`[SEED] Administrator already exists (${existing.email}). Single-admin rule enforced — no duplicate created.`);
    await mongoose.disconnect();
    return;
  }

  const admin = await Admin.create({
    name: env.adminName,
    email: env.adminEmail.toLowerCase().trim(),
    password: env.adminPassword,
    role: 'ADMIN',
  });

  console.log(`[SEED] Single administrator created successfully: ${admin.email}`);
  await mongoose.disconnect();
}

seedAdmin().catch(async (err) => {
  console.error('[SEED ERROR]', err.message);
  try {
    await mongoose.disconnect();
  } catch {
    // ignore
  }
  process.exit(1);
});
