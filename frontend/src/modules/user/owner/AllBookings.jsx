import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Check, X, ArrowLeft, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../../utils/axios";
import Toast from "../../common/Toast";

const OwnerAllBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [toast, setToast] = useState(null);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("/owner/bookings");
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await axios.put(`/owner/booking/${id}`, { status });
      setToast({ message: `Booking ${status} successfully!`, type: "success" });
      fetchBookings();
    } catch (error) {
      setToast({ message: "Failed to update booking!", type: "error" });
    }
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

      <nav
        className="flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(20,20,20,0.95)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/owner")}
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
        <h1 className="font-bold text-white">Booking Requests</h1>
      </nav>

      <div className="container mx-auto px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-2"
            style={{ color: "#c9a84c" }}
          >
            Manage
          </p>
          <h1 className="text-4xl font-black text-white">Booking Requests</h1>
        </motion.div>

        {bookings.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen
              size={60}
              className="mx-auto mb-4"
              style={{ color: "#2e2e2e" }}
            />
            <h3 className="font-bold text-white text-xl mb-2">
              No Bookings Yet
            </h3>
            <p className="text-gray-500">Booking requests will appear here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking, i) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl"
                style={{ background: "#141414", border: "1px solid #2e2e2e" }}
              >
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <h3 className="font-black text-white text-lg mb-1">
                      {booking.property?.title}
                    </h3>
                    <p
                      className="flex items-center gap-1 text-sm mb-3"
                      style={{ color: "#888" }}
                    >
                      <MapPin size={14} style={{ color: "#c9a84c" }} />{" "}
                      {booking.property?.location}
                    </p>
                    <div className="flex gap-6">
                      <div>
                        <p className="text-xs" style={{ color: "#888" }}>
                          Tenant
                        </p>
                        <p className="font-semibold text-white text-sm">
                          {booking.tenant?.name}
                        </p>
                        <p className="text-xs" style={{ color: "#888" }}>
                          {booking.tenant?.email}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs" style={{ color: "#888" }}>
                          Period
                        </p>
                        <p className="font-semibold text-white text-sm">
                          {new Date(booking.startDate).toLocaleDateString(
                            "en-US"
                          )}{" "}
                          —{" "}
                          {new Date(booking.endDate).toLocaleDateString(
                            "en-US"
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className="px-3 py-1 rounded-lg text-xs font-bold"
                      style={{
                        background:
                          booking.status === "confirmed"
                            ? "rgba(132,250,176,0.15)"
                            : booking.status === "cancelled"
                            ? "rgba(239,68,68,0.15)"
                            : "rgba(201,168,76,0.15)",
                        color:
                          booking.status === "confirmed"
                            ? "#84fab0"
                            : booking.status === "cancelled"
                            ? "#ef4444"
                            : "#c9a84c",
                        border: `1px solid ${
                          booking.status === "confirmed"
                            ? "#84fab0"
                            : booking.status === "cancelled"
                            ? "#ef4444"
                            : "#c9a84c"
                        }`,
                      }}
                    >
                      {booking.status === "confirmed"
                        ? "✓ Confirmed"
                        : booking.status === "cancelled"
                        ? "✗ Cancelled"
                        : "⏳ Pending"}
                    </span>

                    {booking.status === "pending" && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleStatus(booking._id, "confirmed")}
                          className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold"
                          style={{
                            background: "rgba(132,250,176,0.15)",
                            color: "#84fab0",
                            border: "1px solid #84fab0",
                          }}
                        >
                          <Check size={14} /> Confirm
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleStatus(booking._id, "cancelled")}
                          className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold"
                          style={{
                            background: "rgba(239,68,68,0.15)",
                            color: "#ef4444",
                            border: "1px solid rgba(239,68,68,0.3)",
                          }}
                        >
                          <X size={14} /> Reject
                        </motion.button>
                      </>
                    )}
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

export default OwnerAllBookings;
