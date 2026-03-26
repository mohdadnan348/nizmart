const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      required: true,
    },

    type: {
      type: String,
      enum: ["car", "bike", "auto"],
      required: true,
    },

    model: {
      type: String,
      required: true, // e.g. "Swift", "Activa"
    },

    numberPlate: {
      type: String,
      required: true,
      unique: true,
    },

    color: {
      type: String,
    },

    capacity: {
      type: Number, // number of passengers
      default: 4,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);