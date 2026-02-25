/**
 * SAHELI BANGLES - Main Server File
 * This is the entry point for the backend server
 * Initializes Express app, connects to MongoDB, and sets up routes
 */

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const reviewRoutes = require('./routes/reviews');
const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/user');

// Import middleware
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ========== Middleware ==========
// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, '../frontend')));

// ========== Database Connection ==========
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/saheli-bangles';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

connectDB();

// ========== API Routes ==========
app.use('/api/auth', authRoutes);         // Authentication routes
app.use('/api/products', productRoutes);   // Product routes
app.use('/api/cart', cartRoutes);          // Cart routes
app.use('/api/orders', orderRoutes);       // Order routes
app.use('/api/reviews', reviewRoutes);     // Review routes
app.use('/api/admin', adminRoutes);        // Admin routes
app.use('/api/user', userRoutes);          // User profile routes

// ========== Home Route ==========
app.get('/', (req, res) => {
  res.json({
    message: '🎉 Welcome to Saheli Bangles API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      cart: '/api/cart',
      orders: '/api/orders',
      reviews: '/api/reviews',
      admin: '/api/admin',
      user: '/api/user'
    }
  });
});

// ========== 404 Handler ==========
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// ========== Error Handler Middleware ==========
app.use(errorHandler);

// ========== Server Startup ==========
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║     🌟 SAHELI BANGLES SERVER 🌟      ║
║                                        ║
║   Server running on port: ${PORT}      ║
║   Environment: ${process.env.NODE_ENV || 'development'}   ║
║   Database: Connected                  ║
╚════════════════════════════════════════╝
  `);
});

// ========== Graceful Shutdown ==========
process.on('SIGINT', () => {
  console.log('\n📴 Server shutting down...');
  mongoose.connection.close();
  process.exit(0);
});

module.exports = app;
