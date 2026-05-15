const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
      maxlength: [120, 'Email is too long'],
    },

    region: {
      type: String,
      required: [true, 'Region is required'],
      trim: true,
    },

    district: {
      type: String,
      trim: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // Optional but very useful
    notificationPreference: {
      type: String,
      enum: ['email', 'sms', 'both'],
      default: 'email',
    },

    // For future unsubscribe feature
    unsubscribedAt: {
      type: Date,
    },
  },
  { 
    timestamps: true 
  }
);

// Prevent duplicate subscription for same email + region
subscriptionSchema.index({ email: 1, region: 1 }, { unique: true });

// Performance indexes
subscriptionSchema.index({ region: 1, isActive: 1 });
subscriptionSchema.index({ email: 1 });

module.exports = mongoose.model('Subscription', subscriptionSchema);