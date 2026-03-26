const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      unique: true,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
    },

    reservedStock: {
      type: Number,
      default: 0, // items in cart / order
    },

    lowStockThreshold: {
      type: Number,
      default: 5,
    },

    status: {
      type: String,
      enum: ["in_stock", "out_of_stock"],
      default: "in_stock",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inventory", inventorySchema);