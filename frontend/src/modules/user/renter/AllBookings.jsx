import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  ArrowLeft,
  BookOpen,
  MessageCircle,
  X,
  AlertTriangle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../../utils/axios";
import Toast from "../../common/Toast";

const RenterBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");
  const [toast, setToast] = useState(null);
  const [cancelModal, setCancelModal] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("/user/bookings");
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async () => {
    if (!cancelModal) return;
    setCancelling(true);
    try {
      await axios.put(`/user/booking/cancel/${cancelModal._id}`);
      setToast({ message: "Booking cancelled successfully!", type: "success" });
      setCancelModal(null);
      fetchBookings();
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Failed to cancel booking!",
        type: "error",
      });
    } finally {
      setCancelling(false);
    }
  };

  const filtered =
    filterStatus === "All"
      ? bookings
      : bookings.filter((b) => b.status === filterStatus.toLowerCase());

  const statusStyle = {
    confirmed: {
      bg: "rgba(132,250,176,0.15)",
      color: "#84fab0",
      border: "rgba(132,250,176,0.3)",
      label: "✓ Confirmed",
    },
    pending: {
      bg: "rgba(201,168,76,0.15)",
      color: "#c9a84c",
      border: "rgba(201,168,76,0.3)",
      label: "⏳ Pending",
    },
    cancelled: {
      bg: "rgba(239,68,68,0.15)",
      color: "#ef4444",
      border: "rgba(239,68,68,0.3)",
      label: "✗ Cancelled",
    },
  };

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a" }}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Cancel Confirmation Modal */}
      <AnimatePresence>
        {cancelModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ background: "rgba(0,0,0,0.8)" }}
            onClick={() => setCancelModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md p-8 rounded-2xl"
              style={{
                background: "#141414",
                border: "1px solid rgba(239,68,68,0.3)",
              }}
            >
              <div className="text-center mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(239,68,68,0.15)" }}
                >
                  <AlertTriangle size={32} style={{ color: "#ef4444" }} />
                </div>
                <h3 className="text-xl font-black text-white mb-2">
                  Cancel Booking?
                </h3>
                <p className="text-sm" style={{ color: "#888" }}>
                  Are you sure you want to cancel your booking for
                </p>
                <p className="font-bold mt-1" style={{ color: "#c9a84c" }}>
                  {cancelModal.property?.title}
                </p>
                <p className="text-xs mt-2" style={{ color: "#666" }}>
                  This action cannot be undone.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setCancelModal(null)}
                  className="flex-1 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-80"
                  style={{
                    background: "#1c1c1c",
                    color: "#888",
                    border: "1px solid #2e2e2e",
                  }}
                >
                  Keep Booking
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCancel}
                  disabled={cancelling}
                  className="flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
                  style={{ background: "rgba(239,68,68,0.9)", color: "white" }}
                >
                  {cancelling ? (
                    "Cancelling..."
                  ) : (
                    <>
                      <X size={16} /> Yes, Cancel
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
            className="p-2 rounded-xl"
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
        <div className="flex items-center gap-3">
          {[
            { label: "🏠 Browse", path: "/renter/properties" },
            { label: "📋 Bookings", path: "/renter/bookings" },
            { label: "💬 Chats", path: "/renter/chat" },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background:
                  item.path === "/renter/bookings"
                    ? "rgba(201,168,76,0.15)"
                    : "#1c1c1c",
                color: item.path === "/renter/bookings" ? "#c9a84c" : "#888",
                border:
                  item.path === "/renter/bookings"
                    ? "1px solid rgba(201,168,76,0.3)"
                    : "1px solid #2e2e2e",
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
            className="px-4 py-2 rounded-xl text-sm font-semibold"
            style={{
              background: "#1c1c1c",
              color: "#888",
              border: "1px solid #2e2e2e",
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-8 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-2"
            style={{ color: "#c9a84c" }}
          >
            My Bookings
          </p>
          <h1 className="text-4xl font-black text-white mb-6">
            Booking History
          </h1>

          {/* Filter Tabs */}
          <div className="flex gap-3">
            {["All", "Pending", "Confirmed", "Cancelled"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
                style={
                  filterStatus === status
                    ? {
                        background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                        color: "#0a0a0a",
                      }
                    : {
                        background: "#141414",
                        color: "#888",
                        border: "1px solid #2e2e2e",
                      }
                }
              >
                {status}
                {status === "Pending" &&
                  bookings.filter((b) => b.status === "pending").length > 0 && (
                    <span
                      className="ml-2 px-1.5 py-0.5 rounded-full text-xs font-black"
                      style={{ background: "#ef4444", color: "white" }}
                    >
                      {bookings.filter((b) => b.status === "pending").length}
                    </span>
                  )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-36 rounded-2xl animate-pulse"
                style={{ background: "#141414" }}
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen
              size={60}
              className="mx-auto mb-4"
              style={{ color: "#2e2e2e" }}
            />
            <h3 className="font-bold text-white text-xl mb-2">
              No Bookings Found
            </h3>
            <p className="text-gray-500 mb-6">
              {filterStatus === "All"
                ? "You haven't made any bookings yet"
                : `No ${filterStatus} bookings`}
            </p>
            <button
              onClick={() => navigate("/renter/properties")}
              className="px-6 py-3 rounded-xl font-bold text-sm"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                color: "#0a0a0a",
              }}
            >
              Browse Properties
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((booking, i) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl"
                style={{
                  background: "#141414",
                  border: `1px solid ${
                    booking.status === "cancelled"
                      ? "rgba(239,68,68,0.2)"
                      : "#2e2e2e"
                  }`,
                }}
              >
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-black text-white text-xl mb-2 truncate">
                      {booking.property?.title}
                    </h3>
                    <p
                      className="flex items-center gap-1 text-sm mb-4"
                      style={{ color: "#888" }}
                    >
                      <MapPin size={14} style={{ color: "#c9a84c" }} />
                      {booking.property?.location}
                    </p>
                    <div className="flex flex-wrap gap-6">
                      <div>
                        <p className="text-xs mb-1" style={{ color: "#888" }}>
                          Monthly Rent
                        </p>
                        <p className="font-black" style={{ color: "#c9a84c" }}>
                          Rp{" "}
                          {booking.property?.rentAmount?.toLocaleString(
                            "id-ID"
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs mb-1" style={{ color: "#888" }}>
                          Start Date
                        </p>
                        <p className="font-semibold text-white text-sm flex items-center gap-1">
                          <Calendar size={13} style={{ color: "#c9a84c" }} />
                          {new Date(booking.startDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs mb-1" style={{ color: "#888" }}>
                          End Date
                        </p>
                        <p className="font-semibold text-white text-sm flex items-center gap-1">
                          <Calendar size={13} style={{ color: "#c9a84c" }} />
                          {new Date(booking.endDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Side */}
                  <div className="flex flex-col items-end gap-3">
                    {/* Status Badge */}
                    <span
                      className="px-4 py-2 rounded-xl text-sm font-bold"
                      style={{
                        background: statusStyle[booking.status]?.bg,
                        color: statusStyle[booking.status]?.color,
                        border: `1px solid ${
                          statusStyle[booking.status]?.border
                        }`,
                      }}
                    >
                      {statusStyle[booking.status]?.label}
                    </span>

                    <div className="flex gap-2">
                      {/* Chat Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate("/renter/chat")}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
                        style={{
                          background: "#1c1c1c",
                          color: "#c9a84c",
                          border: "1px solid rgba(201,168,76,0.2)",
                        }}
                      >
                        <MessageCircle size={14} /> Chat
                      </motion.button>

                      {/* Cancel Button — hanya untuk pending */}
                      {booking.status === "pending" && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setCancelModal(booking)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
                          style={{
                            background: "rgba(239,68,68,0.15)",
                            color: "#ef4444",
                            border: "1px solid rgba(239,68,68,0.3)",
                          }}
                        >
                          <X size={14} /> Cancel
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RenterBookings;
