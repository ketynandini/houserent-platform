import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Check, ArrowLeft, Users, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";
import Toast from "../common/Toast";

const AllUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("All");
  const [toast, setToast] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("/admin/users");
      setUsers(res.data);
      setFiltered(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    let result = users;
    if (search)
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      );
    if (filterRole !== "All")
      result = result.filter((u) => u.userType === filterRole.toLowerCase());
    setFiltered(result);
  }, [search, filterRole, users]);

  const handleApprove = async (id) => {
    try {
      await axios.put(`/admin/approve/${id}`);
      setToast({ message: "Owner approved successfully!", type: "success" });
      fetchUsers();
    } catch (error) {
      setToast({ message: "Failed to approve owner!", type: "error" });
    }
  };

  const roleColors = {
    admin: {
      bg: "rgba(239,68,68,0.15)",
      color: "#ef4444",
      border: "rgba(239,68,68,0.3)",
    },
    owner: {
      bg: "rgba(201,168,76,0.15)",
      color: "#c9a84c",
      border: "rgba(201,168,76,0.3)",
    },
    renter: {
      bg: "rgba(132,250,176,0.15)",
      color: "#84fab0",
      border: "rgba(132,250,176,0.3)",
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
        </div>
        <h1 className="font-bold text-white flex items-center gap-2">
          <Shield size={18} style={{ color: "#c9a84c" }} /> User Management
        </h1>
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
            Admin
          </p>
          <h1 className="text-4xl font-black text-white mb-6">All Users</h1>

          {/* Search & Filter */}
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-64">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: "#c9a84c" }}
              />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-white text-sm outline-none"
                style={{ background: "#141414", border: "1px solid #2e2e2e" }}
                onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
              />
            </div>
            <div className="flex gap-2">
              {["All", "Admin", "Owner", "Renter"].map((role) => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role)}
                  className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
                  style={
                    filterRole === role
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
                  {role}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Users List */}
        <div className="space-y-3">
          {filtered.map((user, i) => (
            <motion.div
              key={user._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-5 rounded-2xl flex items-center justify-between gap-4"
              style={{ background: "#141414", border: "1px solid #2e2e2e" }}
            >
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                    color: "#0a0a0a",
                  }}
                >
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-white">{user.name}</p>
                  <p className="text-sm" style={{ color: "#888" }}>
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Role Badge */}
                <span
                  className="px-3 py-1 rounded-lg text-xs font-bold capitalize"
                  style={{
                    background: roleColors[user.userType]?.bg,
                    color: roleColors[user.userType]?.color,
                    border: `1px solid ${roleColors[user.userType]?.border}`,
                  }}
                >
                  {user.userType}
                </span>

                {/* Approval Status */}
                {user.userType === "owner" && (
                  <span
                    className="px-3 py-1 rounded-lg text-xs font-bold"
                    style={
                      user.isApproved
                        ? {
                            background: "rgba(132,250,176,0.15)",
                            color: "#84fab0",
                            border: "1px solid rgba(132,250,176,0.3)",
                          }
                        : {
                            background: "rgba(255,165,0,0.15)",
                            color: "#ffa500",
                            border: "1px solid rgba(255,165,0,0.3)",
                          }
                    }
                  >
                    {user.isApproved ? "✓ Approved" : "⏳ Pending"}
                  </span>
                )}

                {/* Approve Button */}
                {user.userType === "owner" && !user.isApproved && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleApprove(user._id)}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold"
                    style={{
                      background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                      color: "#0a0a0a",
                    }}
                  >
                    <Check size={14} /> Approve
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllUsers;
