import User from '../models/User.js';
import Food from '../models/Food.js';
import { SEED_FOODS, foodSvg } from './foods.js';

/**
 * Safe production bootstrap:
 * - Ensures the configured admin exists (does not touch other users).
 * - Adds the starter menu only when the foods collection is empty.
 * Existing menu items and orders are never deleted.
 */
export async function bootstrapProductionData() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';

  if (email && password) {
    if (password.length < 8) {
      throw new Error('ADMIN_PASSWORD must contain at least 8 characters.');
    }

    let admin = await User.findOne({ email }).select('+password');
    if (!admin) {
      admin = new User({ name: 'Canteen Admin', email, password, role: 'admin' });
    } else {
      admin.role = 'admin';
      // Only update the password when explicitly configured in deployment env.
      if (!(await admin.matchPassword(password))) admin.password = password;
    }
    await admin.save();
    console.log(`Admin account ensured for ${email}`);
  } else {
    console.warn('ADMIN_EMAIL/ADMIN_PASSWORD not set; automatic admin bootstrap skipped.');
  }

  const foodCount = await Food.countDocuments();
  if (foodCount === 0) {
    const docs = SEED_FOODS.map(
      ([title, category, price, isVeg, isHealthy, protein, calories, emoji, description, featured]) => ({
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
        rating: 4.5,
        prepTime: category === 'Beverages' ? 5 : category === 'Meals' ? 15 : 10,
        deliveryTime: category === 'Beverages' ? 10 : category === 'Meals' ? 25 : 20,
        stockQuantity: 50,
        availability: true,
      })
    );
    await Food.insertMany(docs);
    console.log(`Starter menu created: ${docs.length} food items`);
  } else {
    console.log(`Menu already contains ${foodCount} items; leaving it unchanged.`);
  }
}
