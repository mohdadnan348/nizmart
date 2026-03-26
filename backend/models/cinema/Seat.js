const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema(
  {
    show: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Show",
      required: true,
      index: true,
    },

    seatNumber: {
      type: String, // e.g. A1, B2
      required: true,
    },

    row: {
      type: String, // A, B, C
    },

    type: {
      type: String,
      enum: ["regular", "premium", "vip"],
      default: "regular",
    },

    price: {
      type: Number,
    },

    isBooked: {
      type: Boolean,
      default: false,
    },

    isLocked: {
      type: Boolean,
      default: false, // 🔥 temp lock (checkout)
    },

    lockedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

// ❗ same show में duplicate seat ना बने
seatSchema.index({ show: 1, seatNumber: 1 }, { unique: true });

module.exports = mongoose.model("Seat", seatSchema);