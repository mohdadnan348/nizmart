const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    match: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      required: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MatrimonyProfile",
      required: true,
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MatrimonyProfile",
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    attachments: [
      {
        type: String, // image/file URL
      },
    ],

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chat", chatSchema);