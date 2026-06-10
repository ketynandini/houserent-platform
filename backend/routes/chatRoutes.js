const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {
  getOrCreateChat,
  sendMessage,
  getOwnerChats,
  getRenterChats,
} = require("../controllers/chatController");

router.get("/property/:propertyId", authMiddleware, getOrCreateChat);
router.post("/send/:chatId", authMiddleware, sendMessage);
router.get("/owner", authMiddleware, getOwnerChats);
router.get("/renter", authMiddleware, getRenterChats);

module.exports = router;
