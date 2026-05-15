const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Alert title is required'],
      trim: true,
      maxlength: [150, 'Title cannot be more than 150 characters'],
    },

    body: {
      type: String,
      required: [true, 'Alert body is required'],
      maxlength: [1000, 'Body cannot exceed 1000 characters'],
    },

    disease: {
      type: String,
      trim: true,
      // Example: Cholera, Typhoid, Diarrhea, etc.
    },

    type: {
      type: String,
      enum: ['outbreak', 'advisory', 'update', 'contamination', 'resolved'],
      default: 'advisory',
    },

    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },

    region: {
      type: String,
      required: [true, 'Region is required'],
      trim: true,
    },

    // Optional: More precise location
    location: {
      district: String,
      state: String,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // For future: targeted users
    targetAudience: {
      type: [String],
      enum: ['citizen', 'healthworker', 'authority'],
      default: ['citizen'],
    },
  },
  { 
    timestamps: true 
  }
);

// Index for faster queries
alertSchema.index({ region: 1, isActive: 1 });
alertSchema.index({ severity: 1, createdAt: -1 });

module.exports = mongoose.model('Alert', alertSchema);