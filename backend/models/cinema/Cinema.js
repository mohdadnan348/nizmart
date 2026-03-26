const mongoose = require("mongoose");

const cinemaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    address: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
      required: true,
    },

    city: {
      type: String,
    },

    screens: {
      type: Number,
      default: 1,
    },

    amenities: [
      {
        type: String, // AC, Parking, Food Court
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cinema", cinemaSchema);