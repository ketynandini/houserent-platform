import axios from "../../utils/axios";
import Toast from "../common/Toast";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Home,
  Wifi,
  Bath,
  Square,
  Calendar,
  User,
  Mail,
} from "lucide-react";

const AllPropertiesCards = ({ properties }) => {
  const [toast, setToast] = useState(null);

  const handleBook = async (propertyId) => {
    try {
      await axios.post(`/user/book/${propertyId}`, {
        startDate: new Date(),
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      });
      setToast({
        message: "Booking berhasil! Menunggu konfirmasi owner.",
        type: "success",
      });
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Booking gagal!",
        type: "error",
      });
    }
  };

  // Ambil 100 fasilitas pertama untuk ditampilkan
  const getFirstAmenities = (amenities) => {
    if (!amenities || amenities.length === 0) return [];
    return amenities.slice(0, 100);
  };

  return (
    <div className="container mx-auto px-8 py-8">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {properties.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🏠</div>
          <p className="text-gray-400 text-lg">Tidak ada properti tersedia.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, index) => (
            <motion.div
              key={property._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
              style={{
                background: "#1e293b",
                border: "1px solid #334155",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            >
              {/* Image Section - Placeholder karena properti mungkin tidak punya gambar */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                <div className="absolute inset-0 flex items-center justify-center text-6xl">
                  🏠
                </div>
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-bold"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                    color: "#0f172a",
                  }}
                >
                  {property.propertyType || "Property"}
                </div>
                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-bold ${
                    property.status === "available"
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                  }`}
                >
                  {property.status === "available"
                    ? "Tersedia"
                    : "Sudah Dibooking"}
                </span>
              </div>

              <div className="p-5">
                {/* Title */}
                <h3 className="font-bold text-xl mb-2 text-white line-clamp-1">
                  {property.title}
                </h3>

                {/* Location */}
                <p
                  className="flex items-center gap-1 text-sm mb-3"
                  style={{ color: "#94a3b8" }}
                >
                  <MapPin size={14} /> {property.location}
                </p>

                {/* Property Details Grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "#94a3b8" }}
                  >
                    <Home size={12} /> {property.propertyType}
                  </div>
                  <div
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "#94a3b8" }}
                  >
                    <Square size={12} />{" "}
                    {property.furnishingStatus || "Not specified"}
                  </div>
                </div>

                {/* Amenities */}
                {property.amenities && property.amenities.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {getFirstAmenities(property.amenities).map((amenity, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 rounded-lg text-xs"
                        style={{ background: "#334155", color: "#94a3b8" }}
                      >
                        {amenity}
                      </span>
                    ))}
                    {property.amenities.length > 3 && (
                      <span
                        className="px-2 py-1 rounded-lg text-xs"
                        style={{ background: "#334155", color: "#94a3b8" }}
                      >
                        +{property.amenities.length - 3}
                      </span>
                    )}
                  </div>
                )}

                {/* Price */}
                <div className="mb-4 pb-3 border-b border-gray-700">
                  <p className="text-xs text-gray-400">Per Month</p>
                  <p
                    className="font-black text-2xl"
                    style={{ color: "#c9a84c" }}
                  >
                    Rp {property.rentAmount?.toLocaleString("id-ID")}
                  </p>
                </div>

                {/* Owner Info */}
                <div className="mb-4 space-y-1">
                  <p
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "#94a3b8" }}
                  >
                    <User size={12} /> {property.owner?.name || "Unknown Owner"}
                  </p>
                  <p
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "#94a3b8" }}
                  >
                    <Mail size={12} /> {property.owner?.email || "No email"}
                  </p>
                </div>

                {/* Book Button */}
                {property.status === "available" && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleBook(property._id)}
                    className="w-full py-3 rounded-xl font-bold transition-all hover:opacity-90"
                    style={{
                      background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                      color: "#0f172a",
                    }}
                  >
                    Book Sekarang
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllPropertiesCards;
