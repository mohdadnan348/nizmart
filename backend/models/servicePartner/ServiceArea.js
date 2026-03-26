const mongoose = require("mongoose");

const serviceAreaSchema = new mongoose.Schema(
  {
    partner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServicePartner",
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    pincode: [
      {
        type: String,
      },
    ],

    // 📍 radius based service (in KM)
    radius: {
      type: Number,
      default: 10,
    },

    // 🌍 center location
    location: {
      type: {
        type: String,
        enum: ["Point"],
      },
      coordinates: {
        type: [Number], // [lng, lat]
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// 📍 Geo index
serviceAreaSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("ServiceArea", serviceAreaSchema);