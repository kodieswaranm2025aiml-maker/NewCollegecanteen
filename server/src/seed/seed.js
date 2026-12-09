/**
 * Seeds the database with an admin, a demo student, the sample menu (with generated
 * images) and ~60 days of sample orders so the analytics charts have data.
 *
 *   npm run seed            → wipe & seed everything
 *   npm run seed -- --keep-orders  → reseed foods/users only, keep orders
 */
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { connectDB } from '../config/db.js';
import Cart from '../models/Cart.js';
import Food from '../models/Food.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import { SEED_FOODS, foodSvg } from './foods.js';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const keepOrders = process.argv.includes('--keep-orders');
const reset = process.argv.includes('--reset');

async function seed() {
  if (env.isProd && !process.argv.includes('--force')) {
    console.error('Refusing to seed in production. Pass --force if you really mean it.');
    process.exit(1);
  }
  await connectDB();
  if (!keepOrders && !reset && (await Order.exists({}))) {
    throw new Error('Existing orders found. Use --keep-orders to preserve them or --reset to delete all seeded data and orders.');
  }

  // 1. Wipe
  await Promise.all([Food.deleteMany({}), Cart.deleteMany({}), keepOrders ? null : Order.deleteMany({})]);
  if (!keepOrders) {
    await User.deleteMany({ email: { $in: [process.env.ADMIN_EMAIL || 'admin@canteen.com', 'student@canteen.com'] } });
  }

  // 2. Users
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@canteen.com';
  const admin =
    (keepOrders && (await User.findOne({ email: adminEmail }))) ||
    (await User.create({
      name: 'Canteen Admin',
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
    }));
  const student =
    (keepOrders && (await User.findOne({ email: 'student@canteen.com' }))) ||
    (await User.create({
      name: 'Demo Student',
      email: 'student@canteen.com',
      password: 'Student@123',
      phone: '9876543210',
    }));
  const extraStudents = [];
  if (!keepOrders) {
    for (const [name, email] of [
      ['Arun Kumar', 'arun@canteen.com'],
      ['Priya S', 'priya@canteen.com'],
      ['Karthik R', 'karthik@canteen.com'],
      ['Divya M', 'divya@canteen.com'],
    ]) {
      await User.deleteOne({ email });
      extraStudents.push(await User.create({ name, email, password: 'Student@123' }));
    }
  }

  // 3. Foods
  const foods = await Food.insertMany(
    SEED_FOODS.map(([title, category, price, isVeg, isHealthy, protein, calories, emoji, description, featured]) => {
      return {
        title,
        category,
        price,
        isVeg,
        isHealthy,
        protein,
        calories,
        description,
        featured,
        image: `data:image/svg+xml;base64,${Buffer.from(foodSvg(emoji, category), 'utf8').toString('base64')}`,
        rating: Math.round((3.8 + Math.random() * 1.1) * 10) / 10,
        prepTime: category === 'Beverages' ? 5 : category === 'Meals' ? 15 : 10,
        deliveryTime: category === 'Beverages' ? 10 : category === 'Meals' ? 25 : 20,
        stockQuantity: 25 + Math.floor(Math.random() * 76),
        availability: title !== 'Chilli Chicken', // one sold-out item to demo the badge
      };
    })
  );

  // 4. Sample orders across the last 60 days (for analytics)
  if (!keepOrders) {
    const buyers = [student, ...extraStudents];
    const orders = [];
    const now = Date.now();
    for (let d = 60; d >= 0; d -= 1) {
      const perDay = 2 + Math.floor(Math.random() * 6);
      for (let n = 0; n < perDay; n += 1) {
        const lines = Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => pick(foods));
        const unique = [...new Map(lines.map((f) => [f._id.toString(), f])).values()];
        const items = unique.map((f) => ({
          food: f._id,
          title: f.title,
          price: f.price,
          quantity: 1 + Math.floor(Math.random() * 2),
          image: f.image,
          category: f.category,
        }));
        const createdAt = new Date(now - d * 86400000 - Math.floor(Math.random() * 8) * 3600000);
        let status = 'Completed';
        if (d === 0) status = pick(['Placed', 'Accepted', 'Preparing', 'Ready', 'Completed']);
        else if (Math.random() < 0.06) status = 'Rejected';
        orders.push({
          userId: pick(buyers)._id,
          items,
          totalPrice: items.reduce((s, i) => s + i.price * i.quantity, 0),
          status,
          paymentMethod: pick(['cash', 'upi', 'upi', 'card']),
          paymentStatus: status === 'Completed' ? 'paid' : 'pending',
          fulfillment: Math.random() < 0.8 ? 'pickup' : 'delivery',
          deliveryLocation: '',
          statusHistory: [{ status: 'Placed', at: createdAt }, ...(status !== 'Placed' ? [{ status, at: createdAt }] : [])],
          createdAt,
          updatedAt: createdAt,
        });
      }
    }
    orders.forEach((o) => {
      if (o.fulfillment === 'delivery') o.deliveryLocation = pick(['Block A, Room 101', 'Library', 'CSE Lab 2', 'Hostel B']);
    });
    // create() one by one so the pre-validate hook assigns order numbers
    for (const o of orders) await new Order(o).save({ timestamps: false });

    // orderCount = real popularity from sample orders
    const counts = await Order.aggregate([
      { $match: { status: { $nin: ['Rejected', 'Cancelled'] } } },
      { $unwind: '$items' },
      { $group: { _id: '$items.food', qty: { $sum: '$items.quantity' } } },
    ]);
    await Food.bulkWrite(counts.map((c) => ({ updateOne: { filter: { _id: c._id }, update: { orderCount: c.qty } } })));
    console.log(`🧾 Orders: ${orders.length}`);
  }

  console.log(`🍽️  Foods: ${foods.length}`);
  console.log(`👤 Admin:   ${admin.email} / ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);
  console.log(`🎓 Student: ${student.email} / Student@123`);
  console.log('✅ Seed complete');
  await mongoose.connection.close();
}

seed().catch(async (err) => {
  console.error('❌ Seed failed:', err);
  await mongoose.connection.close();
  process.exit(1);
});
