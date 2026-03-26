const mongoose = require("mongoose");

const advocateSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    fullName: {
      type: String,
      required: true,
    },

    specialization: {
      type: String, // Criminal, Civil, Corporate
      required: true,
    },

    experience: {
      type: Number, // years
      default: 0,
    },

    consultationFee: {
      type: Number,
      required: true,
    },

    qualification: {
      type: String,
    },

    court: {
      type: String, // e.g. "High Court"
    },

    officeAddress: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      default: 0,
    },

    totalCases: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Advocate", advocateSchema);