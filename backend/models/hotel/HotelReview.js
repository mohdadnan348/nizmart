const mongoose = require("mongoose");

const hotelReviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
      required: true,
    },

    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RoomBooking",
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
        type: String,
      },
    ],

    isVerified: {
      type: Boolean,
      default: false,
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// ❗ One review per user per hotel
hotelReviewSchema.index({ user: 1, hotel: 1 }, { unique: true });

module.exports = mongoose.model("HotelReview", hotelReviewSchema);