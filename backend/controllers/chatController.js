const Chat = require("../models/ChatSchema");
const Property = require("../models/PropertySchema");

// START OR GET CHAT
const getOrCreateChat = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const property = await Property.findById(propertyId);
    if (!property)
      return res.status(404).json({ message: "Property not found!" });

    let chat = await Chat.findOne({
      property: propertyId,
      renter: req.user.id,
    }).populate("messages.sender", "name userType");

    if (!chat) {
      chat = new Chat({
        property: propertyId,
        renter: req.user.id,
        owner: property.owner,
        messages: [],
      });
      await chat.save();
    }

    await chat.populate("property", "title location");
    await chat.populate("renter", "name email");
    await chat.populate("owner", "name email");

    res.status(200).json(chat);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// SEND MESSAGE
const sendMessage = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { content } = req.body;

    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: "Chat not found!" });

    chat.messages.push({
      sender: req.user.id,
      content,
    });

    await chat.save();
    await chat.populate("messages.sender", "name userType");
    await chat.populate("property", "title location");

    res.status(200).json(chat);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET ALL CHATS FOR OWNER
const getOwnerChats = async (req, res) => {
  try {
    const chats = await Chat.find({ owner: req.user.id })
      .populate("property", "title location")
      .populate("renter", "name email")
      .populate("messages.sender", "name userType");
    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET ALL CHATS FOR RENTER
const getRenterChats = async (req, res) => {
  try {
    const chats = await Chat.find({ renter: req.user.id })
      .populate("property", "title location")
      .populate("owner", "name email")
      .populate("messages.sender", "name userType");
    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

module.exports = {
  getOrCreateChat,
  sendMessage,
  getOwnerChats,
  getRenterChats,
};
