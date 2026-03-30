const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/lumiere';

const products = [
  {
    name: 'Velvet Rose Serum',
    category: 'Serums',
    price: 89,
    originalPrice: 120,
    description: 'A luxurious anti-aging serum infused with Bulgarian rose extract and hyaluronic acid. Visibly reduces fine lines and restores a luminous, youthful glow.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
    rating: 4.8,
    reviews: 124,
    badge: 'Best Seller',
  },
  {
    name: 'Golden Hour Facial Oil',
    category: 'Oils',
    price: 68,
    description: 'Lightweight 24K gold-infused facial oil that illuminates skin with a radiant, dewy finish. Packed with vitamin E and jojoba extracts.',
    image: 'https://images.unsplash.com/photo-1629380106825-771f7aefc6fb?w=600&q=80',
    rating: 4.9,
    reviews: 87,
    badge: 'New',
  },
  {
    name: 'Pearl Luminosity Cream',
    category: 'Moisturizers',
    price: 112,
    originalPrice: 145,
    description: 'Rich yet lightweight day cream with pearl extract and peptides. Creates a silky, luminous veil that blurs imperfections.',
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80',
    rating: 4.7,
    reviews: 201,
  },
  {
    name: 'Midnight Repair Mask',
    category: 'Masks',
    price: 55,
    description: 'Overnight sleeping mask with retinol, ceramides, and lavender. Wake up to visibly plumper, smoother skin every morning.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80',
    rating: 4.6,
    reviews: 56,
    badge: 'Staff Pick',
  },
  {
    name: 'Satin Glow Exfoliant',
    category: 'Exfoliants',
    price: 42,
    description: 'Gentle AHA/BHA exfoliant with papaya enzymes. Reveals luminous, even-toned skin without irritation.',
    image: 'https://images.unsplash.com/photo-1556228578-626f9e1a3b77?w=600&q=80',
    rating: 4.5,
    reviews: 98,
  },
  {
    name: 'Fleur de Soie Toner',
    category: 'Toners',
    price: 38,
    originalPrice: 50,
    description: 'Alcohol-free toner with silk protein and floral waters. Preps skin, refines pores, and delivers an instant glow.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    rating: 4.8,
    reviews: 143,
    badge: 'Sale',
  },
  {
    name: 'Ivory Cloud Cleanser',
    category: 'Cleansers',
    price: 32,
    description: 'Creamy whipped cleanser that melts makeup and impurities while leaving skin soft, balanced, and perfectly clean.',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80',
    rating: 4.9,
    reviews: 215,
    badge: 'Best Seller',
  },
  {
    name: 'Rose Quartz Eye Cream',
    category: 'Eye Care',
    price: 74,
    description: 'Delicate eye cream with rose quartz peptides and caffeine. Diminishes dark circles and puffiness for a bright, awakened gaze.',
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&q=80',
    rating: 4.7,
    reviews: 67,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany({});
    await User.deleteMany({});

    const inserted = await Product.insertMany(products);
    console.log(`✅ Seeded ${inserted.length} products`);

    await User.create({
      name: 'Admin User',
      email: 'admin@lumiere.com',
      password: 'admin123',
      role: 'admin',
    });
    await User.create({
      name: 'Demo User',
      email: 'demo@lumiere.com',
      password: 'demo123',
    });
    console.log('✅ Seeded 2 users (admin@lumiere.com / admin123, demo@lumiere.com / demo123)');

    mongoose.disconnect();
    console.log('🌸 Seeding complete!');
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();
