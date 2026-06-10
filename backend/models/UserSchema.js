const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String }, // ← tambah
    password: { type: String, required: true },
    userType: {
      type: String,
      enum: ["admin", "owner", "renter"],
      default: "renter",
    },
    profileImage: { type: String }, // ← tambah
    currentLocation: { type: String }, // ← tambah
    isApproved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
