import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Trash2, Edit3, Plus, Home, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../../utils/axios";
import Toast from "../../common/Toast";
import ImageSlider from "../../../utils/ImageSlider";

const OwnerAllProperties = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    try {
      const res = await axios.get("/owner/properties");
      setProperties(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property?"))
      return;
    try {
      await axios.delete(`/owner/property/${id}`);
      setToast({ message: "Property deleted successfully!", type: "success" });
      fetchProperties();
    } catch (error) {
      setToast({ message: "Failed to delete property!", type: "error" });
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(`/owner/property/${id}`, { status });
      setToast({ message: "Property status updated!", type: "success" });
      fetchProperties();
    } catch (error) {
      setToast({ message: "Failed to update status!", type: "error" });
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
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/owner")}
            className="p-2 rounded-xl"
            style={{ background: "#1c1c1c", color: "#c9a84c" }}
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2.5 group">
            {/* logo rumah*/}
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
        <button
          onClick={() => navigate("/owner/add-property")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
          style={{
            background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
            color: "#0a0a0a",
          }}
        >
          <Plus size={16} /> Add Property
        </button>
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
            My Listings
          </p>
          <h1 className="text-4xl font-black text-white">My Properties</h1>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-64 rounded-2xl animate-pulse"
                style={{ background: "#141414" }}
              />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20">
            <Home
              size={60}
              className="mx-auto mb-4"
              style={{ color: "#2e2e2e" }}
            />
            <h3 className="font-bold text-white text-xl mb-2">
              No Properties Yet
            </h3>
            <p className="text-gray-500 mb-6">
              Start by adding your first property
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {properties.map((property, i) => (
              <motion.div
                key={property._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden"
                style={{ background: "#141414", border: "1px solid #2e2e2e" }}
              >
                {/* Image Slider */}
                <ImageSlider
                  images={property.images}
                  videos={property.videos}
                  height="h-48"
                />

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 min-w-0 mr-4">
                      <h3 className="font-black text-white text-lg truncate mb-1">
                        {property.title}
                      </h3>
                      <p
                        className="flex items-center gap-1 text-sm"
                        style={{ color: "#888" }}
                      >
                        <MapPin size={14} style={{ color: "#c9a84c" }} />{" "}
                        {property.location}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-lg text-xs font-bold flex-shrink-0"
                      style={{
                        background:
                          property.status === "available"
                            ? "rgba(132,250,176,0.15)"
                            : "rgba(239,68,68,0.15)",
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
                    </span>
                  </div>

                  <div className="flex gap-4 mb-4">
                    <div>
                      <p className="text-xs" style={{ color: "#888" }}>
                        Monthly Rent
                      </p>
                      <p className="font-black" style={{ color: "#c9a84c" }}>
                        Rp {property.rentAmount?.toLocaleString("id-ID")}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "#888" }}>
                        Type
                      </p>
                      <p className="font-semibold text-white text-sm capitalize">
                        {property.propertyType}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "#888" }}>
                        Furnishing
                      </p>
                      <p className="font-semibold text-white text-sm capitalize">
                        {property.furnishingStatus}
                      </p>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1 mb-5">
                    {property.amenities?.map((a) => (
                      <span
                        key={a}
                        className="px-2 py-0.5 rounded-lg text-xs"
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

                  {/* Actions */}
                  <div className="flex gap-3">
                    <select
                      value={property.status}
                      onChange={(e) =>
                        handleStatusChange(property._id, e.target.value)
                      }
                      className="flex-1 py-2 px-3 rounded-xl text-sm font-semibold outline-none"
                      style={{
                        background: "#1c1c1c",
                        color: "#c9a84c",
                        border: "1px solid #2e2e2e",
                      }}
                    >
                      <option value="available">● Available</option>
                      <option value="booked">● Booked</option>
                    </select>

                    {/* Tambah tombol Edit */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        navigate(`/owner/edit-property/${property._id}`)
                      }
                      className="px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1"
                      style={{
                        background: "rgba(201,168,76,0.15)",
                        color: "#c9a84c",
                        border: "1px solid rgba(201,168,76,0.3)",
                      }}
                    >
                      <Edit3 size={14} /> Edit
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(property._id)}
                      className="px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1"
                      style={{
                        background: "rgba(239,68,68,0.15)",
                        color: "#ef4444",
                        border: "1px solid rgba(239,68,68,0.3)",
                      }}
                    >
                      <Trash2 size={14} /> Delete
                    </motion.button>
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

export default OwnerAllProperties;
