/**
 * Review Model
 * Stores product reviews and ratings
 */

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },

  // Review Content
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: 1,
    max: 5
  },
  title: {
    type: String,
    required: [true, 'Please provide a review title'],
    minlength: 3,
    maxlength: 100
  },
  comment: {
    type: String,
    minlength: 10,
    maxlength: 2000
  },

  // Review Photos/Videos
  media: [
    {
      url: String,
      type: {
        type: String,
        enum: ['image', 'video']
      }
    }
  ],

  // Verified Purchase
  verifiedPurchase: {
    type: Boolean,
    default: true
  },

  // Review Feedback
  helpful: {
    type: Number,
    default: 0
  },
  unhelpful: {
    type: Number,
    default: 0
  },

  // Review Status
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },

  // Admin Response
  adminResponse: {
    message: String,
    respondedAt: Date
  },

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
