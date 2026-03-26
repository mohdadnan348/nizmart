const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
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
      type: String, // e.g. Cardiologist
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

    hospital: {
      type: String,
    },

    clinicAddress: {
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

    totalPatients: {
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

module.exports = mongoose.model("Doctor", doctorSchema);