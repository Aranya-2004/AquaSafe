const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    details: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ['New', 'Archived'],
      default: 'New',
    },

    predictedCases: {
      type: Number,
      default: 0,
    },

    actualCases: {
      type: Number,
      default: 0,
    },

    week: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  'Report',
  reportSchema
);