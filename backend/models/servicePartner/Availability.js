const mongoose = require("mongoose");

const availabilitySchema = new mongoose.Schema(
  {
    partner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServicePartner",
      required: true,
    },

    day: {
      type: String,
      enum: [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday",
      ],
      required: true,
    },

    startTime: {
      type: String, // "09:00"
      required: true,
    },

    endTime: {
      type: String, // "18:00"
      required: true,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    // 📅 specific date block (optional)
    date: {
      type: Date,
    },

    // ❌ blocked slots (break / leave)
    blockedSlots: [
      {
        start: String,
        end: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Availability", availabilitySchema);