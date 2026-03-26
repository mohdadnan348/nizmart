const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
    },

    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
    },

    // 📍 pickup & drop location
    pickupLocation: {
      address: String,
      coordinates: {
        type: [Number], // [lng, lat]
      },
    },

    dropLocation: {
      address: String,
      coordinates: {
        type: [Number],
      },
    },

    distance: {
      type: Number, // km
    },

    duration: {
      type: Number, // minutes
    },

    fare: {
      type: Number,
    },

    status: {
      type: String,
      enum: [
        "requested",
        "accepted",
        "started",
        "completed",
        "cancelled",
      ],
      default: "requested",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "online", "wallet"],
    },

    startTime: {
      type: Date,
    },

    endTime: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ride", rideSchema);