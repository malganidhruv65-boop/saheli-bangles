/**
 * Order Model
 * Stores customer orders and order details
 */

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // Order Identification
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // Order Items
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
      },
      productName: String,
      price: Number,
      quantity: {
        type: Number,
        required: true,
        min: 1
      },
      size: String,
      color: String,
      totalPrice: Number
    }
  ],

  // Pricing Breakdown
  pricing: {
    subtotal: Number,
    discount: {
      amount: {
        type: Number,
        default: 0
      },
      code: String
    },
    tax: Number,
    shipping: {
      amount: {
        type: Number,
        default: 0
      },
      method: String
    },
    total: Number
  },

  // Delivery Address
  deliveryAddress: {
    firstName: String,
    lastName: String,
    street: String,
    city: String,
    state: String,
    pincode: String,
    phone: String,
    email: String,
    landmark: String
  },

  // Payment Information
  payment: {
    method: {
      type: String,
      enum: ['UPI', 'Credit Card', 'Debit Card', 'Net Banking', 'Cash on Delivery'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    transactionId: String,
    paidAt: Date,
    paymentGateway: String
  },

  // Order Status
  status: {
    type: String,
    enum: [
      'pending',
      'confirmed',
      'processing',
      'shipped',
      'out_for_delivery',
      'delivered',
      'cancelled',
      'returned'
    ],
    default: 'pending'
  },
  statusHistory: [
    {
      status: String,
      timestamp: {
        type: Date,
        default: Date.now
      },
      comment: String
    }
  ],

  // Tracking Information
  tracking: {
    trackingNumber: String,
    courier: String,
    estimatedDelivery: Date,
    currentLocation: String
  },

  // Order Notes
  customerNotes: String,
  adminNotes: String,

  // Cancellation & Return
  cancellation: {
    requested: Boolean,
    reason: String,
    requestedAt: Date,
    approvedAt: Date,
    refundAmount: Number
  },
  return: {
    requested: Boolean,
    reason: String,
    requestedAt: Date,
    approvedAt: Date,
    refundAmount: Number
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

// Generate order number before saving
orderSchema.pre('save', async function(next) {
  if (this.isNew && !this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `SB${Date.now()}${count}`;
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
