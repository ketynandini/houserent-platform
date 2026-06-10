import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Search,
  Home,
  MessageCircle,
  ChevronRight,
  Filter,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../../utils/axios";
import Toast from "../../common/Toast";
import ImageSlider from "../../../utils/ImageSlider";
const RenterAllProperties = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const propertyTypes = [
    "All",
    "Kost",
    "Apartment",
    "House",
    "Kontrakan",
    "Villa",
  ];

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await axios.get("/user/properties");
        setProperties(res.data);
        setFiltered(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  useEffect(() => {
    let result = properties;
    if (search) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.location.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (filterType !== "All") {
      result = result.filter(
        (p) => p.propertyType?.toLowerCase() === filterType.toLowerCase()
      );
    }
    setFiltered(result);
  }, [search, filterType, properties]);

  const handleBook = async (propertyId) => {
    try {
      await axios.post(`/user/book/${propertyId}`, {
        startDate: new Date(),
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      });
      setToast({
        message: "Booking successful! Waiting for owner confirmation.",
        type: "success",
      });
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Booking failed!",
        type: "error",
      });
    }
  };

  const handleChat = async (propertyId) => {
    try {
      await axios.get(`/chat/property/${propertyId}`);
      navigate("/renter/chat");
    } catch (error) {
      console.log(error);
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

      {/* Navbar */}
      <nav
        className="flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(20,20,20,0.95)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <div className="flex items-center gap-2.5 group">
          {/* logo rumah */}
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
                background: "#1c1c1c",
                color: "#888",
                border: "1px solid #2e2e2e",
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
            Discover
          </p>
          <h1 className="text-4xl font-black text-white">
            Available Properties
          </h1>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: "#c9a84c" }}
            />
            <input
              type="text"
              placeholder="Search by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-white text-sm outline-none"
              style={{ background: "#141414", border: "1px solid #2e2e2e" }}
              onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
              onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            <Filter
              size={16}
              className="flex-shrink-0 mt-2"
              style={{ color: "#888" }}
            />
            {propertyTypes.map((type) => (
              <motion.button
                key={type}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilterType(type)}
                className="px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all"
                style={
                  filterType === type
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
                {type}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <p className="text-sm mb-6" style={{ color: "#888" }}>
          Showing <span style={{ color: "#c9a84c" }}>{filtered.length}</span>{" "}
          properties
        </p>

        {/* Property Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-80 rounded-2xl animate-pulse"
                style={{ background: "#141414" }}
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Home
              size={60}
              className="mx-auto mb-4"
              style={{ color: "#2e2e2e" }}
            />
            <h3 className="font-bold text-white text-xl mb-2">
              No Properties Found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property, i) => (
              <motion.div
                key={property._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden"
                style={{ background: "#141414", border: "1px solid #2e2e2e" }}
              >
                {/* Image */}
                <div className="relative">
                  <ImageSlider
                    images={property.images}
                    videos={property.videos}
                    height="h-48"
                  />
                  <div
                    className="absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-bold z-10"
                    style={{
                      background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                      color: "#0a0a0a",
                    }}
                  >
                    {property.propertyType || "Property"}
                  </div>
                  <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-bold z-10"
                    style={{
                      background:
                        property.status === "available"
                          ? "rgba(132,250,176,0.2)"
                          : "rgba(239,68,68,0.2)",
                      color:
                        property.status === "available" ? "#84fab0" : "#ef4444",
                      border: `1px solid ${
                        property.status === "available" ? "#84fab0" : "#ef4444"
                      }`,
                    }}
                  >
                    {property.status === "available"
                      ? "● Available"
                      : "● Booked"}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-white text-lg mb-1 truncate">
                    {property.title}
                  </h3>
                  <p
                    className="flex items-center gap-1 text-sm mb-3"
                    style={{ color: "#888" }}
                  >
                    <MapPin size={14} style={{ color: "#c9a84c" }} />{" "}
                    {property.location}
                  </p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {property.amenities?.slice(0, 3).map((a) => (
                      <span
                        key={a}
                        className="px-2 py-0.5 rounded-lg text-xs font-medium"
                        style={{
                          background: "#1c1c1c",
                          color: "#888",
                          border: "1px solid #2e2e2e",
                        }}
                      >
                        {a}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs" style={{ color: "#888" }}>
                        Per Month
                      </p>
                      <p
                        className="text-xl font-black"
                        style={{ color: "#c9a84c" }}
                      >
                        Rp {property.rentAmount?.toLocaleString("id-ID")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs" style={{ color: "#888" }}>
                        Owner
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {property.owner?.name}
                      </p>
                    </div>
                  </div>

                  {/* Buttons */}
                  {property.status === "available" && (
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleBook(property._id)}
                        className="flex-1 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1"
                        style={{
                          background:
                            "linear-gradient(135deg, #c9a84c, #e8c97a)",
                          color: "#0a0a0a",
                        }}
                      >
                        Book Now <ChevronRight size={14} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleChat(property._id)}
                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-all"
                        style={{
                          background: "#1c1c1c",
                          color: "#c9a84c",
                          border: "1px solid #2e2e2e",
                        }}
                      >
                        <MessageCircle size={18} />
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RenterAllProperties;
