import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
import { pool } from '../config/postgress.js';
import { Item, User, Profile } from './models.js';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const mockItems = [
  // --- ENTERTAINMENT DOMAIN ---
  {
    id: 'movie_inception',
    title: 'Inception',
    type: 'entertainment',
    category: 'Movies',
    genres: ['Sci-Fi', 'Thriller'],
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500',
    metadata: { duration: '2h 28m', year: 2010, rating: '8.8/10' }
  },
  {
    id: 'movie_interstellar',
    title: 'Interstellar',
    type: 'entertainment',
    category: 'Movies',
    genres: ['Sci-Fi', 'Adventure'],
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500',
    metadata: { duration: '2h 49m', year: 2014, rating: '8.6/10' }
  },
  {
    id: 'movie_dark_knight',
    title: 'The Dark Knight',
    type: 'entertainment',
    category: 'Movies',
    genres: ['Action', 'Crime', 'Drama'],
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    imageUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500',
    metadata: { duration: '2h 32m', year: 2008, rating: '9.0/10' }
  },
  {
    id: 'movie_social_dilemma',
    title: 'The Social Dilemma',
    type: 'entertainment',
    category: 'Documentaries',
    genres: ['Technology', 'Society'],
    description: 'Explores the dangerous human impact of social networking, with tech experts sounding the alarm on their own creations.',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500',
    metadata: { duration: '1h 33m', year: 2020, rating: '7.6/10' }
  },
  {
    id: 'movie_code_world',
    title: 'The Code that Changed the World',
    type: 'entertainment',
    category: 'Documentaries',
    genres: ['Technology', 'History'],
    description: 'A deep dive into the history of programming languages and the software developers who shaped modern computing.',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500',
    metadata: { duration: '1h 15m', year: 2021, rating: '7.2/10' }
  },

  // --- EDUCATION DOMAIN ---
  {
    id: 'course_python_beginners',
    title: 'Python for Beginners',
    type: 'learning',
    category: 'Programming',
    genres: ['Coding', 'Python'],
    description: 'Learn the fundamentals of Python programming from scratch. Perfect for absolute beginners.',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500',
    metadata: { instructor: 'Andrew Ng', level: 'Beginner', duration: '4 weeks' }
  },
  {
    id: 'course_python_datascience',
    title: 'Python for Data Science',
    type: 'learning',
    category: 'Programming/Data Science',
    genres: ['Coding', 'Python', 'Data Science'],
    description: 'Learn how to use Python libraries like NumPy and Pandas to analyze data and build statistical visualizations.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
    metadata: { instructor: 'Andrew Ng', level: 'Intermediate', duration: '6 weeks' }
  },
  {
    id: 'course_ml_fundamentals',
    title: 'Machine Learning Fundamentals',
    type: 'learning',
    category: 'AI/ML',
    genres: ['AI/ML', 'Math'],
    description: 'A comprehensive introduction to machine learning algorithms, training techniques, and practical model deployments.',
    imageUrl: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=500',
    metadata: { instructor: 'Andrew Ng', level: 'Intermediate', duration: '6 weeks' }
  },
  {
    id: 'course_deep_learning',
    title: 'Introduction to Deep Learning',
    type: 'learning',
    category: 'AI/ML',
    genres: ['AI/ML', 'Neural Networks'],
    description: 'Master neural network architectures, backpropagation, CNNs, and sequence models using TensorFlow.',
    imageUrl: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=500',
    metadata: { instructor: 'Geoffrey Hinton', level: 'Advanced', duration: '8 weeks' }
  },
  {
    id: 'course_digital_privacy',
    title: 'Digital Privacy & Security',
    type: 'learning',
    category: 'Cybersecurity',
    genres: ['Privacy', 'Cybersecurity'],
    description: 'Learn how to secure your digital footprint, use cryptography, and design privacy-preserving software.',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500',
    metadata: { instructor: 'Edward Snowden', level: 'Beginner', duration: '3 weeks' }
  },

  // --- E-COMMERCE DOMAIN ---
  {
    id: 'product_sony_xm5',
    title: 'Sony WH-1000XM5 Headphones',
    type: 'shopping',
    category: 'Electronics',
    genres: ['Audio', 'Travel', 'Premium'],
    description: 'Industry-leading noise-canceling wireless headphones with exceptional sound clarity and hands-free calls.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    price: 29999,
    metadata: { rating: 4.6, stock: 12, category: 'Premium Headphones' }
  },
  {
    id: 'product_bose_qc45',
    title: 'Bose QC45 Headphones',
    type: 'shopping',
    category: 'Electronics',
    genres: ['Audio', 'Comfort'],
    description: 'Iconic quiet. Comfort. And sound. The original noise-canceling headphones are back with better active noise control.',
    imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
    price: 24999,
    metadata: { rating: 4.5, stock: 5, category: 'Premium Headphones' }
  },
  {
    id: 'product_laptop_bag',
    title: 'Laptop Bag',
    type: 'shopping',
    category: 'Accessories',
    genres: ['Travel', 'Office'],
    description: 'Water-resistant laptop backpack with built-in USB charging port, fitting up to 15.6-inch computers.',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    price: 2499,
    metadata: { rating: 4.4, stock: 2, category: 'Office Accessories' }
  },
  {
    id: 'product_python_book',
    title: 'Python Programming Book',
    type: 'shopping',
    category: 'Books',
    genres: ['Coding', 'Reference'],
    description: 'Learn Python programming the smart way with exercises and realistic project builds.',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
    price: 1499,
    metadata: { rating: 4.8, stock: 30, category: 'Coding Literature' }
  },
  {
    id: 'product_fitbit',
    title: 'Fitbit Charge 5',
    type: 'shopping',
    category: 'Electronics',
    genres: ['Wearables', 'Fitness'],
    description: 'Advanced fitness and health tracker with built-in GPS, stress management tools, and sleep tracking.',
    imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
    price: 14999,
    metadata: { rating: 4.2, stock: 15, category: 'Wearables' }
  },
  {
    id: 'product_vpn',
    title: 'VPN Subscription 1-Year',
    type: 'shopping',
    category: 'Subscriptions',
    genres: ['Privacy', 'Digital Services'],
    description: 'High-speed secure VPN service for up to 5 devices, protecting your privacy online.',
    imageUrl: 'https://images.unsplash.com/photo-1601597111158-2fceff270190?w=500',
    price: 3999,
    metadata: { rating: 4.7, stock: 9999, category: 'Digital Services' }
  }
];

async function seed() {
  try {
    console.log('=== ThikSync Database Seed ===');
    console.log('Dropping and recreating schema...');

    // Read and execute the schema SQL
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schemaSql = readFileSync(schemaPath, 'utf-8');

    // Drop existing tables in reverse dependency order
    await pool.query(`
      DROP TABLE IF EXISTS notifications   CASCADE;
      DROP TABLE IF EXISTS purchases       CASCADE;
      DROP TABLE IF EXISTS carts           CASCADE;
      DROP TABLE IF EXISTS enrollments     CASCADE;
      DROP TABLE IF EXISTS interactions    CASCADE;
      DROP TABLE IF EXISTS profiles        CASCADE;
      DROP TABLE IF EXISTS items           CASCADE;
      DROP TABLE IF EXISTS users           CASCADE;
    `);
    console.log('Tables dropped.');

    await pool.query(schemaSql);
    console.log('Schema created successfully.');

    console.log(`Seeding ${mockItems.length} catalog items...`);
    for (const item of mockItems) {
      await Item.create(item);
    }
    console.log(`✓ Seeded ${mockItems.length} items.`);

    console.log('Creating demo user...');
    const hashedPassword = await bcrypt.hash('password123', 10);

    const user = await User.create({
      id: '00000000-0000-0000-0000-000000000001',
      username: 'alex',
      email: 'alex@example.com',
      password: hashedPassword,
      isAnonymous: false
    });

    await Profile.create({
      userId: user.id,
      ageGroup: '18-25',
      location: 'Bengaluru, India',
      timezone: 'Asia/Kolkata',
      timePreferences: { mostActive: ['evening'] },
      devicePreferences: { primary: 'mobile' },
      interests: {
        entertainment: ['Sci-Fi', 'Technology'],
        education: ['Coding', 'Python'],
        shopping: ['Electronics']
      },
      privacyLevel: 'medium',
      dataSharing: { crossDomain: true, analytics: true, thirdParty: false }
    });

    console.log('✓ Demo user "alex@example.com" / "password123" created.');
    console.log('\n=== Seeding completed successfully! ===');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
