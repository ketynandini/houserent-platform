const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {
  upload,
  addProperty,
  getMyProperties,
  updateProperty,
  updatePropertyWithMedia,
  deleteProperty,
  getMyBookings,
  updateBookingStatus,
} = require("../controllers/ownerController");

router.post(
  "/property",
  authMiddleware,
  upload.array("files", 10),
  addProperty
);
router.get("/properties", authMiddleware, getMyProperties);
router.put("/property/:id", authMiddleware, updateProperty);
router.put(
  "/property-media/:id",
  authMiddleware,
  upload.array("files", 10),
  updatePropertyWithMedia
);
router.delete("/property/:id", authMiddleware, deleteProperty);
router.get("/bookings", authMiddleware, getMyBookings);
router.put("/booking/:id", authMiddleware, updateBookingStatus);

module.exports = router;
