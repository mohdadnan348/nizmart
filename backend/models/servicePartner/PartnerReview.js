const mongoose = require("mongoose");

const partnerReviewSchema = new mongoose.Schema(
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

    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServiceBooking",
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    review: {
      type: String,
      default: "",
    },

    images: [
      {
        type: String, // optional proof images
      },
    ],

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// ❗ One review per booking
partnerReviewSchema.index({ booking: 1 }, { unique: true });

module.exports = mongoose.model("PartnerReview", partnerReviewSchema);