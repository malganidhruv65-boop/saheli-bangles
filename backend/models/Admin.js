/**
 * Admin Model
 * Stores admin/seller information and permissions
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const adminSchema = new mongoose.Schema({
  // Basic Information
  firstName: {
    type: String,
    required: [true, 'First name is required']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      'Please provide a valid email'
    ]
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },

  // Profile Information
  profilePhoto: String,
  dateOfJoining: {
    type: Date,
    default: Date.now
  },

  // Role & Permissions
  role: {
    type: String,
    enum: ['superadmin', 'admin', 'seller'],
    default: 'seller'
  },
  permissions: [
    {
      type: String,
      enum: [
        'manage_products',
        'manage_orders',
        'manage_customers',
        'manage_payments',
        'view_analytics',
        'manage_admins',
        'manage_site_content',
        'manage_settings'
      ]
    }
  ],

  // Shop Information (for sellers)
  shop: {
    name: String,
    description: String,
    logo: String,
    banner: String,
    website: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    pincode: String
  },

  // Bank Information
  bankAccount: {
    accountHolderName: String,
    accountNumber: String,
    bankName: String,
    ifscCode: String,
    accountType: String
  },

  // KYC & Verification
  kyc: {
    panCard: String,
    aadharCard: String,
    gstNumber: String,
    businessLicense: String,
    verified: Boolean,
    verifiedAt: Date
  },

  // Performance Metrics
  metrics: {
    totalProductsAdded: {
      type: Number,
      default: 0
    },
    totalOrdersProcessed: {
      type: Number,
      default: 0
    },
    totalSales: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0
    }
  },

  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  isSuspended: {
    type: Boolean,
    default: false
  },
  suspensionReason: String,

  // Contact Information
  contactPerson: String,
  communicationPreference: {
    type: String,
    enum: ['email', 'phone', 'sms'],
    default: 'email'
  },

  // Security
  lastLogin: Date,
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockedUntil: Date,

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

/**
 * Hash password before saving
 */
adminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * Compare password method
 */
adminSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Admin', adminSchema);
