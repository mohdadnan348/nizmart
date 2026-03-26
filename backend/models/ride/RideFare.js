const mongoose = require("mongoose");

const rideFareSchema = new mongoose.Schema(
  {
    vehicleType: {
      type: String,
      enum: ["car", "bike", "auto"],
      required: true,
    },

    baseFare: {
      type: Number,
      required: true,
    },

    perKmRate: {
      type: Number,
      required: true,
    },

    perMinuteRate: {
      type: Number,
      default: 0,
    },

    surgeMultiplier: {
      type: Number,
      default: 1, // peak pricing
    },

    minFare: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RideFare", rideFareSchema);