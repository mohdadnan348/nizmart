const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    targetType: {
      type: String,
      enum: [
        "user",
        "order",
        "service",
        "product",
        "ride",
        "property",
        "other",
      ],
      required: true,
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    reason: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    attachments: [
      {
        type: String, // screenshot / file URL
      },
    ],

    status: {
      type: String,
      enum: [
        "pending",
        "under_review",
        "resolved",
        "rejected",
      ],
      default: "pending",
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },

    resolutionNotes: {
      type: String,
      default: "",
    },

    resolvedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);