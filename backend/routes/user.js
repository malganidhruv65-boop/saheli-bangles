/**
 * User Profile Routes
 */

const express = require('express');
const userController = require('../controllers/userController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Profile routes
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.put('/preferences', userController.updatePreferences);

// Address routes
router.post('/address/add', userController.addAddress);
router.put('/address/:addressId', userController.updateAddress);

// Wishlist routes
router.get('/wishlist', userController.getWishlist);
router.post('/wishlist/add', userController.addToWishlist);
router.delete('/wishlist/:itemId', userController.removeFromWishlist);

module.exports = router;
