import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Search, ArrowLeft, BookOpen } from "lucide-react";
import axios from "../../utils/axios";
import { useNavigate } from "react-router-dom";

const AdminAllBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get("/admin/bookings");
        setBookings(res.data);
        setFiltered(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetch();
  }, []);

  useEffect(() => {
    let result = bookings;
    if (search)
      result = result.filter(
        (b) =>
          b.property?.title?.toLowerCase().includes(search.toLowerCase()) ||
          b.tenant?.name?.toLowerCase().includes(search.toLowerCase())
      );
    if (filterStatus !== "All")
      result = result.filter((b) => b.status === filterStatus.toLowerCase());
    setFiltered(result);
  }, [search, filterStatus, bookings]);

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
      <nav
        className="flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(20,20,20,0.95)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin")}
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
        <h1 className="font-bold text-white">All Bookings</h1>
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
            Monitor
          </p>
          <h1 className="text-4xl font-black text-white mb-6">All Bookings</h1>

          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-64">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: "#c9a84c" }}
              />
              <input
                type="text"
                placeholder="Search by property or tenant..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-white text-sm outline-none"
                style={{ background: "#141414", border: "1px solid #2e2e2e" }}
                onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
              />
            </div>
            <div className="flex gap-2">
              {["All", "Pending", "Confirmed", "Cancelled"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
                  style={
                    filterStatus === status
                      ? {
                          background:
                            "linear-gradient(135deg, #c9a84c, #e8c97a)",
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
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <p className="text-sm mb-6" style={{ color: "#888" }}>
          Showing <span style={{ color: "#c9a84c" }}>{filtered.length}</span>{" "}
          bookings
        </p>

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen
                size={60}
                className="mx-auto mb-4"
                style={{ color: "#2e2e2e" }}
              />
              <h3 className="font-bold text-white text-xl mb-2">
                No Bookings Found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            filtered.map((booking, i) => (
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
                    <div className="flex gap-8">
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
                          Booking Date
                        </p>
                        <p className="font-semibold text-white text-sm">
                          {new Date(booking.bookingDate).toLocaleDateString(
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
                  <span
                    className="px-3 py-1 rounded-lg text-xs font-bold"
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
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAllBookings;
