const mongoose = require("mongoose");

const rideTrackingSchema = new mongoose.Schema(
  {
    ride: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ride",
      required: true,
    },

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      required: true,
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        required: true,
      },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true,
      },
    },

    speed: {
      type: Number, // optional
    },

    heading: {
      type: Number, // direction
    },

    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// 📍 Geo index
rideTrackingSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("RideTracking", rideTrackingSchema);