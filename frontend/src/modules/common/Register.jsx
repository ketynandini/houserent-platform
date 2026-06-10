import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Home,
  Briefcase,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";
import Toast from "./Toast";

const Register = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    userType: "renter",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("/user/register", formData);
      setToast({
        message: "Registration successful! Please login.",
        type: "success",
      });
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Registration failed!",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#0a0a0a" }}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Left Side — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/*logo*/}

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

          <h1 className="text-4xl font-black text-white mb-2">
            Create Account
          </h1>
          <p className="text-gray-400 mb-10">
            Join HouseHunt and find your perfect home
          </p>

          {/* Role Selector */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              {
                value: "renter",
                label: "Renter",
                icon: <Home size={20} />,
                desc: "Looking for a home",
              },
              {
                value: "owner",
                label: "Owner",
                icon: <Briefcase size={20} />,
                desc: "List my property",
              },
            ].map((role) => (
              <motion.button
                key={role.value}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  setFormData({ ...formData, userType: role.value })
                }
                className="p-4 rounded-xl text-left transition-all"
                style={{
                  background:
                    formData.userType === role.value
                      ? "linear-gradient(135deg, #c9a84c20, #e8c97a20)"
                      : "#1c1c1c",
                  border:
                    formData.userType === role.value
                      ? "2px solid #c9a84c"
                      : "2px solid #2e2e2e",
                }}
              >
                <div
                  className="mb-2"
                  style={{
                    color:
                      formData.userType === role.value ? "#c9a84c" : "#888",
                  }}
                >
                  {role.icon}
                </div>
                <p className="font-bold text-white text-sm">{role.label}</p>
                <p className="text-xs mt-0.5" style={{ color: "#888" }}>
                  {role.desc}
                </p>
              </motion.button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-white text-sm font-medium outline-none transition-all"
                  style={{ background: "#1c1c1c", border: "1px solid #2e2e2e" }}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-white text-sm font-medium outline-none transition-all"
                  style={{ background: "#1c1c1c", border: "1px solid #2e2e2e" }}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full pl-12 pr-12 py-4 rounded-xl text-white text-sm font-medium outline-none transition-all"
                  style={{ background: "#1c1c1c", border: "1px solid #2e2e2e" }}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl font-black text-base flex items-center justify-center gap-2 transition-all"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                color: "#0a0a0a",
              }}
            >
              {loading ? (
                "Creating Account..."
              ) : (
                <>
                  Create Account <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-8">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="font-bold transition-colors hover:opacity-80"
              style={{ color: "#c9a84c" }}
            >
              Sign In
            </button>
          </p>
        </motion.div>
      </div>

      {/* Right Side — Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"
          alt="luxury home"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,10,10,0.6), rgba(201,168,76,0.15))",
          }}
        />
        <div className="absolute bottom-12 left-12 right-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-black text-white mb-4">
              Your Dream Home
              <br />
              Awaits You
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Whether you're looking to rent or list a property, HouseHunt makes
              it simple and secure.
            </p>
            <div className="flex gap-4">
              {[
                ["✅", "Verified Listings"],
                ["🔒", "Secure Booking"],
                ["💬", "Direct Chat"],
              ].map(([icon, label]) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{
                    background: "rgba(201,168,76,0.15)",
                    border: "1px solid rgba(201,168,76,0.3)",
                  }}
                >
                  <span>{icon}</span>
                  <span className="text-xs font-semibold text-white">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Register;
