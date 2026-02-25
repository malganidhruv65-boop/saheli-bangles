/**
 * Review Controller
 * Handles product reviews and ratings
 */

const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');

/**
 * Add review to product
 * POST /api/reviews/add
 */
exports.addReview = async (req, res, next) => {
  try {
    const {
      productId,
      orderId,
      rating,
      title,
      comment,
      media
    } = req.body;

    // Validate input
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    // Check if user purchased this product
    const order = await Order.findById(orderId);
    if (!order || order.user.toString() !== req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Can only review products you purchased'
      });
    }

    // Check if already reviewed
    const existingReview = await Review.findOne({
      product: productId,
      user: req.user.id,
      order: orderId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this product'
      });
    }

    // Create review
    const review = new Review({
      product: productId,
      user: req.user.id,
      order: orderId,
      rating,
      title,
      comment,
      media: media || [],
      verifiedPurchase: true,
      status: 'approved'
    });

    await review.save();

    // Update product rating
    const allReviews = await Review.find({ product: productId, status: 'approved' });
    const avgRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;

    await Product.findByIdAndUpdate(
      productId,
      {
        'ratings.average': parseFloat(avgRating.toFixed(1)),
        'ratings.count': allReviews.length,
        $push: { reviews: review._id }
      }
    );

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      review
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get product reviews
 * GET /api/reviews/product/:productId
 */
exports.getProductReviews = async (req, res, next) => {
  try {
    const { page = 1, limit = 5, sortBy = '-createdAt' } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const reviews = await Review
      .find({ product: req.params.productId, status: 'approved' })
      .populate('user', 'firstName lastName profilePhoto')
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Review.countDocuments({
      product: req.params.productId,
      status: 'approved'
    });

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
 * Get product rating summary
 * GET /api/reviews/rating-summary/:productId
 */
exports.getRatingSummary = async (req, res, next) => {
  try {
    const reviews = await Review.find({
      product: req.params.productId,
      status: 'approved'
    });

    const ratingCounts = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0
    };

    reviews.forEach(r => {
      ratingCounts[r.rating]++;
    });

    const avgRating = reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

    res.json({
      success: true,
      summary: {
        averageRating: parseFloat(avgRating),
        totalReviews: reviews.length,
        ratingDistribution: ratingCounts
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Mark review as helpful
 * POST /api/reviews/:reviewId/helpful
 */
exports.markHelpful = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.reviewId,
      { $inc: { helpful: 1 } },
      { new: true }
    );

    res.json({
      success: true,
      review
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete review
 * DELETE /api/reviews/:reviewId
 */
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review'
      });
    }

    await Review.findByIdAndDelete(req.params.reviewId);

    // Update product rating
    const allReviews = await Review.find({ product: review.product, status: 'approved' });
    const avgRating = allReviews.length > 0
      ? allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length
      : 0;

    await Product.findByIdAndUpdate(
      review.product,
      {
        'ratings.average': parseFloat(avgRating.toFixed(1)),
        'ratings.count': allReviews.length,
        $pull: { reviews: review._id }
      }
    );

    res.json({
      success: true,
      message: 'Review deleted'
    });
  } catch (error) {
    next(error);
  }
};
