const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema(
  {
    disease: {
      type: String,
      required: [true, "Disease name is required"],
      trim: true,
      maxlength: [100, "Disease name is too long"],
    },

    description: {
      type: String,
      trim: true,
      maxlength: [
        1000,
        "Description cannot exceed 1000 characters",
      ],
    },

    severity: {
      type: String,
      enum: [
        "low",
        "medium",
        "high",
        "critical",
      ],
      default: "medium",
    },

    status: {
      type: String,
      enum: [
        "pending",
        "reviewed",
        "resolved",
      ],
      default: "pending",
    },

    location: {
      region: {
        type: String,
        required: [true, "Region is required"],
        trim: true,
      },

      district: {
        type: String,
        trim: true,
      },

      state: {
        type: String,
        default: "West Bengal",
        trim: true,
      },

      coordinates: {
        lat: {
          type: Number,
          min: -90,
          max: 90,
        },

        lng: {
          type: Number,
          min: -180,
          max: 180,
        },
      },
    },

    affectedCount: {
      type: Number,
      default: 1,
      min: [
        1,
        "Affected count must be at least 1",
      ],
    },

    files: [
      {
        filename: String,

        path: String,

        mimetype: String,

        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    reviewNotes: {
      type: String,
      trim: true,
    },

    // WATER METRICS
    waterMetrics: {
      total_coliform_per_100ml: {
        type: Number,
        default: 0,
      },

      tds_mg_l: {
        type: Number,
        default: 0,
      },

      nitrate_mg_l: {
        type: Number,
        default: 0,
      },

      fluoride_mg_l: {
        type: Number,
        default: 0,
      },

      arsenic_ug_l: {
        type: Number,
        default: 0,
      },
    },

    // SANITATION DATA
    sanitation: {
      open_defecation_rate: {
        type: Number,
        default: 0,
      },

      toilet_access: {
        type: Number,
        default: 0,
      },

      sewage_treatment_pct: {
        type: Number,
        default: 0,
      },

      handwashing_practice: {
        type: Number,
        default: 0,
      },
    },
  },

  {
    timestamps: true,
  }
);

// INDEXES
caseSchema.index({
  "location.region": 1,
  status: 1,
});

caseSchema.index({
  disease: 1,
  createdAt: -1,
});

caseSchema.index({
  submittedBy: 1,
});

caseSchema.index({
  severity: 1,
});

caseSchema.index({
  "location.state": 1,
});

caseSchema.index({
  createdAt: -1,
});

// EXPORT MODEL
module.exports = mongoose.model(
  "Case",
  caseSchema
);