const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String },
    location: { type: String, required: true },
    rentAmount: { type: Number, required: true },
    propertyType: { type: String }, // apartment, house, kost, dll
    furnishingStatus: { type: String }, // furnished, unfurnished
    amenities: [String],
    images: [String],
    videos: [String],
    status: {
      type: String,
      enum: ["available", "booked"],
      default: "available",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
