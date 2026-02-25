/**
 * Admin Routes
 */

const express = require('express');
const adminController = require('../controllers/adminController');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// All admin routes require admin authentication
router.use(adminAuth);

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// Product management
router.get('/products', adminController.getAllProducts);
router.post('/products/add', adminController.addProduct);
router.put('/products/:productId', adminController.editProduct);
router.delete('/products/:productId', adminController.deleteProduct);

// Order management
router.get('/orders', adminController.getOrders);
router.put('/orders/:orderId/status', adminController.updateOrderStatus);

// Review management
router.get('/reviews', adminController.getReviews);
router.post('/reviews/:reviewId/approve', adminController.approveReview);
router.post('/reviews/:reviewId/reject', adminController.rejectReview);

module.exports = router;
