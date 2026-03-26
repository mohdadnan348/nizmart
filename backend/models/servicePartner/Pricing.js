const mongoose = require("mongoose");

const pricingSchema = new mongoose.Schema(
  {
    partnerService: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PartnerService",
      required: true,
    },

    basePrice: {
      type: Number,
      required: true,
    },

    priceType: {
      type: String,
      enum: ["fixed", "hourly"],
      default: "fixed",
    },

    // ⏰ Time-based pricing
    timeMultiplier: {
      type: Number,
      default: 1, // peak hour = 1.5x
    },

    // 📍 Location-based pricing
    areaMultiplier: {
      type: Number,
      default: 1,
    },

    // 🔥 Surge pricing
    surgeMultiplier: {
      type: Number,
      default: 1,
    },

    finalPrice: {
      type: Number,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);


// 💰 Auto calculate final price before save
pricingSchema.pre("save", function (next) {
  this.finalPrice =
    this.basePrice *
    this.timeMultiplier *
    this.areaMultiplier *
    this.surgeMultiplier;

  next();
});

module.exports = mongoose.model("Pricing", pricingSchema);