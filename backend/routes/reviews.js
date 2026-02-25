/**
 * Review Routes
 */

const express = require('express');
const reviewController = require('../controllers/reviewController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/product/:productId', reviewController.getProductReviews);
router.get('/rating-summary/:productId', reviewController.getRatingSummary);

// Authenticated routes
router.post('/add', auth, reviewController.addReview);
router.post('/:reviewId/helpful', auth, reviewController.markHelpful);
router.delete('/:reviewId', auth, reviewController.deleteReview);

module.exports = router;
