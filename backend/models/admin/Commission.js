const mongoose = require("mongoose");

const commissionSchema = new mongoose.Schema(
  {
    module: {
      type: String,
      enum: [
        "b2c",
        "b2b",
        "seller",
        "service",
        "restaurant",
        "hotel",
        "ride",
        "bike",
        "cinema",
        "property",
        "doctor",
        "advocate",
        "matrimony",
      ],
      required: true,
      unique: true,
    },

    commissionType: {
      type: String,
      enum: ["percentage", "fixed"],
      default: "percentage",
    },

    value: {
      type: Number,
      required: true,
    },

    minAmount: {
      type: Number,
      default: 0,
    },

    maxAmount: {
      type: Number,
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Commission", commissionSchema);