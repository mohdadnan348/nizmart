const mongoose = require("mongoose");

const partnerPreferenceSchema = new mongoose.Schema(
  {
    profile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MatrimonyProfile",
      required: true,
      unique: true,
    },

    preferredGender: {
      type: String,
      enum: ["male", "female"],
      required: true,
    },

    minAge: {
      type: Number,
    },

    maxAge: {
      type: Number,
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

    minIncome: {
      type: Number,
    },

    locationPreference: {
      type: String, // city/state/country
    },

    maritalStatus: {
      type: String,
      enum: ["never_married", "divorced", "widowed", "any"],
      default: "any",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "PartnerPreference",
  partnerPreferenceSchema
);