import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Search, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";
import ImageSlider from "../../utils/ImageSlider";

const AdminAllProperty = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get("/admin/properties");
        setProperties(res.data);
        setFiltered(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetch();
  }, []);

  useEffect(() => {
    setFiltered(
      properties.filter(
        (p) =>
          p.title?.toLowerCase().includes(search.toLowerCase()) ||
          p.location?.toLowerCase().includes(search.toLowerCase()) ||
          p.owner?.name?.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, properties]);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a" }}>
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
            {/* logo*/}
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
        <h1 className="font-bold text-white">All Properties</h1>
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
            Monitor
          </p>
          <h1 className="text-4xl font-black text-white mb-6">
            All Properties
          </h1>
          <div className="relative">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: "#c9a84c" }}
            />
            <input
              type="text"
              placeholder="Search by title, location or owner..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl text-white text-sm outline-none"
              style={{ background: "#141414", border: "1px solid #2e2e2e" }}
              onFocus={(e) => (e.target.style.borderColor = "#c9a84c")}
              onBlur={(e) => (e.target.style.borderColor = "#2e2e2e")}
            />
          </div>
        </motion.div>

        <p className="text-sm mb-6" style={{ color: "#888" }}>
          Showing <span style={{ color: "#c9a84c" }}>{filtered.length}</span>{" "}
          properties
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((property, i) => (
            <motion.div
              key={property._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl overflow-hidden"
              style={{ background: "#141414", border: "1px solid #2e2e2e" }}
            >
              {/* Image & Video Slider */}
              <ImageSlider
                images={property.images}
                videos={property.videos}
                height="h-48"
              />

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-black text-white text-lg mb-1">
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
                    className="px-3 py-1 rounded-lg text-xs font-bold flex-shrink-0 ml-2"
                    style={
                      property.status === "available"
                        ? {
                            background: "rgba(132,250,176,0.15)",
                            color: "#84fab0",
                            border: "1px solid rgba(132,250,176,0.3)",
                          }
                        : {
                            background: "rgba(239,68,68,0.15)",
                            color: "#ef4444",
                            border: "1px solid rgba(239,68,68,0.3)",
                          }
                    }
                  >
                    {property.status === "available"
                      ? "● Available"
                      : "● Booked"}
                  </span>
                </div>

                <div className="flex gap-6 mb-4">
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
                      Owner
                    </p>
                    <p className="font-semibold text-white text-sm">
                      {property.owner?.name}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAllProperty;
