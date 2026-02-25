/**
 * Order Controller
 * Handles order management and checkout
 */

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const User = require('../models/User');

/**
 * Create new order
 * POST /api/orders/create
 */
exports.createOrder = async (req, res, next) => {
  try {
    const {
      deliveryAddress,
      paymentMethod,
      customerNotes
    } = req.body;

    // Validate delivery address
    if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city) {
      return res.status(400).json({
        success: false,
        message: 'Complete delivery address is required'
      });
    }

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Calculate pricing
    let subtotal = 0;
    const orderItems = [];

    for (const item of cart.items) {
      // Check stock
      if (item.product.stock.quantity < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${item.product.name} is out of stock`
        });
      }

      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product: item.product._id,
        productName: item.product.name,
        price: item.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        totalPrice: itemTotal
      });
    }

    const discount = cart.coupon?.discount || 0;
    const tax = Math.round(subtotal * 0.12);
    const total = subtotal + tax - discount;

    // Create order
    const order = new Order({
      user: req.user.id,
      items: orderItems,
      pricing: {
        subtotal,
        discount: {
          amount: discount,
          code: cart.coupon?.code
        },
        tax,
        total
      },
      deliveryAddress: {
        ...deliveryAddress,
        email: (await User.findById(req.user.id)).email,
        phone: (await User.findById(req.user.id)).phone
      },
      payment: {
        method: paymentMethod,
        status: paymentMethod === 'Cash on Delivery' ? 'pending' : 'pending'
      },
      customerNotes
    });

    await order.save();

    // Update product stock and sales
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(
        item.product,
        {
          $inc: {
            'stock.quantity': -item.quantity,
            'sales': item.quantity
          }
        }
      );
    }

    // Update user stats
    await User.findByIdAndUpdate(
      req.user.id,
      {
        $inc: {
          totalOrders: 1,
          totalSpent: total
        }
      }
    );

    // Clear cart
    await Cart.findByIdAndUpdate(
      cart._id,
      { items: [], coupon: null }
    );

    res.status(201).json({
      success: true,
      message: 'Order created successfully!',
      order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all user orders
 * GET /api/orders
 */
exports.getUserOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    let filter = { user: req.user.id };
    if (status) {
      filter.status = status;
    }

    const orders = await Order
      .find(filter)
      .populate('items.product', 'name thumbnail')
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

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
 * Get order by ID
 * GET /api/orders/:orderId
 */
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order
      .findById(req.params.orderId)
      .populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check ownership
    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.json({
      success: true,
      order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Cancel order
 * POST /api/orders/:orderId/cancel
 */
exports.cancelOrder = async (req, res, next) => {
  try {
    const { reason } = req.body;

    const order = await Order.findById(req.params.orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (['shipped', 'delivered', 'cancelled'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel ${order.status} order`
      });
    }

    order.cancellation = {
      requested: true,
      reason,
      requestedAt: new Date()
    };
    order.status = 'cancelled';

    await order.save();

    res.json({
      success: true,
      message: 'Order cancellation requested',
      order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Verify payment (mock payment verification)
 * POST /api/orders/verify-payment
 */
exports.verifyPayment = async (req, res, next) => {
  try {
    const { orderId, paymentDetails } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Mock payment verification
    // In production, verify with payment gateway
    order.payment.status = 'completed';
    order.payment.paidAt = new Date();
    order.payment.transactionId = `TXN${Date.now()}`;
    order.status = 'confirmed';

    await order.save();

    res.json({
      success: true,
      message: 'Payment verified',
      order
    });
  } catch (error) {
    next(error);
  }
};
