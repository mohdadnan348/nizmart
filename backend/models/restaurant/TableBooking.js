const mongoose = require("mongoose");

const tableBookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },

    bookingDate: {
      type: Date,
      required: true,
    },

    timeSlot: {
      type: String, // e.g. "7:00 PM - 8:00 PM"
      required: true,
    },

    guests: {
      type: Number,
      required: true,
    },

    tableNumber: {
      type: String,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "seated",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },

    specialRequest: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TableBooking", tableBookingSchema);