const mongoose = require("mongoose");

const callSchema = new mongoose.Schema(
  {
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },

    caller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    callType: {
      type: String,
      enum: ["audio", "video"],
      default: "audio",
    },

    status: {
      type: String,
      enum: [
        "initiated",
        "ringing",
        "answered",
        "missed",
        "rejected",
        "ended",
      ],
      default: "initiated",
    },

    startedAt: {
      type: Date,
    },

    endedAt: {
      type: Date,
    },

    duration: {
      type: Number, // seconds
      default: 0,
    },

    recordingUrl: {
      type: String,
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// Auto-calculate duration
callSchema.pre("save", function (next) {
  if (this.startedAt && this.endedAt) {
    this.duration =
      Math.floor(
        (this.endedAt - this.startedAt) / 1000
      );
  }
  next();
});

module.exports = mongoose.model("Call", callSchema);