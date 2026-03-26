const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    description: {
      type: String,
      default: "",
    },

    module: {
      type: String,
      required: true,
      // Example: USER, ORDER, SERVICE, BOOKING
    },

    action: {
      type: String,
      required: true,
      // Example: CREATE, READ, UPDATE, DELETE, MANAGE
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Permission", permissionSchema);