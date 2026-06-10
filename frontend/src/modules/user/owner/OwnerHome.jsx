import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Plus,
  BookOpen,
  MessageCircle,
  ChevronRight,
  MapPin,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../../utils/axios";

const OwnerHome = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propRes, bookRes] = await Promise.all([
          axios.get("/owner/properties"),
          axios.get("/owner/bookings"),
        ]);
        setProperties(propRes.data.slice(0, 3));
        setBookings(bookRes.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menuItems = [
    {
      icon: <Home size={22} />,
      label: "My Properties",
      path: "/owner/properties",
      desc: "Manage your listings",
    },
    {
      icon: <Plus size={22} />,
      label: "Add Property",
      path: "/owner/add-property",
      desc: "List a new property",
    },
    {
      icon: <BookOpen size={22} />,
      label: "Booking Requests",
      path: "/owner/bookings",
      desc: "Confirm tenant bookings",
    },
    {
      icon: <MessageCircle size={22} />,
      label: "Tenant Messages",
      path: "/owner/chat",
      desc: "Chat with tenants",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(10,10,10,0.9)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/owner")}
        >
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

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ color: "#888" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#c9a84c";
                e.currentTarget.style.background = "rgba(201,168,76,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#888";
                e.currentTarget.style.background = "transparent";
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* User Dropdown */}
        <div className="relative group">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer"
            style={{
              background: "#1c1c1c",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                color: "#0a0a0a",
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-bold text-white leading-none">
                {user?.name}
              </p>
              <p
                className="text-xs leading-none mt-0.5"
                style={{ color: "#c9a84c" }}
              >
                Owner
              </p>
            </div>
          </div>
          <div
            className="absolute right-0 top-full mt-2 w-48 rounded-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all"
            style={{
              background: "#141414",
              border: "1px solid #2e2e2e",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
          >
            <div className="p-3 border-b" style={{ borderColor: "#2e2e2e" }}>
              <p className="text-xs font-bold text-white">{user?.name}</p>
              <p className="text-xs" style={{ color: "#888" }}>
                {user?.email}
              </p>
            </div>
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm font-semibold text-left transition-all hover:opacity-80"
                style={{ color: "#c9a84c" }}
              >
                {item.icon} {item.label}
              </button>
            ))}
            <div className="border-t" style={{ borderColor: "#2e2e2e" }}>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm font-semibold text-left"
                style={{ color: "#ef4444" }}
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div
        className="relative min-h-screen flex items-center"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.75) 60%, #0a0a0a 100%), url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-8 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-sm font-semibold mb-4 tracking-widest uppercase"
              style={{ color: "#c9a84c" }}
            >
              Owner Dashboard 👋
            </p>
            <h1 className="text-6xl font-black leading-tight mb-4 max-w-2xl">
              WELCOME,
              <br />
              <span style={{ color: "#c9a84c" }}>
                {user?.name?.toUpperCase()}!
              </span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Manage your properties, track bookings, and communicate with
              tenants.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => navigate("/owner/add-property")}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:opacity-90 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                  color: "#0a0a0a",
                }}
              >
                <Plus size={20} /> Add Property
              </button>
              <button
                onClick={() => navigate("/owner/bookings")}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:opacity-80"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                }}
              >
                View Bookings
              </button>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 p-6 rounded-2xl flex flex-wrap gap-6 max-w-lg"
            style={{
              background: "rgba(20,20,20,0.9)",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            <div>
              <p className="text-3xl font-black" style={{ color: "#c9a84c" }}>
                {properties.length}
              </p>
              <p className="text-xs text-gray-400">My Properties</p>
            </div>
            <div className="w-px" style={{ background: "#2e2e2e" }} />
            <div>
              <p className="text-3xl font-black" style={{ color: "#c9a84c" }}>
                {bookings.filter((b) => b.status === "pending").length}
              </p>
              <p className="text-xs text-gray-400">Pending Bookings</p>
            </div>
            <div className="w-px" style={{ background: "#2e2e2e" }} />
            <div>
              <p className="text-3xl font-black" style={{ color: "#c9a84c" }}>
                {bookings.filter((b) => b.status === "confirmed").length}
              </p>
              <p className="text-xs text-gray-400">Confirmed</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quick Menu */}
      <div className="py-16 px-8" style={{ background: "#141414" }}>
        <div className="container mx-auto">
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-2"
            style={{ color: "#c9a84c" }}
          >
            Quick Access
          </p>
          <h2 className="text-3xl font-black mb-8">Manage Your Business</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {menuItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => navigate(item.path)}
                className="p-6 rounded-2xl cursor-pointer"
                style={{ background: "#0a0a0a", border: "1px solid #2e2e2e" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "#c9a84c")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "#2e2e2e")
                }
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                    color: "#0a0a0a",
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="font-black text-white text-lg mb-1">
                  {item.label}
                </h3>
                <p className="text-sm mb-4" style={{ color: "#888" }}>
                  {item.desc}
                </p>
                <div
                  className="flex items-center gap-1 text-sm font-semibold"
                  style={{ color: "#c9a84c" }}
                >
                  Open <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* My Properties Preview */}
      <div className="py-16 px-8" style={{ background: "#0a0a0a" }}>
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <p
                className="text-sm font-semibold tracking-widest uppercase mb-2"
                style={{ color: "#c9a84c" }}
              >
                My Listings
              </p>
              <h2 className="text-3xl font-black">MY PROPERTIES</h2>
            </div>
            <button
              onClick={() => navigate("/owner/properties")}
              className="flex items-center gap-2 text-sm font-semibold"
              style={{ color: "#c9a84c" }}
            >
              View All <ChevronRight size={16} />
            </button>
          </div>

          {properties.length === 0 ? (
            <div
              className="text-center py-16 rounded-2xl"
              style={{ background: "#141414", border: "1px solid #2e2e2e" }}
            >
              <Home
                size={48}
                className="mx-auto mb-4"
                style={{ color: "#2e2e2e" }}
              />
              <h3 className="font-bold text-white text-xl mb-2">
                No Properties Yet
              </h3>
              <p className="text-gray-500 mb-6">
                Start listing your first property
              </p>
              <button
                onClick={() => navigate("/owner/add-property")}
                className="px-6 py-3 rounded-xl font-bold text-sm"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                  color: "#0a0a0a",
                }}
              >
                Add Property
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {properties.map((property, i) => (
                <motion.div
                  key={property._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="rounded-2xl overflow-hidden cursor-pointer"
                  style={{ background: "#141414", border: "1px solid #2e2e2e" }}
                  onClick={() => navigate("/owner/properties")}
                >
                  <div className="relative h-48 overflow-hidden">
                    {property.images?.[0] ? (
                      <img
                        src={`http://localhost:8000${property.images[0]}`}
                        alt={property.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center text-6xl opacity-20"
                        style={{
                          background:
                            "linear-gradient(135deg, #1c1c1c, #2e2e2e)",
                        }}
                      >
                        🏠
                      </div>
                    )}
                    <div
                      className="absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-bold"
                      style={{
                        background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                        color: "#0a0a0a",
                      }}
                    >
                      {property.propertyType || "Property"}
                    </div>
                    <div
                      className="absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-bold"
                      style={{
                        background:
                          property.status === "available"
                            ? "rgba(132,250,176,0.2)"
                            : "rgba(239,68,68,0.2)",
                        color:
                          property.status === "available"
                            ? "#84fab0"
                            : "#ef4444",
                        border: `1px solid ${
                          property.status === "available"
                            ? "#84fab0"
                            : "#ef4444"
                        }`,
                      }}
                    >
                      {property.status === "available"
                        ? "● Available"
                        : "● Booked"}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-1 truncate">
                      {property.title}
                    </h3>
                    <p
                      className="flex items-center gap-1 text-sm mb-3"
                      style={{ color: "#888" }}
                    >
                      <MapPin size={14} style={{ color: "#c9a84c" }} />{" "}
                      {property.location}
                    </p>
                    <p
                      className="font-black text-lg"
                      style={{ color: "#c9a84c" }}
                    >
                      Rp {property.rentAmount?.toLocaleString("id-ID")}
                      <span className="text-xs font-normal text-gray-500">
                        /month
                      </span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Bookings */}
      {bookings.length > 0 && (
        <div className="py-16 px-8" style={{ background: "#141414" }}>
          <div className="container mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <p
                  className="text-sm font-semibold tracking-widest uppercase mb-2"
                  style={{ color: "#c9a84c" }}
                >
                  Recent
                </p>
                <h2 className="text-3xl font-black">BOOKING REQUESTS</h2>
              </div>
              <button
                onClick={() => navigate("/owner/bookings")}
                className="flex items-center gap-2 text-sm font-semibold"
                style={{ color: "#c9a84c" }}
              >
                View All <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-3">
              {bookings.slice(0, 3).map((booking, i) => (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-5 rounded-2xl cursor-pointer"
                  style={{ background: "#0a0a0a", border: "1px solid #2e2e2e" }}
                  onClick={() => navigate("/owner/bookings")}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-black"
                      style={{
                        background: "linear-gradient(135deg, #667eea, #764ba2)",
                        color: "white",
                      }}
                    >
                      {booking.tenant?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-white">
                        {booking.tenant?.name}
                      </p>
                      <p className="text-xs" style={{ color: "#888" }}>
                        {booking.property?.title}
                      </p>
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
                    <ChevronRight size={16} style={{ color: "#c9a84c" }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div
        className="py-6 text-center text-sm"
        style={{
          background: "#0a0a0a",
          color: "#444",
          borderTop: "1px solid #1c1c1c",
        }}
      >
        © 2026 HouseHunt. All rights reserved. 
      </div>
    </div>
  );
};

export default OwnerHome;
