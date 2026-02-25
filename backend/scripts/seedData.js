/**
 * Seed Database with Sample Products
 * Run: node scripts/seedData.js
 * This will populate MongoDB with sample Saheli Bangles products
 */

const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Product = require('../models/Product');
const User = require('../models/User');
const Admin = require('../models/Admin');

// Sample products data
const sampleProducts = [
  {
    name: 'Golden Floral Bangles Set',
    description: 'Beautiful golden bangles with intricate floral designs. Perfect for weddings and special occasions.',
    category: 'Bangles',
    price: 899,
    originalPrice: 1299,
    discount: 31,
    materials: ['Brass', 'Gold Plating'],
    colors: ['Gold'],
    sizes: ['2.2', '2.4', '2.6', '2.8'],
    stock: 50,
    images: ['https://via.placeholder.com/400?text=Golden+Floral+Bangles+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Golden+Floral+Bangles',
    sku: 'SB-GFB-001',
    description_short: 'Traditional golden floral design bangles',
    rating: 4.5,
    reviews_count: 24,
    isFeatured: true,
    isNewArrival: true,
    isBestseller: false,
    occasion: ['Wedding', 'Festival'],
    tags: ['gold', 'floral', 'traditional']
  },
  {
    name: 'Pearl White Bridal Earrings',
    description: 'Elegant pearl white earrings with diamond-like stones. Perfect for bridal look.',
    category: 'Earrings',
    price: 599,
    originalPrice: 899,
    discount: 33,
    materials: ['Alloy', 'Pearl'],
    colors: ['White'],
    sizes: ['One Size'],
    stock: 75,
    images: ['https://via.placeholder.com/400?text=Pearl+White+Earrings+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Pearl+White+Earrings',
    sku: 'SB-PWE-001',
    description_short: 'Elegant pearl white bridal earrings',
    rating: 4.7,
    reviews_count: 18,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: true,
    occasion: ['Wedding', 'Party'],
    tags: ['pearl', 'white', 'bridal']
  },
  {
    name: 'Multi-Color Glass Bangles',
    description: 'Colorful glass bangles with traditional patterns. Lightweight and comfortable for daily wear.',
    category: 'Bangles',
    price: 299,
    originalPrice: 499,
    discount: 40,
    materials: ['Glass'],
    colors: ['Pink', 'Green', 'Blue', 'Purple'],
    sizes: ['2.2', '2.4', '2.6', '2.8'],
    stock: 200,
    images: ['https://via.placeholder.com/400?text=Multi+Color+Glass+Bangles+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Multi+Color+Glass',
    sku: 'SB-MCG-001',
    description_short: 'Colorful traditional glass bangles',
    rating: 4.2,
    reviews_count: 42,
    isFeatured: false,
    isNewArrival: true,
    isBestseller: true,
    occasion: ['Daily', 'Casual'],
    tags: ['glass', 'colorful', 'traditional']
  },
  {
    name: 'Rose Gold Necklace Set',
    description: 'Contemporary rose gold necklace with matching earrings and bangle set.',
    category: 'Necklaces',
    price: 1299,
    originalPrice: 1899,
    discount: 32,
    materials: ['Brass', 'Rose Gold Plating'],
    colors: ['Rose Gold'],
    sizes: ['15.5', '16', '16.5', '17'],
    stock: 30,
    images: ['https://via.placeholder.com/400?text=Rose+Gold+Necklace+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Rose+Gold+Necklace',
    sku: 'SB-RGN-001',
    description_short: 'Elegant rose gold necklace set',
    rating: 4.6,
    reviews_count: 15,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: false,
    occasion: ['Wedding', 'Party', 'Festival'],
    tags: ['rose-gold', 'necklace', 'set']
  },
  {
    name: 'Bridal Wedding Set - Stone Studded',
    description: 'Complete bridal jewelry set with stone studding. Includes necklace, earrings, and bangles.',
    category: 'Bridal Sets',
    price: 2499,
    originalPrice: 3999,
    discount: 38,
    materials: ['Alloy', 'Stone', 'Pearl'],
    colors: ['Gold', 'White'],
    sizes: ['Standard'],
    stock: 15,
    images: ['https://via.placeholder.com/400?text=Bridal+Wedding+Set+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Bridal+Wedding+Set',
    sku: 'SB-BWS-001',
    description_short: 'Complete bridal wedding jewelry set',
    rating: 4.9,
    reviews_count: 31,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: true,
    occasion: ['Wedding'],
    tags: ['bridal', 'wedding', 'set']
  },
  {
    name: 'Pink Stone Bangles Collection',
    description: 'Beautiful pink stone bangles with traditional Indian designs. Perfect for celebrations.',
    category: 'Bangles',
    price: 449,
    originalPrice: 699,
    discount: 36,
    materials: ['Alloy', 'Stone'],
    colors: ['Pink'],
    sizes: ['2.2', '2.4', '2.6', '2.8'],
    stock: 100,
    images: ['https://via.placeholder.com/400?text=Pink+Stone+Bangles+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Pink+Stone+Bangles',
    sku: 'SB-PSB-001',
    description_short: 'Pink stone traditional bangles',
    rating: 4.4,
    reviews_count: 28,
    isFeatured: false,
    isNewArrival: true,
    isBestseller: false,
    occasion: ['Festival', 'Party', 'Wedding'],
    tags: ['pink', 'stone', 'traditional']
  },
  {
    name: 'Silver Oxidised Earrings',
    description: 'Classic oxidised silver earrings with intricate designs. Timeless and versatile.',
    category: 'Earrings',
    price: 349,
    originalPrice: 599,
    discount: 42,
    materials: ['Silver', 'Oxidised'],
    colors: ['Silver'],
    sizes: ['One Size'],
    stock: 120,
    images: ['https://via.placeholder.com/400?text=Silver+Oxidised+Earrings+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Silver+Oxidised+Earrings',
    sku: 'SB-SOE-001',
    description_short: 'Classic oxidised silver earrings',
    rating: 4.3,
    reviews_count: 22,
    isFeatured: false,
    isNewArrival: false,
    isBestseller: true,
    occasion: ['Daily', 'Casual', 'Party'],
    tags: ['silver', 'oxidised', 'classic']
  },
  {
    name: 'Gold Plated Long Necklace',
    description: 'Long gold plated necklace with pearl beads and traditional pendant design.',
    category: 'Necklaces',
    price: 799,
    originalPrice: 1199,
    discount: 33,
    materials: ['Brass', 'Gold Plating', 'Pearl'],
    colors: ['Gold'],
    sizes: ['24', '26', '28'],
    stock: 45,
    images: ['https://via.placeholder.com/400?text=Gold+Long+Necklace+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Gold+Long+Necklace',
    sku: 'SB-GLN-001',
    description_short: 'Long gold plated necklace with pearls',
    rating: 4.5,
    reviews_count: 18,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: false,
    occasion: ['Festival', 'Party', 'Wedding'],
    tags: ['gold', 'necklace', 'pearl']
  },
  {
    name: 'Diamond-Look Stud Earrings',
    description: 'Sparkling diamond-look stud earrings with CZ stones. Perfect for everyday elegance.',
    category: 'Earrings',
    price: 249,
    originalPrice: 499,
    discount: 50,
    materials: ['Alloy', 'CZ Stones'],
    colors: ['Silver'],
    sizes: ['One Size'],
    stock: 150,
    images: ['https://via.placeholder.com/400?text=Diamond+Stud+Earrings+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Diamond+Stud+Earrings',
    sku: 'SB-DSE-001',
    description_short: 'Diamond-look CZ stud earrings',
    rating: 4.6,
    reviews_count: 35,
    isFeatured: false,
    isNewArrival: true,
    isBestseller: true,
    occasion: ['Daily', 'Party', 'Office'],
    tags: ['diamond', 'stud', 'CZ']
  },
  {
    name: 'Kundan Bridal Necklace',
    description: 'Exquisite kundan necklace with traditional Rajasthani design. Perfect for bridal wear.',
    category: 'Necklaces',
    price: 1799,
    originalPrice: 2599,
    discount: 31,
    materials: ['Alloy', 'Kundan', 'Pearl'],
    colors: ['Gold', 'White'],
    sizes: ['16', '16.5', '17'],
    stock: 20,
    images: ['https://via.placeholder.com/400?text=Kundan+Necklace+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Kundan+Necklace',
    sku: 'SB-KBN-001',
    description_short: 'Traditional kundan bridal necklace',
    rating: 4.8,
    reviews_count: 12,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: false,
    occasion: ['Wedding', 'Festival'],
    tags: ['kundan', 'bridal', 'traditional']
  },
  {
    name: 'Colorful Jhumka Earrings',
    description: 'Traditional jhumka earrings in vibrant colors. Perfect for Indian wear and festivals.',
    category: 'Earrings',
    price: 399,
    originalPrice: 699,
    discount: 43,
    materials: ['Alloy', 'Resin'],
    colors: ['Red', 'Green', 'Pink', 'Gold'],
    sizes: ['One Size'],
    stock: 80,
    images: ['https://via.placeholder.com/400?text=Colorful+Jhumka+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Colorful+Jhumka',
    sku: 'SB-CJE-001',
    description_short: 'Traditional colorful jhumka earrings',
    rating: 4.4,
    reviews_count: 26,
    isFeatured: false,
    isNewArrival: true,
    isBestseller: true,
    occasion: ['Festival', 'Wedding', 'Party'],
    tags: ['jhumka', 'traditional', 'colorful']
  },
  {
    name: 'Boho Style Bangle Bracelets',
    description: 'Modern boho style bangles with contemporary design. Trendy and comfortable for casual wear.',
    category: 'Bangles',
    price: 349,
    originalPrice: 549,
    discount: 36,
    materials: ['Alloy', 'Enamel'],
    colors: ['Multicolor', 'Turquoise', 'Pink', 'Gold'],
    sizes: ['2.2', '2.4', '2.6', '2.8'],
    stock: 90,
    images: ['https://via.placeholder.com/400?text=Boho+Style+Bangles+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Boho+Bangles',
    sku: 'SB-BSB-001',
    description_short: 'Modern boho style bangles',
    rating: 4.2,
    reviews_count: 19,
    isFeatured: false,
    isNewArrival: true,
    isBestseller: false,
    occasion: ['Daily', 'Casual', 'Party'],
    tags: ['boho', 'modern', 'trendy']
  },
  {
    name: 'Temple Style Gold Necklace',
    description: 'Traditional temple style necklace with religious motifs. Ideal for religious ceremonies.',
    category: 'Necklaces',
    price: 649,
    originalPrice: 999,
    discount: 35,
    materials: ['Brass', 'Gold Plating'],
    colors: ['Gold'],
    sizes: ['16', '16.5', '17', '17.5'],
    stock: 55,
    images: ['https://via.placeholder.com/400?text=Temple+Necklace+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Temple+Necklace',
    sku: 'SB-TSN-001',
    description_short: 'Traditional temple style necklace',
    rating: 4.7,
    reviews_count: 14,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: false,
    occasion: ['Religious', 'Festival', 'Daily'],
    tags: ['temple', 'gold', 'traditional']
  },
  {
    name: 'Pearl Drop Earrings',
    description: 'Elegant pearl drop earrings with gold accents. Simple yet sophisticated elegance.',
    category: 'Earrings',
    price: 449,
    originalPrice: 699,
    discount: 36,
    materials: ['Alloy', 'Pearl'],
    colors: ['Gold', 'White'],
    sizes: ['One Size'],
    stock: 70,
    images: ['https://via.placeholder.com/400?text=Pearl+Drop+Earrings+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Pearl+Drop+Earrings',
    sku: 'SB-PDE-001',
    description_short: 'Elegant pearl drop earrings',
    rating: 4.5,
    reviews_count: 20,
    isFeatured: false,
    isNewArrival: false,
    isBestseller: true,
    occasion: ['Party', 'Wedding', 'Office'],
    tags: ['pearl', 'drop', 'elegant']
  },
  {
    name: 'Ghungroo Anklets with Bells',
    description: 'Traditional ghungroo anklets with jingling bells. Perfect for Indian classical dances and festivals.',
    category: 'Bangles',
    price: 199,
    originalPrice: 399,
    discount: 50,
    materials: ['Metal', 'Bells'],
    colors: ['Gold'],
    sizes: ['One Size'],
    stock: 110,
    images: ['https://via.placeholder.com/400?text=Ghungroo+Anklets+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Ghungroo+Anklets',
    sku: 'SB-GAB-001',
    description_short: 'Traditional ghungroo ankle bells',
    rating: 4.3,
    reviews_count: 16,
    isFeatured: false,
    isNewArrival: true,
    isBestseller: false,
    occasion: ['Festival', 'Dance', 'Cultural'],
    tags: ['ghungroo', 'traditional', 'bells']
  },
  {
    name: 'Meenakari Bangles Set',
    description: 'Colorful meenakari bangles with traditional enamel work. Vibrant colors ideal for celebrations.',
    category: 'Bangles',
    price: 549,
    originalPrice: 849,
    discount: 35,
    materials: ['Brass', 'Enamel'],
    colors: ['Multicolor', 'Blue', 'Green'],
    sizes: ['2.2', '2.4', '2.6', '2.8'],
    stock: 60,
    images: ['https://via.placeholder.com/400?text=Meenakari+Bangles+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Meenakari+Bangles',
    sku: 'SB-MBS-001',
    description_short: 'Colorful meenakari enamel bangles',
    rating: 4.6,
    reviews_count: 23,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: true,
    occasion: ['Festival', 'Wedding', 'Party'],
    tags: ['meenakari', 'enamel', 'colorful']
  },
  {
    name: 'Simple Gold Bangles',
    description: 'Classic simple gold bangles suitable for everyday wear. Lightweight and comfortable.',
    category: 'Bangles',
    price: 399,
    originalPrice: 649,
    discount: 38,
    materials: ['Brass', 'Gold Plating'],
    colors: ['Gold'],
    sizes: ['2.2', '2.4', '2.6', '2.8'],
    stock: 140,
    images: ['https://via.placeholder.com/400?text=Simple+Gold+Bangles+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Simple+Gold+Bangles',
    sku: 'SB-SGB-001',
    description_short: 'Simple everyday gold bangles',
    rating: 4.4,
    reviews_count: 38,
    isFeatured: false,
    isNewArrival: false,
    isBestseller: true,
    occasion: ['Daily', 'Casual', 'Office'],
    tags: ['gold', 'simple', 'everyday']
  },
  {
    name: 'Stone Studded Choker Necklace',
    description: 'Elegant stone studded choker necklace. Perfect for both modern and traditional looks.',
    category: 'Necklaces',
    price: 499,
    originalPrice: 799,
    discount: 38,
    materials: ['Alloy', 'Stone'],
    colors: ['Gold', 'Red'],
    sizes: ['14', '14.5', '15'],
    stock: 85,
    images: ['https://via.placeholder.com/400?text=Stone+Choker+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Stone+Choker',
    sku: 'SB-SCN-001',
    description_short: 'Stone studded choker necklace',
    rating: 4.5,
    reviews_count: 17,
    isFeatured: false,
    isNewArrival: true,
    isBestseller: false,
    occasion: ['Party', 'Wedding', 'Night Out'],
    tags: ['choker', 'stone', 'studded']
  },
  {
    name: 'Artificial Pearl Bangles',
    description: 'Beautiful artificial pearl bangles with traditional designs. Perfect for weddings.',
    category: 'Bangles',
    price: 599,
    originalPrice: 899,
    discount: 33,
    materials: ['Alloy', 'Pearl'],
    colors: ['White', 'Cream'],
    sizes: ['2.2', '2.4', '2.6', '2.8'],
    stock: 50,
    images: ['https://via.placeholder.com/400?text=Pearl+Bangles+1'],
    thumbnail: 'https://via.placeholder.com/200?text=Pearl+Bangles',
    sku: 'SB-APB-001',
    description_short: 'Artificial pearl bridal bangles',
    rating: 4.7,
    reviews_count: 21,
    isFeatured: true,
    isNewArrival: false,
    isBestseller: true,
    occasion: ['Wedding', 'Festival', 'Party'],
    tags: ['pearl', 'white', 'bridal']
  }
];

// Function to connect to MongoDB and seed data
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✓ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('✓ Cleared existing products');

    // Insert sample products
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`✓ Successfully inserted ${createdProducts.length} sample products`);

    // Create test user
    const existingUser = await User.findOne({ email: 'test@example.com' });
    if (!existingUser) {
      const testUser = await User.create({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        phone: '9876543210',
        password: 'password123',
        isEmailVerified: true
      });
      console.log('✓ Created test user (test@example.com)');
    }

    // Create test admin
    const existingAdmin = await Admin.findOne({ email: 'admin@example.com' });
    if (!existingAdmin) {
      const adminUser = await Admin.create({
        email: 'admin@example.com',
        password: 'admin123',
        name: 'Admin User',
        role: 'superadmin',
        isAdmin: true,
        permissions: [
          'manage_products',
          'manage_orders',
          'manage_customers',
          'manage_payments',
          'view_analytics',
          'manage_admins',
          'manage_site_content',
          'manage_settings'
        ]
      });
      console.log('✓ Created admin user (admin@example.com)');
    }

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\nTest Credentials:');
    console.log('User Email: test@example.com');
    console.log('User Password: password123');
    console.log('Admin Email: admin@example.com');
    console.log('Admin Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();
