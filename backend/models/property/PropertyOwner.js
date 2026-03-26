const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PropertyOwner",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    type: {
      type: String,
      enum: ["flat", "house", "villa", "pg", "plot"],
      required: true,
    },

    listingType: {
      type: String,
      enum: ["rent", "sale"],
      required: true,
    },

    price: {
      type: Number,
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

    images: [
      {
        type: String,
      },
    ],

    bedrooms: {
      type: Number,
    },

    bathrooms: {
      type: Number,
    },

    area: {
      type: Number, // sq ft
    },

    amenities: [
      {
        type: String, // parking, lift, wifi
      },
    ],

    isAvailable: {
      type: Boolean,
      default: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive", "sold"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);