const mongoose = require("mongoose");

const bulkInquirySchema = new mongoose.Schema(
  {
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "B2BProduct",
    },

    productName: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    unit: {
      type: String, // kg, piece etc
    },

    description: {
      type: String,
      default: "",
    },

    budget: {
      type: Number,
    },

    location: {
      type: String,
    },

    status: {
      type: String,
      enum: ["open", "closed", "cancelled"],
      default: "open",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BulkInquiry", bulkInquirySchema);