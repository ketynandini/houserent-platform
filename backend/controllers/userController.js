const User = require("../models/UserSchema");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Property = require("../models/PropertySchema");
const Booking = require("../models/BookingSchema");
const BookingHistory = require("../models/BookingHistory");

// REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, password, userType } = req.body;

    // Cek email sudah ada atau belum
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email sudah terdaftar!" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      userType: userType || "renter",
    });

    await newUser.save();
    res.status(201).json({ message: "Registrasi berhasil!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// LOGIN
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan!" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Password salah!" });
    }

    const token = jwt.sign(
      { id: user._id, userType: user.userType },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login berhasil!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// LIHAT SEMUA PROPERTI (untuk renter browse)
const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find({ status: "available" }).populate(
      "owner",
      "name email"
    );
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// BOOKING PROPERTI
const bookProperty = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    // Cek properti ada dan available
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Properti tidak ditemukan!" });
    }
    if (property.status === "booked") {
      return res.status(400).json({ message: "Properti sudah dibooking!" });
    }

    const newBooking = new Booking({
      property: req.params.id,
      tenant: req.user.id,
      startDate,
      endDate,
    });

    await newBooking.save();
    res.status(201).json({
      message: "Booking berhasil! Menunggu konfirmasi owner.",
      booking: newBooking,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// CANCEL BOOKING
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      tenant: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found!" });
    }

    if (booking.status === "confirmed") {
      return res
        .status(400)
        .json({ message: "Cannot cancel a confirmed booking!" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled!" });
    }

    booking.status = "cancelled";
    await booking.save();

    res
      .status(200)
      .json({ message: "Booking cancelled successfully!", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
// LIHAT HISTORY BOOKING RENTER
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ tenant: req.user.id }).populate(
      "property",
      "title location rentAmount"
    );
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// LIHAT BOOKING HISTORY
const getBookingHistory = async (req, res) => {
  try {
    const history = await BookingHistory.find({ user: req.user.id })
      .populate("property", "title location rentAmount")
      .populate("booking", "status startDate endDate");
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
module.exports = {
  registerUser,
  loginUser,
  getAllProperties,
  bookProperty,
  getMyBookings,
  getBookingHistory,
  cancelBooking,
};
