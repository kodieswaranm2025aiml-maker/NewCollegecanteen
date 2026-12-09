// Sample menu: [title, category, price, isVeg, isHealthy, protein(g), calories, emoji, description, featured]
export const SEED_FOODS = [
  ['Masala Dosa', 'Breakfast', 45, true, false, 7, 380, '🥞', 'Crispy rice crepe stuffed with spiced potato, served with sambar and coconut chutney.', true],
  ['Idli Sambar (2 pcs)', 'Breakfast', 30, true, true, 6, 220, '🍚', 'Soft steamed rice cakes with hot sambar and chutney. Light and filling.', false],
  ['Pongal', 'Breakfast', 35, true, false, 8, 350, '🍲', 'Ghee pongal with pepper, cumin and cashew, served with chutney.', false],
  ['Poori Masala', 'Breakfast', 40, true, false, 7, 420, '🫓', 'Two fluffy pooris with potato masala.', false],
  ['Egg Omelette', 'Breakfast', 30, false, true, 13, 200, '🍳', 'Two-egg omelette with onion, chilli and coriander.', false],

  ['Veg Meals', 'Meals', 80, true, false, 12, 650, '🍛', 'Rice, sambar, rasam, poriyal, kootu, curd, papad and pickle.', true],
  ['Chicken Biryani', 'Meals', 120, false, false, 28, 750, '🍗', 'Dum biryani with tender chicken, served with raita and brinjal gravy.', true],
  ['Egg Biryani', 'Meals', 90, false, false, 18, 650, '🥚', 'Fragrant biryani rice with two masala eggs and raita.', false],
  ['Curd Rice', 'Meals', 40, true, true, 7, 300, '🍚', 'Cool curd rice tempered with mustard and curry leaves.', false],
  ['Chapati Kurma (2 pcs)', 'Meals', 45, true, true, 9, 360, '🫓', 'Soft wheat chapatis with mixed vegetable kurma.', false],

  ['Veg Roll', 'Rolls & Wraps', 40, true, false, 8, 330, '🌯', 'Paratha roll with spiced veggies, onion and mint mayo.', true],
  ['Paneer Tikka Roll', 'Rolls & Wraps', 60, true, false, 16, 420, '🌯', 'Smoky paneer tikka wrapped with onions and green chutney.', false],
  ['Chicken Roll', 'Rolls & Wraps', 65, false, false, 22, 450, '🌯', 'Grilled chicken strips, onion and mayo in a flaky paratha.', true],
  ['Egg Roll', 'Rolls & Wraps', 45, false, false, 13, 380, '🌯', 'Egg-coated paratha rolled with onions and sauces.', false],

  ['Veg Fried Rice', 'Chinese', 60, true, false, 8, 480, '🍚', 'Wok-tossed rice with vegetables and soy.', false],
  ['Chicken Fried Rice', 'Chinese', 85, false, false, 22, 560, '🍚', 'Wok fried rice with chicken, egg and spring onion.', false],
  ['Veg Noodles', 'Chinese', 55, true, false, 8, 450, '🍜', 'Hakka noodles with crunchy vegetables.', false],
  ['Gobi Manchurian', 'Chinese', 50, true, false, 5, 360, '🥦', 'Crispy cauliflower tossed in tangy Manchurian sauce.', false],
  ['Chilli Chicken', 'Chinese', 90, false, false, 25, 420, '🌶️', 'Indo-Chinese chicken with capsicum and onion.', false],

  ['Veg Sandwich', 'Snacks', 30, true, true, 6, 250, '🥪', 'Grilled sandwich with cucumber, tomato, potato and mint chutney.', true],
  ['Samosa (2 pcs)', 'Snacks', 20, true, false, 4, 300, '🥟', 'Crispy pastry stuffed with spiced potatoes and peas.', false],
  ['Vada (2 pcs)', 'Snacks', 20, true, false, 5, 280, '🍩', 'Crispy medu vada with coconut chutney.', false],
  ['Sprouts Salad', 'Snacks', 35, true, true, 12, 180, '🥗', 'Moong sprouts, tomato, onion, lemon and chaat masala.', true],
  ['Boiled Eggs (2 pcs)', 'Snacks', 25, false, true, 12, 155, '🥚', 'Two boiled eggs with pepper and salt.', false],
  ['Paneer Puff', 'Snacks', 25, true, false, 7, 290, '🥐', 'Flaky puff pastry with spicy paneer filling.', false],
  ['French Fries', 'Snacks', 45, true, false, 3, 365, '🍟', 'Crispy salted fries with ketchup.', false],

  ['Fresh Lime Juice', 'Beverages', 20, true, true, 0, 60, '🍋', 'Freshly squeezed lime with a hint of mint. Sweet or salted.', false],
  ['Fresh Fruit Juice', 'Beverages', 30, true, true, 1, 120, '🧃', 'Seasonal fresh fruit juice with no added colour.', true],
  ['Masala Tea', 'Beverages', 12, true, false, 2, 90, '🍵', 'Hot ginger-cardamom tea.', false],
  ['Filter Coffee', 'Beverages', 15, true, false, 2, 100, '☕', 'Strong South Indian filter coffee.', false],
  ['Banana Milkshake', 'Beverages', 40, true, true, 8, 260, '🥤', 'Thick banana shake made with chilled milk.', false],
  ['Buttermilk', 'Beverages', 15, true, true, 3, 50, '🥛', 'Spiced buttermilk with curry leaves and ginger.', false],

  ['Gulab Jamun (2 pcs)', 'Desserts', 25, true, false, 3, 300, '🍡', 'Soft khoya dumplings in rose syrup.', false],
  ['Fruit Bowl', 'Desserts', 35, true, true, 2, 140, '🍉', 'Fresh cut seasonal fruits.', false],
  ['Ice Cream Cup', 'Desserts', 30, true, false, 3, 210, '🍨', 'Vanilla or chocolate ice cream cup.', false],

  // Tamil Nadu regional favourites
  ['Kal Dosa (2 pcs)', 'Breakfast', 35, true, false, 6, 310, '🥞', 'Soft kal dosa with coconut chutney and sambar.', true],
  ['Ghee Roast Dosa', 'Breakfast', 55, true, false, 7, 390, '🥞', 'Crispy dosa roasted with aromatic ghee.', true],
  ['Onion Uttapam', 'Breakfast', 45, true, false, 7, 340, '🫓', 'Rice-lentil pancake topped with onion and tomato.', false],
  ['Rava Upma', 'Breakfast', 30, true, true, 5, 260, '🍲', 'Tamil-style semolina upma with vegetables.', false],
  ['Kuzhi Paniyaram (6 pcs)', 'Breakfast', 40, true, false, 6, 320, '🥘', 'Traditional paniyaram with spicy chutney.', false],
  ['Idiyappam (3 pcs)', 'Breakfast', 40, true, true, 5, 280, '🍜', 'Soft string hoppers with coconut milk.', false],
  ['Kanchipuram Idli', 'Breakfast', 35, true, true, 6, 250, '🍚', 'Pepper and cumin seasoned steamed idlis.', false],
  ['Ragi Dosa', 'Breakfast', 45, true, true, 7, 290, '🥞', 'Finger-millet dosa with chutney.', false],
  ['Sambar Sadam', 'Meals', 55, true, true, 8, 430, '🍛', 'Rice cooked with dal, vegetables and sambar spices.', true],
  ['Lemon Rice', 'Meals', 40, true, true, 6, 360, '🍋', 'Tangy rice with lemon, peanuts and curry leaves.', false],
  ['Puliyodarai', 'Meals', 45, true, true, 7, 390, '🍚', 'Traditional tamarind rice with roasted spices.', false],
  ['Coconut Rice', 'Meals', 45, true, true, 5, 370, '🥥', 'Rice tossed with coconut and curry leaves.', false],
  ['Tomato Rice', 'Meals', 40, true, true, 5, 350, '🍅', 'South Indian tomato rice with spices.', false],
  ['Keerai Kootu Meals', 'Meals', 75, true, true, 12, 520, '🥬', 'Rice with spinach kootu, poriyal, rasam and curd.', false],
  ['Fish Meals', 'Meals', 140, false, false, 30, 760, '🐟', 'Rice, fish curry, fish fry, poriyal and rasam.', true],
  ['Chicken 65', 'Meals', 100, false, false, 25, 480, '🍗', 'Crispy Tamil-style boneless chicken fry.', false],
  ['Mutton Biryani', 'Meals', 160, false, false, 29, 820, '🍖', 'Seeraga samba biryani with tender spiced mutton.', true],
  ['Kuska', 'Meals', 75, true, false, 8, 520, '🍚', 'Aromatic biryani rice with brinjal gravy.', false],
  ['Parotta Salna (2 pcs)', 'Meals', 55, true, false, 8, 480, '🫓', 'Flaky layered parottas with spicy salna.', true],
  ['Kothu Parotta', 'Meals', 85, false, false, 18, 620, '🍳', 'Chopped parotta tossed with egg, onion and salna.', true],
  ['Masala Vadai (2 pcs)', 'Snacks', 25, true, false, 6, 290, '🧆', 'Crispy chana dal fritters with onion and fennel.', true],
  ['Sundal', 'Snacks', 25, true, true, 7, 180, '🥗', 'Boiled chickpeas tempered with mustard and coconut.', false],
  ['Milagai Bajji (2 pcs)', 'Snacks', 25, true, false, 3, 240, '🌶️', 'Chennai beach-style chilli fritters.', false],
  ['Sakkarai Pongal', 'Desserts', 35, true, false, 5, 290, '🍚', 'Sweet rice and moong dal pongal with jaggery.', true],
  ['Paal Payasam', 'Desserts', 35, true, false, 5, 240, '🥛', 'Creamy South Indian milk and rice pudding.', false],
  ['Mysore Pak', 'Desserts', 25, true, false, 3, 190, '🍮', 'Traditional ghee-rich gram flour sweet.', false],
  ['Jigarthanda', 'Beverages', 55, true, false, 5, 260, '🥤', 'Madurai-style chilled milk drink with nannari and ice cream.', true],
  ['Panagam', 'Beverages', 20, true, true, 0, 75, '🥤', 'Jaggery, dry ginger and cardamom summer drink.', false],
  ['Nannari Sarbath', 'Beverages', 25, true, true, 0, 90, '🥤', 'Traditional herbal sarsaparilla cooler.', false],
  ['Sukku Malli Coffee', 'Beverages', 18, true, true, 0, 35, '☕', 'Dry ginger and coriander herbal coffee.', false],

];

const PALETTES = {
  Breakfast: ['#fff4e0', '#ffd8a8'],
  Meals: ['#fff0e6', '#ffc9a3'],
  'Rolls & Wraps': ['#fff3d6', '#ffd27a'],
  Chinese: ['#ffe8e3', '#ffb3a3'],
  Snacks: ['#fff7d6', '#ffe08a'],
  Beverages: ['#e6f7f2', '#a8e6cf'],
  Desserts: ['#fde8f1', '#f8bbd9'],
};

/** Creates a simple illustrated SVG so the project works without any external image hosting. */
export function foodSvg(emoji, category) {
  const [a, b] = PALETTES[category] || ['#f3f4f6', '#e5e7eb'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#g)"/>
  <circle cx="300" cy="235" r="150" fill="#ffffff" opacity="0.55"/>
  <circle cx="300" cy="235" r="118" fill="#ffffff" opacity="0.7"/>
  <text x="300" y="235" font-size="150" text-anchor="middle" dominant-baseline="central"
    font-family="'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif">${emoji}</text>
</svg>`;
}
