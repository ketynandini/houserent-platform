const Property = require("../models/PropertySchema");
const Booking = require("../models/BookingSchema");
const multer = require("multer");
const path = require("path");

// ===== MULTER SETUP =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "-"));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // max 50MB untuk video
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp|mp4|mov|avi|mkv/;
    const isValid = allowedTypes.test(
      path.extname(file.originalname).toLowerCase()
    );
    if (isValid) cb(null, true);
    else cb(new Error("Only images and videos allowed!"));
  },
});

// ===== UPDATE PROPERTI =====
const updatePropertyWithMedia = async (req, res) => {
  try {
    const property = await Property.findOne({
      _id: req.params.id,
      owner: req.user.id,
    });
    if (!property)
      return res.status(404).json({ message: "Property not found!" });

    const {
      title,
      description,
      location,
      rentAmount,
      propertyType,
      furnishingStatus,
      amenities,
      existingImages,
      existingVideos,
    } = req.body;

    // File baru yang diupload
    const newImages =
      req.files
        ?.filter((f) => f.mimetype.startsWith("image/"))
        .map((f) => `/uploads/${f.filename}`) || [];
    const newVideos =
      req.files
        ?.filter((f) => f.mimetype.startsWith("video/"))
        .map((f) => `/uploads/${f.filename}`) || [];

    // Gabung existing + new
    const existingImagesArr = existingImages
      ? Array.isArray(existingImages)
        ? existingImages
        : [existingImages]
      : [];
    const existingVideosArr = existingVideos
      ? Array.isArray(existingVideos)
        ? existingVideos
        : [existingVideos]
      : [];

    const updatedProperty = await Property.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      {
        title,
        description,
        location,
        rentAmount: Number(rentAmount),
        propertyType,
        furnishingStatus,
        amenities:
          typeof amenities === "string"
            ? amenities
                .split(",")
                .map((a) => a.trim())
                .filter(Boolean)
            : amenities,
        images: [...existingImagesArr, ...newImages],
        videos: [...existingVideosArr, ...newVideos],
      },
      { new: true }
    );

    res
      .status(200)
      .json({ message: "Property updated!", property: updatedProperty });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ===== TAMBAH PROPERTI =====
const addProperty = async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      rentAmount,
      propertyType,
      furnishingStatus,
      amenities,
    } = req.body;

    const images =
      req.files
        ?.filter((f) => f.mimetype.startsWith("image/"))
        .map((f) => `/uploads/${f.filename}`) || [];
    const videos =
      req.files
        ?.filter((f) => f.mimetype.startsWith("video/"))
        .map((f) => `/uploads/${f.filename}`) || [];

    const newProperty = new Property({
      owner: req.user.id,
      title,
      description,
      location,
      rentAmount: Number(rentAmount),
      propertyType,
      furnishingStatus,
      amenities:
        typeof amenities === "string"
          ? amenities
              .split(",")
              .map((a) => a.trim())
              .filter(Boolean)
          : amenities,
      images,
      videos,
    });

    await newProperty.save();
    res
      .status(201)
      .json({ message: "Property added successfully!", property: newProperty });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ===== LIHAT PROPERTI MILIK OWNER =====
const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user.id });
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ===== UPDATE PROPERTI =====
const updateProperty = async (req, res) => {
  try {
    const property = await Property.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { new: true }
    );

    if (!property) {
      return res.status(404).json({ message: "Property not found!" });
    }

    res.status(200).json({ message: "Property updated!", property });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ===== HAPUS PROPERTI =====
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!property) {
      return res.status(404).json({ message: "Property not found!" });
    }

    res.status(200).json({ message: "Property deleted!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ===== LIHAT BOOKING MILIK OWNER =====
const getMyBookings = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user.id });
    const propertyIds = properties.map((p) => p._id);

    const bookings = await Booking.find({ property: { $in: propertyIds } })
      .populate("property", "title location rentAmount")
      .populate("tenant", "name email");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ===== UPDATE STATUS BOOKING =====
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found!" });
    }

    res.status(200).json({ message: "Booking status updated!", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

module.exports = {
  upload,
  addProperty,
  getMyProperties,
  updateProperty,
  updatePropertyWithMedia,
  deleteProperty,
  getMyBookings,
  updateBookingStatus,
};
