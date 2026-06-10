import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowLeft, MessageCircle, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../../utils/axios";

const RenterChat = () => {
  const navigate = useNavigate();
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [selectedChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchChats = async () => {
    try {
      const res = await axios.get("/chat/renter");
      setChats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post(`/chat/send/${selectedChat._id}`, {
        content: message,
      });
      setSelectedChat(res.data);
      setMessage("");
      fetchChats();
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a" }}>
      {/* Navbar */}
      <nav
        className="flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(20,20,20,0.95)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/renter")}
            className="p-2 rounded-xl transition-all hover:opacity-80"
            style={{ background: "#1c1c1c", color: "#c9a84c" }}
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2.5 group">
            {/* Icon rumah dengan kucing */}
            <div className="flex items-center gap-2.5">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3,6px)",
                  gap: "3px",
                }}
              >
                {[1, 1, 0, 1, 0, 0, 0, 0, 0].map((on, i) => (
                  <div
                    key={i}
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: on ? "#C9A84C" : "#333",
                    }}
                  />
                ))}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "2px" }}
              >
                <span
                  style={{
                    fontFamily: "'Trebuchet MS',Arial,sans-serif",
                    fontSize: "18px",
                    fontWeight: "700",
                    letterSpacing: "5px",
                    color: "#fff",
                    lineHeight: 1,
                  }}
                >
                  <span style={{ color: "#C9A84C" }}>KEY</span>HOME
                </span>
                <span
                  style={{
                    fontFamily: "Arial,sans-serif",
                    fontSize: "7.5px",
                    letterSpacing: "4px",
                    color: "#444",
                  }}
                >
                  WHERE LOVE LIVES
                </span>
              </div>
            </div>
          </div>
        </div>
        <h1 className="font-bold text-white">My Chats</h1>
      </nav>

      <div className="flex h-[calc(100vh-72px)]">
        {/* Sidebar — Chat List */}
        <div
          className="w-80 flex-shrink-0 overflow-y-auto"
          style={{ background: "#141414", borderRight: "1px solid #1c1c1c" }}
        >
          <div className="p-4">
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <MessageCircle size={18} style={{ color: "#c9a84c" }} />
              Conversations
            </h2>
            {chats.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle
                  size={40}
                  className="mx-auto mb-3"
                  style={{ color: "#2e2e2e" }}
                />
                <p className="text-gray-500 text-sm">No conversations yet</p>
                <p className="text-gray-600 text-xs mt-1">
                  Start by messaging a property owner
                </p>
              </div>
            ) : (
              chats.map((chat) => (
                <motion.div
                  key={chat._id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedChat(chat)}
                  className="p-4 rounded-xl mb-2 cursor-pointer transition-all"
                  style={{
                    background:
                      selectedChat?._id === chat._id
                        ? "linear-gradient(135deg, #c9a84c20, #e8c97a10)"
                        : "#1c1c1c",
                    border:
                      selectedChat?._id === chat._id
                        ? "1px solid #c9a84c"
                        : "1px solid #2e2e2e",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                        color: "#0a0a0a",
                      }}
                    >
                      {chat.owner?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-white text-sm truncate">
                        {chat.owner?.name}
                      </p>
                      <p
                        className="text-xs truncate flex items-center gap-1"
                        style={{ color: "#888" }}
                      >
                        <Home size={10} /> {chat.property?.title}
                      </p>
                      {chat.messages?.length > 0 && (
                        <p
                          className="text-xs truncate mt-0.5"
                          style={{ color: "#666" }}
                        >
                          {chat.messages[chat.messages.length - 1]?.content}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div
                className="px-6 py-4 flex items-center gap-4"
                style={{
                  background: "#141414",
                  borderBottom: "1px solid #1c1c1c",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                    color: "#0a0a0a",
                  }}
                >
                  {selectedChat.owner?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-white">
                    {selectedChat.owner?.name}
                  </p>
                  <p
                    className="text-xs flex items-center gap-1"
                    style={{ color: "#c9a84c" }}
                  >
                    <Home size={10} /> {selectedChat.property?.title}
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {selectedChat.messages?.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageCircle
                      size={40}
                      className="mx-auto mb-3"
                      style={{ color: "#2e2e2e" }}
                    />
                    <p className="text-gray-500 text-sm">No messages yet</p>
                    <p className="text-gray-600 text-xs mt-1">
                      Start the conversation!
                    </p>
                  </div>
                ) : (
                  <AnimatePresence>
                    {selectedChat.messages.map((msg, i) => {
                      const isMe =
                        msg.sender?._id === user?.id || msg.sender === user?.id;
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex ${
                            isMe ? "justify-end" : "justify-start"
                          }`}
                        >
                          <div className="max-w-xs lg:max-w-md">
                            {!isMe && (
                              <p
                                className="text-xs mb-1 ml-1"
                                style={{ color: "#888" }}
                              >
                                {msg.sender?.name}
                              </p>
                            )}
                            <div
                              className="px-4 py-3 rounded-2xl text-sm font-medium"
                              style={
                                isMe
                                  ? {
                                      background:
                                        "linear-gradient(135deg, #c9a84c, #e8c97a)",
                                      color: "#0a0a0a",
                                      borderBottomRightRadius: "4px",
                                    }
                                  : {
                                      background: "#1c1c1c",
                                      color: "#e2e8f0",
                                      border: "1px solid #2e2e2e",
                                      borderBottomLeftRadius: "4px",
                                    }
                              }
                            >
                              {msg.content}
                            </div>
                            <p
                              className={`text-xs mt-1 ${
                                isMe ? "text-right" : "text-left"
                              }`}
                              style={{ color: "#555" }}
                            >
                              {new Date(msg.createdAt).toLocaleTimeString(
                                "en-US",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <form
                onSubmit={handleSend}
                className="p-4 flex gap-3"
                style={{
                  background: "#141414",
                  borderTop: "1px solid #1c1c1c",
                }}
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 rounded-xl text-white text-sm outline-none transition-all"
                  style={{ background: "#1c1c1c", border: "1px solid #2e2e2e" }}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
                <motion.button
                  type="submit"
                  disabled={loading || !message.trim()}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: message.trim()
                      ? "linear-gradient(135deg, #c9a84c, #e8c97a)"
                      : "#2e2e2e",
                    color: message.trim() ? "#0a0a0a" : "#555",
                  }}
                >
                  <Send size={18} />
                </motion.button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageCircle
                  size={60}
                  className="mx-auto mb-4"
                  style={{ color: "#2e2e2e" }}
                />
                <h3 className="font-bold text-white text-xl mb-2">
                  Your Messages
                </h3>
                <p className="text-gray-500 text-sm">
                  Select a conversation to start chatting
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RenterChat;
