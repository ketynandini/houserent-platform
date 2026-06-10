import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, Send, Key, Sparkles } from "lucide-react";
import axios from "../../utils/axios";
import Toast from "./Toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post("/user/forgot-password", { email });
      setToast({
        message: "✨ Link reset password telah dikirim ke email! ✨",
        type: "success",
      });
      setEmail("");
    } catch (error) {
      setToast({ 
        message: error.response?.data?.message || "Email tidak ditemukan! 😢", 
        type: "error" 
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#0a0a0a" }}
    >
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Card - SAMA PERSIS dengan card di Home.jsx */}
        <div 
          className="rounded-2xl p-8"
          style={{ 
            background: "#141414",
            border: "1px solid #2e2e2e",
          }}
        >
          {/* Icon Header - SAMA dengan logo style di Home.jsx */}
          <motion.div 
            className="flex justify-center mb-6"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div 
              className="w-20 h-20 rounded-xl flex items-center justify-center relative"
              style={{ 
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
              }}
            >
              <Key size={36} className="text-[#0a0a0a]" />
              <motion.div 
                className="absolute -top-2 -right-2"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                <Sparkles size={16} className="text-[#c9a84c]" />
              </motion.div>
            </div>
          </motion.div>

          {/* Title - SAMA dengan style heading Home.jsx */}
          <div className="text-center mb-8">
            <h2 
              className="text-3xl font-black mb-2"
              style={{ color: "#c9a84c" }}
            >
              Forgot Password?
            </h2>
            <p className="text-gray-400 text-sm">
              Don't worry! Enter your email and we'll send you a reset link
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail 
                  size={18} 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2" 
                  style={{ color: "#c9a84c" }}
                />
                <input
                  type="email"
                  className="w-full pl-12 pr-4 py-3 rounded-xl outline-none transition-all duration-300"
                  style={{ 
                    background: "#1c1c1c",
                    border: "1px solid #2e2e2e",
                    color: "white",
                  }}
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  onFocus={(e) => {
                    e.target.style.borderColor = "#c9a84c";
                    e.target.style.boxShadow = "0 0 0 3px rgba(201, 168, 76, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#2e2e2e";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            {/* Submit Button - SAMA dengan tombol di Home.jsx */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl font-bold transition-all duration-300"
              style={{ 
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                color: "#0a0a0a",
                opacity: isLoading ? 0.7 : 1
              }}
            >
              <span className="flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <Send size={16} />
                  </>
                )}
              </span>
            </motion.button>
          </form>

          {/* Back to Login Link */}
          <div className="text-center mt-6">
            <motion.a
              href="/login"
              whileHover={{ x: -3 }}
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300"
              style={{ color: "#c9a84c" }}
            >
              <ArrowLeft size={14} />
              Back to Login
            </motion.a>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 text-center border-t" style={{ borderColor: "#2e2e2e" }}>
            <p className="text-xs" style={{ color: "#888" }}>
              We'll help you get back to your account 🔑
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;