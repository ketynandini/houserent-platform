import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Home,
  MapPin,
  DollarSign,
  Save,
  Upload,
  X,
  Play,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../../../utils/axios";
import Toast from "../../common/Toast";

const BASE_URL = "http://localhost:8000";

const EditProperty = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [newFiles, setNewFiles] = useState([]);
  const [newPreviews, setNewPreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [existingVideos, setExistingVideos] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    rentAmount: "",
    propertyType: "",
    furnishingStatus: "",
    amenities: "",
  });

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axios.get("/owner/properties");
        const property = res.data.find((p) => p._id === id);
        if (!property) {
          navigate("/owner/properties");
          return;
        }
        setFormData({
          title: property.title || "",
          description: property.description || "",
          location: property.location || "",
          rentAmount: property.rentAmount || "",
          propertyType: property.propertyType || "",
          furnishingStatus: property.furnishingStatus || "",
          amenities: property.amenities?.join(", ") || "",
        });
        setExistingImages(property.images || []);
        setExistingVideos(property.videos || []);
      } catch (error) {
        console.log(error);
      } finally {
        setFetching(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setNewFiles((prev) => [...prev, ...files]);
    const previews = files.map((file) => ({
      url: URL.createObjectURL(file),
      type: file.type.startsWith("video/") ? "video" : "image",
      name: file.name,
    }));
    setNewPreviews((prev) => [...prev, ...previews]);
  };

  const removeNewFile = (index) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index));
    setNewPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingVideo = (index) => {
    setExistingVideos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      existingImages.forEach((img) => data.append("existingImages", img));
      existingVideos.forEach((vid) => data.append("existingVideos", vid));
      newFiles.forEach((file) => data.append("files", file));

      await axios.put(`/owner/property-media/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setToast({ message: "Property updated successfully!", type: "success" });
      setTimeout(() => navigate("/owner/properties"), 2000);
    } catch (error) {
      setToast({
        message: error.response?.data?.message || "Failed to update!",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "#1c1c1c",
    border: "1px solid #2e2e2e",
    color: "white",
    borderRadius: "12px",
    padding: "14px 16px",
    width: "100%",
    fontSize: "14px",
    outline: "none",
  };

  if (fetching) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#0a0a0a" }}
      >
        <div className="text-center">
          <div
            className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
            style={{ borderColor: "#c9a84c", borderTopColor: "transparent" }}
          />
          <p style={{ color: "#888" }}>Loading property...</p>
        </div>
      </div>
    );
  }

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
            onClick={() => navigate("/owner/properties")}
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
        <h1 className="font-bold text-white">Edit Property</h1>
      </nav>

      <div className="container mx-auto px-8 py-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-2"
            style={{ color: "#c9a84c" }}
          >
            Edit Listing
          </p>
          <h1 className="text-4xl font-black text-white mb-8">Edit Property</h1>

          <div
            className="p-8 rounded-2xl"
            style={{ background: "#141414", border: "1px solid #2e2e2e" }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Existing Images */}
              {existingImages.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-3">
                    Current Images ({existingImages.length})
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {existingImages.map((img, i) => (
                      <div
                        key={i}
                        className="relative rounded-xl overflow-hidden h-28"
                      >
                        <img
                          src={`${BASE_URL}${img}`}
                          alt={`img-${i}`}
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-all"
                          style={{ background: "rgba(0,0,0,0.5)" }}
                        >
                          <button
                            type="button"
                            onClick={() => removeExistingImage(i)}
                            className="w-8 h-8 rounded-full flex items-center justify-center"
                            style={{ background: "rgba(239,68,68,0.9)" }}
                          >
                            <X size={14} color="white" />
                          </button>
                        </div>
                        <div
                          className="absolute bottom-1 left-1 px-2 py-0.5 rounded text-xs font-bold"
                          style={{
                            background: "rgba(0,0,0,0.7)",
                            color: "#c9a84c",
                          }}
                        >
                          📷
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Existing Videos */}
              {existingVideos.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-3">
                    Current Videos ({existingVideos.length})
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {existingVideos.map((vid, i) => (
                      <div
                        key={i}
                        className="relative rounded-xl overflow-hidden h-32"
                        style={{ background: "#1c1c1c" }}
                      >
                        <video
                          src={`${BASE_URL}${vid}`}
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 flex items-center justify-center"
                          style={{ background: "rgba(0,0,0,0.4)" }}
                        >
                          <Play size={28} style={{ color: "#c9a84c" }} />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeExistingVideo(i)}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center"
                          style={{ background: "rgba(239,68,68,0.9)" }}
                        >
                          <X size={12} color="white" />
                        </button>
                        <div
                          className="absolute bottom-1 left-1 px-2 py-0.5 rounded text-xs font-bold"
                          style={{
                            background: "rgba(0,0,0,0.7)",
                            color: "#c9a84c",
                          }}
                        >
                          🎥 Video
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload New Files */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  <Upload
                    size={14}
                    className="inline mr-1"
                    style={{ color: "#c9a84c" }}
                  />
                  Add More Images & Videos
                </label>
                <label
                  className="flex flex-col items-center justify-center w-full h-32 rounded-xl cursor-pointer transition-all"
                  style={{
                    background: "#1c1c1c",
                    border: "2px dashed #2e2e2e",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "#c9a84c")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "#2e2e2e")
                  }
                >
                  <Upload
                    size={24}
                    style={{ color: "#c9a84c" }}
                    className="mb-2"
                  />
                  <p className="text-sm font-semibold text-white">
                    Click to add files
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#888" }}>
                    Images (JPG, PNG) & Videos (MP4, MOV) up to 50MB
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>

                {/* New File Previews */}
                {newPreviews.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {newPreviews.map((preview, i) => (
                      <div
                        key={i}
                        className="relative rounded-xl overflow-hidden h-28"
                      >
                        {preview.type === "video" ? (
                          <div
                            className="w-full h-full flex items-center justify-center"
                            style={{ background: "#1c1c1c" }}
                          >
                            <div className="text-center">
                              <Play
                                size={24}
                                style={{ color: "#c9a84c" }}
                                className="mx-auto mb-1"
                              />
                              <p
                                className="text-xs truncate px-2"
                                style={{ color: "#888" }}
                              >
                                {preview.name}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <img
                            src={preview.url}
                            alt={`new-${i}`}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => removeNewFile(i)}
                          className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ background: "rgba(239,68,68,0.9)" }}
                        >
                          <X size={12} color="white" />
                        </button>
                        <div
                          className="absolute bottom-1 left-1 px-2 py-0.5 rounded text-xs font-bold"
                          style={{
                            background: "rgba(201,168,76,0.9)",
                            color: "#0a0a0a",
                          }}
                        >
                          NEW
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  <Home
                    size={14}
                    className="inline mr-1"
                    style={{ color: "#c9a84c" }}
                  />
                  Property Title
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Strategic Kost Near Campus"
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  <MapPin
                    size={14}
                    className="inline mr-1"
                    style={{ color: "#c9a84c" }}
                  />
                  Location
                </label>
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Bandung, West Java"
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
              </div>

              {/* Rent Amount */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  <DollarSign
                    size={14}
                    className="inline mr-1"
                    style={{ color: "#c9a84c" }}
                  />
                  Rent Amount (Rp/Month)
                </label>
                <input
                  name="rentAmount"
                  type="number"
                  value={formData.rentAmount}
                  onChange={handleChange}
                  placeholder="e.g. 1500000"
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
              </div>

              {/* Type & Furnishing */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Property Type
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    style={inputStyle}
                  >
                    <option value="">Select type</option>
                    <option value="kost">Kost</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="kontrakan">Kontrakan</option>
                    <option value="villa">Villa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Furnishing Status
                  </label>
                  <select
                    name="furnishingStatus"
                    value={formData.furnishingStatus}
                    onChange={handleChange}
                    style={inputStyle}
                  >
                    <option value="">Select status</option>
                    <option value="furnished">Furnished</option>
                    <option value="unfurnished">Unfurnished</option>
                    <option value="semi-furnished">Semi Furnished</option>
                  </select>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Amenities
                  <span className="ml-2 text-xs" style={{ color: "#888" }}>
                    (separate with comma)
                  </span>
                </label>
                <input
                  name="amenities"
                  value={formData.amenities}
                  onChange={handleChange}
                  placeholder="e.g. wifi, ac, parking, pool"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your property..."
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
                  onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl font-black text-base flex items-center justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                  color: "#0a0a0a",
                }}
              >
                {loading ? (
                  "Saving Changes..."
                ) : (
                  <>
                    <Save size={18} /> Save Changes
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EditProperty;
