import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Home,
  BookOpen,
  ChevronRight,
  Shield,
  LogOut,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";

const AdminHome = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [stats, setStats] = useState({
    users: [],
    properties: [],
    bookings: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, propsRes, bookRes] = await Promise.all([
          axios.get("/admin/users"),
          axios.get("/admin/properties"),
          axios.get("/admin/bookings"),
        ]);
        setStats({
          users: usersRes.data,
          properties: propsRes.data,
          bookings: bookRes.data,
        });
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
      icon: <Users size={22} />,
      label: "All Users",
      path: "/admin/users",
      desc: "Manage & approve owners",
    },
    {
      icon: <Home size={22} />,
      label: "All Properties",
      path: "/admin/properties",
      desc: "Monitor all listings",
    },
    {
      icon: <BookOpen size={22} />,
      label: "All Bookings",
      path: "/admin/bookings",
      desc: "Monitor transactions",
    },
  ];

  const pendingOwners = stats.users.filter(
    (u) => u.userType === "owner" && !u.isApproved
  );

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
                background: "linear-gradient(135deg, #ef4444, #dc2626)",
                color: "white",
              }}
            >
              <Shield size={16} />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-bold text-white leading-none">
                {user?.name}
              </p>
              <p
                className="text-xs leading-none mt-0.5"
                style={{ color: "#c9a84c" }}
              >
                Admin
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
                className="w-full flex items-center gap-2 px-4 py-3 text-sm font-semibold text-left hover:opacity-80"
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
            "linear-gradient(to bottom, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.8) 60%, #0a0a0a 100%), url(https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80)",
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
              Admin Panel 🛡️
            </p>
            <h1 className="text-6xl font-black leading-tight mb-4 max-w-2xl">
              WELCOME,
              <br />
              <span style={{ color: "#c9a84c" }}>
                {user?.name?.toUpperCase()}!
              </span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Monitor and manage the entire HouseHunt platform from here.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => navigate("/admin/users")}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:opacity-90 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                  color: "#0a0a0a",
                }}
              >
                <Users size={20} /> Manage Users
              </button>
              <button
                onClick={() => navigate("/admin/properties")}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:opacity-80"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "white",
                }}
              >
                View Properties
              </button>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 p-6 rounded-2xl flex flex-wrap gap-6 max-w-2xl"
            style={{
              background: "rgba(20,20,20,0.9)",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            <div>
              <p className="text-3xl font-black" style={{ color: "#c9a84c" }}>
                {stats.users.length}
              </p>
              <p className="text-xs text-gray-400">Total Users</p>
            </div>
            <div className="w-px" style={{ background: "#2e2e2e" }} />
            <div>
              <p className="text-3xl font-black" style={{ color: "#c9a84c" }}>
                {stats.properties.length}
              </p>
              <p className="text-xs text-gray-400">Total Properties</p>
            </div>
            <div className="w-px" style={{ background: "#2e2e2e" }} />
            <div>
              <p className="text-3xl font-black" style={{ color: "#c9a84c" }}>
                {stats.bookings.length}
              </p>
              <p className="text-xs text-gray-400">Total Bookings</p>
            </div>
            <div className="w-px" style={{ background: "#2e2e2e" }} />
            <div>
              <p
                className="text-3xl font-black"
                style={{
                  color: pendingOwners.length > 0 ? "#ef4444" : "#84fab0",
                }}
              >
                {pendingOwners.length}
              </p>
              <p className="text-xs text-gray-400">Pending Approvals</p>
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
          <h2 className="text-3xl font-black mb-8">Admin Controls</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      {/* Pending Owner Approvals */}
      {pendingOwners.length > 0 && (
        <div className="py-16 px-8" style={{ background: "#0a0a0a" }}>
          <div className="container mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <p
                  className="text-sm font-semibold tracking-widest uppercase mb-2"
                  style={{ color: "#ef4444" }}
                >
                  Action Required!
                </p>
                <h2 className="text-3xl font-black">PENDING APPROVALS</h2>
              </div>
              <button
                onClick={() => navigate("/admin/users")}
                className="flex items-center gap-2 text-sm font-semibold"
                style={{ color: "#c9a84c" }}
              >
                View All <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-3">
              {pendingOwners.slice(0, 3).map((owner, i) => (
                <motion.div
                  key={owner._id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-5 rounded-2xl"
                  style={{
                    background: "#141414",
                    border: "1px solid rgba(239,68,68,0.3)",
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg"
                      style={{
                        background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                        color: "#0a0a0a",
                      }}
                    >
                      {owner.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-white">{owner.name}</p>
                      <p className="text-xs" style={{ color: "#888" }}>
                        {owner.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate("/admin/users")}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold"
                    style={{
                      background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                      color: "#0a0a0a",
                    }}
                  >
                    <Check size={14} /> Approve
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recent Bookings */}
      {stats.bookings.length > 0 && (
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
                <h2 className="text-3xl font-black">LATEST BOOKINGS</h2>
              </div>
              <button
                onClick={() => navigate("/admin/bookings")}
                className="flex items-center gap-2 text-sm font-semibold"
                style={{ color: "#c9a84c" }}
              >
                View All <ChevronRight size={16} />
              </button>
            </div>
            <div className="space-y-3">
              {stats.bookings.slice(0, 3).map((booking, i) => (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between p-5 rounded-2xl"
                  style={{ background: "#0a0a0a", border: "1px solid #2e2e2e" }}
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

export default AdminHome;
