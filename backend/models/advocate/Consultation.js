const mongoose = require("mongoose");

const consultationSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    advocate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Advocate",
      required: true,
    },

    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "LegalService",
    },

    consultationDate: {
      type: Date,
      required: true,
    },

    timeSlot: {
      type: String, // e.g. "2:00 PM - 2:30 PM"
      required: true,
    },

    mode: {
      type: String,
      enum: ["online", "offline"],
      default: "offline",
    },

    reason: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },

    consultationFee: {
      type: Number,
      required: true,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Consultation", consultationSchema);