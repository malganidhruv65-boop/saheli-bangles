/**
 * Admin Controller
 * Handles admin operations like product management, order management, etc.
 */

const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const Admin = require('../models/Admin');
const Review = require('../models/Review');

/**
 * Add new product
 * POST /api/admin/products/add
 */
exports.addProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      shortDescription,
      category,
      price,
      originalPrice,
      material,
      color,
      size,
      stock,
      images,
      thumbnail,
      careInstructions,
      tags,
      occasion
    } = req.body;

    // Validate required fields
    if (!name || !description || !category || !price || stock === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    const product = new Product({
      name,
      description,
      shortDescription,
      category,
      price,
      originalPrice,
      material,
      color: color || [],
      size: size || [],
      stock: {
        quantity: stock,
        sku: `SKU${Date.now()}`
      },
      images: images || [],
      thumbnail: thumbnail || images?.[0]?.url,
      careInstructions,
      tags: tags || [],
      occasion: occasion || [],
      seller: req.admin.id,
      isActive: true
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Edit product
 * PUT /api/admin/products/:productId
 */
exports.editProduct = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const updates = req.body;

    // Prevent changing seller
    delete updates.seller;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    Object.assign(product, updates);
    await product.save();

    res.json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete product
 * DELETE /api/admin/products/:productId
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      message: 'Product deleted'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all products (admin view)
 * GET /api/admin/products
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, category, search } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    let filter = { seller: req.admin.id };

    if (category) filter.category = category;
    if (search) filter.name = new RegExp(search, 'i');

    const products = await Product
      .find(filter)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      count: products.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get orders (admin view)
 * GET /api/admin/orders
 */
exports.getOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    let filter = {};

    if (status) filter.status = status;

    const orders = await Order
      .find(filter)
      .populate('user', 'firstName lastName email')
      .populate('items.product', 'name')
      .skip(skip)
      .limit(parseInt(limit))
      .sort('-createdAt');

    const total = await Order.countDocuments(filter);

    res.json({
      success: true,
      count: orders.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      orders
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update order status
 * PUT /api/admin/orders/:orderId/status
 */
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status, comment } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Add status to history
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      comment
    });

    order.status = status;
    await order.save();

    res.json({
      success: true,
      message: 'Order status updated',
      order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get dashboard analytics
 * GET /api/admin/dashboard
 */
exports.getDashboard = async (req, res, next) => {
  try {
    // Total statistics
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalCustomers = await User.countDocuments();
    const totalRevenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$pricing.total' }
        }
      }
    ]);

    // Recent orders
    const recentOrders = await Order
      .find()
      .populate('user', 'firstName lastName')
      .populate('items.product', 'name')
      .sort('-createdAt')
      .limit(5);

    // Best sellers
    const bestSellers = await Product
      .find()
      .sort('-sales')
      .limit(5);

    // Sales by month (last 12 months)
    const salesByMonth = await Order.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          total: { $sum: '$pricing.total' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 }
    ]);

    // Order status distribution
    const orderStatus = await Order.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      dashboard: {
        statistics: {
          totalProducts,
          totalOrders,
          totalCustomers,
          totalRevenue: totalRevenue[0]?.total || 0
        },
        recentOrders,
        bestSellers,
        salesByMonth,
        orderStatus
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Manage reviews
 * GET /api/admin/reviews
 */
exports.getReviews = async (req, res, next) => {
  try {
    const { status = 'pending', page = 1, limit = 10 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const reviews = await Review
      .find({ status })
      .populate('product', 'name')
      .populate('user', 'firstName lastName email')
      .skip(skip)
      .limit(parseInt(limit))
      .sort('-createdAt');

    const total = await Review.countDocuments({ status });

    res.json({
      success: true,
      count: reviews.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      reviews
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Approve review
 * POST /api/admin/reviews/:reviewId/approve
 */
exports.approveReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.reviewId,
      { status: 'approved' },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Review approved',
      review
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Reject review
 * POST /api/admin/reviews/:reviewId/reject
 */
exports.rejectReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.reviewId,
      { status: 'rejected' },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Review rejected',
      review
    });
  } catch (error) {
    next(error);
  }
};
