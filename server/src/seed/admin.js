import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';

async function ensureAdmin() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  if (!email || !password || password.length < 8) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 8 characters) in server/.env before running npm run seed:admin.');
  }
  if (env.isProd && !process.argv.includes('--force')) {
    throw new Error('Production admin bootstrap requires: npm run seed:admin -- --force');
  }

  await connectDB();
  let admin = await User.findOne({ email }).select('+password');
  if (!admin) {
    admin = new User({ name: 'Canteen Admin', email, password, role: 'admin' });
  } else {
    admin.role = 'admin';
    admin.password = password;
    if (!admin.name) admin.name = 'Canteen Admin';
  }
  await admin.save();
  console.log(`Admin account ready: ${admin.email}`);
  console.log('Use the configured ADMIN_PASSWORD at /admin/login.');
  await mongoose.connection.close();
}

ensureAdmin().catch(async (error) => {
  console.error('Admin setup failed:', error.message);
  await mongoose.connection.close();
  process.exit(1);
});
