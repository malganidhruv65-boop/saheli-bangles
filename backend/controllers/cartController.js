/**
 * Cart Controller
 * Handles shopping cart operations
 */

const Cart = require('../models/Cart');
const Product = require('../models/Product');

/**
 * Get user's cart
 * GET /api/cart
 */
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product', 'name price thumbnail');

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    // Calculate summary
    let subtotal = 0;
    cart.items.forEach(item => {
      subtotal += (item.price || 0) * item.quantity;
    });

    const tax = Math.round(subtotal * 0.12);
    const total = subtotal + tax;

    cart.summary = {
      subtotal,
      discount: 0,
      tax,
      total
    };

    res.json({
      success: true,
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add item to cart
 * POST /api/cart/add
 */
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, size, color } = req.body;

    // Validate input
    if (!productId || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID or quantity'
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check stock
    if (product.stock.quantity < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.stock.quantity} items in stock`
      });
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    // Check if product already in cart
    const existingItem = cart.items.find(
      item => item.product.toString() === productId && 
               item.size === size && 
               item.color === color
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity,
        size,
        color,
        price: product.price
      });
    }

    await cart.save();

    res.json({
      success: true,
      message: 'Item added to cart',
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update cart item quantity
 * PUT /api/cart/update
 */
exports.updateCart = async (req, res, next) => {
  try {
    const { itemId, quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({
      success: true,
      message: 'Cart updated',
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove item from cart
 * DELETE /api/cart/remove/:itemId
 */
exports.removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items.id(itemId).remove();
    await cart.save();

    res.json({
      success: true,
      message: 'Item removed from cart',
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Clear cart
 * DELETE /api/cart/clear
 */
exports.clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = [];
    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared',
      cart
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Apply coupon to cart
 * POST /api/cart/coupon
 */
exports.applyCoupon = async (req, res, next) => {
  try {
    const { couponCode } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    // Mock coupon validation
    const validCoupons = {
      'WELCOME10': 10,
      'SAHELI20': 20,
      'FIRST15': 15
    };

    if (!validCoupons[couponCode]) {
      return res.status(400).json({
        success: false,
        message: 'Invalid coupon code'
      });
    }

    const discount = validCoupons[couponCode];
    cart.coupon = {
      code: couponCode,
      discount,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
    };

    await cart.save();

    res.json({
      success: true,
      message: `Coupon applied! ${discount}% discount`,
      cart
    });
  } catch (error) {
    next(error);
  }
};
