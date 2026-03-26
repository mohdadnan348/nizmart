const mongoose = require("mongoose");

const propertyBookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PropertyOwner",
      required: true,
    },

    bookingType: {
      type: String,
      enum: ["visit", "rent", "buy"],
      default: "visit",
    },

    visitDate: {
      type: Date,
    },

    message: {
      type: String,
      default: "",
    },

    // 💰 for rent deals
    amount: {
      type: Number,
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
  },
  { timestamps: true }
);

module.exports = mongoose.model("PropertyBooking", propertyBookingSchema);