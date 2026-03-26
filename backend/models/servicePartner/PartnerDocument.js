const mongoose = require("mongoose");

const partnerDocumentSchema = new mongoose.Schema(
  {
    partner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServicePartner",
      required: true,
    },

    documentType: {
      type: String,
      enum: [
        "aadhaar",
        "pan",
        "driving_license",
        "passport",
        "other",
      ],
      required: true,
    },

    documentNumber: {
      type: String,
      required: true,
    },

    documentImage: {
      type: String, // file path / URL
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },

    verifiedAt: {
      type: Date,
    },

    rejectionReason: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PartnerDocument", partnerDocumentSchema);