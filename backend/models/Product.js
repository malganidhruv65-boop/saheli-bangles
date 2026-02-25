/**
 * Product Model
 * Stores information about jewelry products
 */

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // Product Information
  name: {
    type: String,
    required: [true, 'Product name is required'],
    minlength: 3,
    maxlength: 100
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    minlength: 10,
    maxlength: 2000
  },
  shortDescription: {
    type: String,
    maxlength: 200
  },

  // Category and Tags
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Bangles',
      'Bracelets',
      'Earrings',
      'Necklaces',
      'Rings',
      'Anklets',
      'Sets',
      'Bridal',
      'Traditional',
      'Modern'
    ]
  },
  subCategory: String,
  tags: [String],
  occasion: [
    {
      type: String,
      enum: [
        'Everyday',
        'Party',
        'Wedding',
        'Festival',
        'Office',
        'Casual'
      ]
    }
  ],

  // Pricing
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  discount: {
    percentage: Number,
    active: Boolean
  },
  gst: {
    type: Number,
    default: 12
  },

  // Product Details
  material: {
    type: String,
    enum: [
      'Alloy',
      'Plastic',
      'Glass',
      'Imitation Gold',
      'Imitation Silver',
      'Stones',
      'Beads',
      'Mixed'
    ]
  },
  color: [String],
  size: [String],
  weight: String,
  dimensions: {
    length: String,
    width: String,
    height: String
  },

  // Stock Management
  stock: {
    quantity: {
      type: Number,
      required: true,
      default: 0
    },
    sku: {
      type: String,
      unique: true,
      sparse: true
    },
    lowStockThreshold: {
      type: Number,
      default: 10
    }
  },

  // Images
  images: [
    {
      url: String,
      alt: String,
      uploadedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  thumbnail: String,

  // Ratings & Reviews
  ratings: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Review'
    }
  ],

  // Seller Information
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },

  // Additional Information
  careInstructions: String,
  warranty: {
    available: Boolean,
    duration: String,
    description: String
  },
  returnPolicy: {
    returnable: Boolean,
    days: Number,
    conditions: String
  },

  // SEO
  seoTitle: String,
  seoDescription: String,
  seoKeywords: [String],

  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isNewArrival: {
    type: Boolean,
    default: false
  },
  isBestseller: {
    type: Boolean,
    default: false
  },

  // Analytics
  views: {
    type: Number,
    default: 0
  },
  sales: {
    type: Number,
    default: 0
  },
  wishlists: {
    type: Number,
    default: 0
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

// Index for search and filtering
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, price: 1 });
productSchema.index({ isActive: 1, isFeatured: 1 });

module.exports = mongoose.model('Product', productSchema);
