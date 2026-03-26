const mongoose = require("mongoose");

const bikeSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BikeOwner",
      required: true,
    },

    model: {
      type: String,
      required: true, // e.g. "Activa 6G"
    },

    numberPlate: {
      type: String,
      required: true,
      unique: true,
    },

    type: {
      type: String,
      enum: ["scooter", "bike"],
      default: "bike",
    },

    pricePerKm: {
      type: Number,
    },

    pricePerHour: {
      type: Number,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    // 📍 live location
    location: {
      type: {
        type: String,
        enum: ["Point"],
      },
      coordinates: {
        type: [Number], // [lng, lat]
      },
    },

    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },
  },
  { timestamps: true }
);

// 📍 Geo index
bikeSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Bike", bikeSchema);