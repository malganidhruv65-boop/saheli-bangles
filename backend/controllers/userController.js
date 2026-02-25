/**
 * User Profile Controller
 * Handles user profile management and preferences
 */

const User = require('../models/User');
const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

/**
 * Get user profile
 * GET /api/user/profile
 */
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update user profile
 * PUT /api/user/profile
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const { firstName, lastName, phone, gender, dateOfBirth, profilePhoto } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        phone: phone || undefined,
        gender: gender || undefined,
        dateOfBirth: dateOfBirth || undefined,
        profilePhoto: profilePhoto || undefined,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add address to user
 * POST /api/user/address/add
 */
exports.addAddress = async (req, res, next) => {
  try {
    const {
      addressType,
      street,
      city,
      state,
      pincode,
      isDefault
    } = req.body;

    const user = await User.findById(req.user.id);

    const newAddress = {
      addressType: addressType || 'home',
      street,
      city,
      state,
      pincode,
      isDefault: isDefault || false
    };

    if (isDefault) {
      user.addresses.forEach(addr => addr.isDefault = false);
    }

    user.addresses.push(newAddress);
    await user.save();

    res.status(201).json({
      success: true,
      message: 'Address added',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update address
 * PUT /api/user/address/:addressId
 */
exports.updateAddress = async (req, res, next) => {
  try {
    const { addressId } = req.params;
    const updates = req.body;

    const user = await User.findById(req.user.id);
    const address = user.addresses.id(addressId);

    if (!address) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }

    Object.assign(address, updates);
    
    if (updates.isDefault) {
      user.addresses.forEach(addr => {
        if (addr._id.toString() !== addressId) {
          addr.isDefault = false;
        }
      });
    }

    await user.save();

    res.json({
      success: true,
      message: 'Address updated',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get wishlist
 * GET /api/user/wishlist
 */
exports.getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user.id })
      .populate('items.product', 'name price thumbnail category isFeatured ratings');

    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user.id, items: [] });
      await wishlist.save();
    }

    res.json({
      success: true,
      wishlist
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add to wishlist
 * POST /api/user/wishlist/add
 */
exports.addToWishlist = async (req, res, next) => {
  try {
    const { productId, note } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    let wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user.id, items: [] });
    }

    // Check if already in wishlist
    const exists = wishlist.items.find(item => item.product.toString() === productId);
    if (exists) {
      return res.status(400).json({
        success: false,
        message: 'Product already in wishlist'
      });
    }

    wishlist.items.push({
      product: productId,
      note
    });

    // Increment wishlist count
    await Product.findByIdAndUpdate(productId, { $inc: { wishlists: 1 } });

    await wishlist.save();

    res.json({
      success: true,
      message: 'Added to wishlist',
      wishlist
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove from wishlist
 * DELETE /api/user/wishlist/:itemId
 */
exports.removeFromWishlist = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    const wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist not found'
      });
    }

    const item = wishlist.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Decrement wishlist count
    await Product.findByIdAndUpdate(item.product, { $inc: { wishlists: -1 } });

    item.remove();
    await wishlist.save();

    res.json({
      success: true,
      message: 'Removed from wishlist',
      wishlist
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update newsletter preference
 * PUT /api/user/preferences
 */
exports.updatePreferences = async (req, res, next) => {
  try {
    const { newsletter, preferredOccasion } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        newsletter: newsletter !== undefined ? newsletter : undefined,
        preferredOccasion: preferredOccasion || undefined,
        updatedAt: new Date()
      },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Preferences updated',
      user
    });
  } catch (error) {
    next(error);
  }
};
