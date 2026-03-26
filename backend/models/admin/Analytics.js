const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      index: true,
    },

    totalUsers: {
      type: Number,
      default: 0,
    },

    newUsers: {
      type: Number,
      default: 0,
    },

    totalOrders: {
      type: Number,
      default: 0,
    },

    totalRevenue: {
      type: Number,
      default: 0,
    },

    moduleStats: {
      b2cOrders: {
        type: Number,
        default: 0,
      },

      b2bOrders: {
        type: Number,
        default: 0,
      },

      rides: {
        type: Number,
        default: 0,
      },

      hotelBookings: {
        type: Number,
        default: 0,
      },

      foodOrders: {
        type: Number,
        default: 0,
      },

      propertyBookings: {
        type: Number,
        default: 0,
      },
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// One analytics record per day
analyticsSchema.index({ date: 1 }, { unique: true });

module.exports = mongoose.model("Analytics", analyticsSchema);