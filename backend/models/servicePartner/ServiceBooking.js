const mongoose = require("mongoose");

const serviceBookingSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    partner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServicePartner",
      required: true,
    },

    partnerService: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PartnerService",
      required: true,
    },

    // 📅 Booking schedule
    bookingDate: {
      type: Date,
      required: true,
    },

    timeSlot: {
      type: String, // "10:00 AM - 11:00 AM"
    },

    // 📍 Service location
    address: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
      required: true,
    },

    // 💰 Pricing
    price: {
      type: Number,
      required: true,
    },

    // 📊 Status tracking
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "rejected",
        "in_progress",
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

    // ⭐ Review after completion
    isReviewed: {
      type: Boolean,
      default: false,
    },

    // 📝 Extra notes
    notes: {
      type: String,
      default: "",
    },

    // 🔁 cancellation reason
    cancelReason: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ServiceBooking", serviceBookingSchema);