const User = require("../models/UserSchema");
const Property = require("../models/PropertySchema");
const Booking = require("../models/BookingSchema");

// LIHAT SEMUA USER
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// APPROVE OWNER
const approveOwner = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan!" });
    }

    res.status(200).json({ message: "Owner berhasil di-approve!", user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// LIHAT SEMUA PROPERTI
const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("owner", "name email");
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// LIHAT SEMUA BOOKING
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("property", "title location")
      .populate("tenant", "name email");
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

module.exports = {
  getAllUsers,
  approveOwner,
  getAllProperties,
  getAllBookings,
};
