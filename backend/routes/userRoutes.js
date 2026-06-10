const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {
  registerUser,
  loginUser,
  getAllProperties,
  bookProperty,
  getMyBookings,
  getBookingHistory,
  cancelBooking,
} = require("../controllers/userController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/properties", authMiddleware, getAllProperties);
router.post("/book/:id", authMiddleware, bookProperty);
router.get("/bookings", authMiddleware, getMyBookings);
router.get("/booking-history", authMiddleware, getBookingHistory);
router.put("/booking/cancel/:id", authMiddleware, cancelBooking);

module.exports = router;
