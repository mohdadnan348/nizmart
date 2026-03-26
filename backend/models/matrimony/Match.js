const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema(
  {
    profile1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MatrimonyProfile",
      required: true,
    },

    profile2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MatrimonyProfile",
      required: true,
    },

    matchScore: {
      type: Number, // percentage (0–100)
      default: 0,
    },

    status: {
      type: String,
      enum: [
        "suggested",
        "interested",
        "matched",
        "rejected",
        "blocked",
      ],
      default: "suggested",
    },

    matchedAt: {
      type: Date,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// ❗ same pair duplicate ना बने
matchSchema.index(
  { profile1: 1, profile2: 1 },
  { unique: true }
);

module.exports = mongoose.model("Match", matchSchema);