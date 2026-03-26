const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      // order / booking / payout etc.
    },

    referenceType: {
      type: String,
      enum: [
        "order",
        "booking",
        "ride",
        "hotel",
        "food",
        "property",
        "subscription",
        "payout",
        "refund",
        "wallet",
      ],
      required: true,
    },

    transactionType: {
      type: String,
      enum: ["credit", "debit"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "INR",
    },

    paymentMethod: {
      type: String,
      enum: [
        "cash",
        "upi",
        "card",
        "netbanking",
        "wallet",
      ],
    },

    status: {
      type: String,
      enum: [
        "pending",
        "success",
        "failed",
        "refunded",
      ],
      default: "pending",
    },

    transactionId: {
      type: String,
      unique: true,
    },

    description: {
      type: String,
      default: "",
    },

    processedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

// 🔥 Fast search
transactionSchema.index({ user: 1 });
transactionSchema.index({ transactionId: 1 });

module.exports = mongoose.model(
  "Transaction",
  transactionSchema
);