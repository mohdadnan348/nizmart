const mongoose = require("mongoose");

const legalServiceSchema = new mongoose.Schema(
  {
    advocate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Advocate",
      required: true,
    },

    title: {
      type: String,
      required: true, // e.g. "Divorce Consultation"
    },

    description: {
      type: String,
      default: "",
    },

    serviceType: {
      type: String,
      enum: ["consultation", "documentation", "case_handling"],
      default: "consultation",
    },

    price: {
      type: Number,
      required: true,
    },

    duration: {
      type: Number, // minutes
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LegalService", legalServiceSchema);