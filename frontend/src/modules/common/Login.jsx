import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";
import Toast from "./Toast";

const Login = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/user/login", formData);
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setToast({ message: "Login successful!", type: "success" });
      setTimeout(() => {
        if (user.userType === "admin") navigate("/admin");
        else if (user.userType === "owner") navigate("/owner");
        else navigate("/renter");
      }, 1500);
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Login failed!",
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

      {/* Left Side — Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
          alt="luxury home"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,10,10,0.7), rgba(201,168,76,0.2))",
          }}
        />
        <div className="absolute bottom-12 left-12 right-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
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
            <h2 className="text-4xl font-black text-white mb-4">
              Find Your
              <br />
              Perfect Home
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Join thousands of renters who discovered their dream property
              through our platform.
            </p>
            {/* Stats */}
            <div className="flex gap-6 mt-8">
              {[
                ["1,200+", "Properties"],
                ["5K+", "Happy Renters"],
                ["98%", "Satisfaction"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p
                    className="text-2xl font-black"
                    style={{ color: "#c9a84c" }}
                  >
                    {num}
                  </p>
                  <p className="text-gray-400 text-xs">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Logo Mobile */}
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
          <h1 className="text-4xl font-black text-white mb-2">Welcome Back</h1>
          <p className="text-gray-400 mb-10">
            Sign in to your account to continue
          </p>
          <form onSubmit={handleSubmit} className="space-y-5">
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
                  style={{
                    background: "#1c1c1c",
                    border: "1px solid #2e2e2e",
                  }}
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

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-sm font-semibold transition-colors hover:opacity-80"
                style={{ color: "#c9a84c" }}
              >
                Forgot Password?
              </button>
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
                "Signing in..."
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </form>
          <p className="text-center text-gray-400 text-sm mt-8">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              className="font-bold transition-colors hover:opacity-80"
              style={{ color: "#c9a84c" }}
            >
              Register Now
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
