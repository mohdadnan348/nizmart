const mongoose = require("mongoose");

const interestSchema = new mongoose.Schema(
  {
    fromProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MatrimonyProfile",
      required: true,
    },

    toProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MatrimonyProfile",
      required: true,
    },

    message: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "cancelled"],
      default: "pending",
    },

    respondedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

// ❗ duplicate interest रोकने के लिए
interestSchema.index(
  { fromProfile: 1, toProfile: 1 },
  { unique: true }
);

module.exports = mongoose.model("Interest", interestSchema);