const mongoose = require("mongoose");

const showSchema = new mongoose.Schema(
  {
    cinema: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cinema",
      required: true,
    },

    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
    },

    screenNumber: {
      type: Number,
      required: true,
    },

    showTime: {
      type: Date,
      required: true,
      index: true,
    },

    endTime: {
      type: Date,
    },

    price: {
      type: Number,
      required: true,
    },

    totalSeats: {
      type: Number,
      required: true,
    },

    availableSeats: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["scheduled", "running", "completed", "cancelled"],
      default: "scheduled",
    },
  },
  { timestamps: true }
);

// 🔥 Auto calculate endTime
showSchema.pre("save", function (next) {
  if (this.showTime && this.movie && !this.endTime) {
    // NOTE: actual duration fetch controller में करना better है
    this.endTime = new Date(this.showTime);
  }
  next();
});

module.exports = mongoose.model("Show", showSchema);