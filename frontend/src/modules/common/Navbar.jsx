import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LogOut,
  User,
  Home,
  PlusCircle,
  BookOpen,
  Search,
  Menu,
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getNavLinks = () => {
    if (user?.userType === "admin") {
      return [
        { label: "Users", path: "/admin/users", icon: <User size={16} /> },
        {
          label: "Properti",
          path: "/admin/properties",
          icon: <Home size={16} />,
        },
        {
          label: "Booking",
          path: "/admin/bookings",
          icon: <BookOpen size={16} />,
        },
      ];
    } else if (user?.userType === "owner") {
      return [
        {
          label: "Properti Saya",
          path: "/owner/properties",
          icon: <Home size={16} />,
        },
        {
          label: "Tambah",
          path: "/owner/add-property",
          icon: <PlusCircle size={16} />,
        },
        {
          label: "Booking",
          path: "/owner/bookings",
          icon: <BookOpen size={16} />,
        },
      ];
    } else {
      return [
        {
          label: "Cari Properti",
          path: "/renter/properties",
          icon: <Search size={16} />,
        },
        {
          label: "Booking Saya",
          path: "/renter/bookings",
          icon: <BookOpen size={16} />,
        },
      ];
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(15, 23, 42, 0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201, 168, 76, 0.15)",
      }}
    >
      <div className="container mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}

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
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {getNavLinks().map((link) => (
              <motion.button
                key={link.path}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(link.path)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background:
                    location.pathname === link.path
                      ? "linear-gradient(135deg, #c9a84c20, #e8c97a20)"
                      : "transparent",
                  color:
                    location.pathname === link.path ? "#c9a84c" : "#94a3b8",
                }}
              >
                {link.icon}
                {link.label}
              </motion.button>
            ))}
          </div>
          {/* User Info & Logout */}
          {user && (
            <div className="flex items-center gap-3">
              <div
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl"
                style={{ background: "#1e293b" }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                    color: "#0f172a",
                  }}
                >
                  👤
                </div>
                <span className="text-sm font-medium text-white">
                  {user.name}
                </span>
                <span
                  className="text-xs px-2 py-1 rounded-lg"
                  style={{ background: "#334155", color: "#c9a84c" }}
                >
                  {user.userType}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  color: "#ef4444",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                }}
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Logout</span>
              </motion.button>
            </div>
          )}
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl"
            style={{ background: "#1e293b" }}
          >
            <Menu size={20} style={{ color: "#c9a84c" }} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pt-4 border-t border-gray-700"
          >
            <div className="flex flex-col gap-2">
              {getNavLinks().map((link) => (
                <button
                  key={link.path}
                  onClick={() => {
                    navigate(link.path);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    background:
                      location.pathname === link.path
                        ? "#1e293b"
                        : "transparent",
                    color:
                      location.pathname === link.path ? "#c9a84c" : "#94a3b8",
                  }}
                >
                  {link.icon}
                  {link.label}
                </button>
              ))}
              <div className="flex items-center justify-between gap-3 pt-3 mt-2 border-t border-gray-700">
                <div className="flex items-center gap-2 px-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
                    style={{
                      background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                      color: "#0f172a",
                    }}
                  >
                    👤
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {user.name}
                    </p>
                    <p className="text-xs" style={{ color: "#c9a84c" }}>
                      {user.userType}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl text-sm font-semibold"
                  style={{
                    background: "rgba(239, 68, 68, 0.1)",
                    color: "#ef4444",
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
