const mongoose = require("mongoose");

const matrimonyProfileSchema = new mongoose.Schema(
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

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },

    dateOfBirth: {
      type: Date,
      required: true,
    },

    religion: {
      type: String,
    },

    caste: {
      type: String,
    },

    education: {
      type: String,
    },

    occupation: {
      type: String,
    },

    annualIncome: {
      type: Number,
    },

    maritalStatus: {
      type: String,
      enum: ["never_married", "divorced", "widowed"],
      default: "never_married",
    },

    height: {
      type: Number, // in cm
    },

    location: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
    },

    bio: {
      type: String,
      default: "",
    },

    photos: [
      {
        type: String,
      },
    ],

    isVerified: {
      type: Boolean,
      default: false,
    },

    profileStatus: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "MatrimonyProfile",
  matrimonyProfileSchema
);