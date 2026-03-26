const mongoose = require("mongoose");

const servicePartnerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    businessName: {
      type: String,
      trim: true,
    },

    experience: {
      type: Number, // years
      default: 0,
    },

    skills: [
      {
        type: String, // plumbing, electrician etc
      },
    ],

    description: {
      type: String,
      default: "",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    rating: {
      type: Number,
      default: 0,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },

    completedJobs: {
      type: Number,
      default: 0,
    },

    // 💰 earnings summary
    totalEarnings: {
      type: Number,
      default: 0,
    },

    // 📍 location (for nearby search)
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
servicePartnerSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("ServicePartner", servicePartnerSchema);