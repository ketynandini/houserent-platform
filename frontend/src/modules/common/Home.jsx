import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Home,
  Shield,
  MessageCircle,
  ChevronRight,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Home size={24} />,
      title: "Home Design",
      desc: "Browse curated home listings",
    },
    {
      icon: <Search size={24} />,
      title: "Search",
      desc: "Filter by location & price",
    },
    {
      icon: <MapPin size={24} />,
      title: "Location Store",
      desc: "Find properties near you",
    },
    {
      icon: <Shield size={24} />,
      title: "Verified Listings",
      desc: "All properties verified",
    },
    {
      icon: <MessageCircle size={24} />,
      title: "Direct Chat",
      desc: "Message owners directly",
    },
    {
      icon: <Star size={24} />,
      title: "Top Rated",
      desc: "Highest rated properties",
    },
  ];

  const propertyTypes = [
    "All",
    "Apartment",
    "House",
    "Kost",
    "Villa",
    "Kontrakan",
  ];

  const stats = [
    { number: "1,200+", label: "Properties" },
    { number: "5,000+", label: "Happy Renters" },
    { number: "800+", label: "Verified Owners" },
    { number: "98%", label: "Satisfaction" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navbar */}

      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.15)",
        }}
      >
        {/*logo*/}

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
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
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
        {/*login button*/}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 text-sm font-semibold rounded-xl border transition-all hover:bg-white hover:text-black"
            style={{ borderColor: "rgba(201,168,76,0.5)", color: "#c9a84c" }}
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        className="relative min-h-screen flex items-center"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 60%, #0a0a0a 100%), url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80)",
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
              Premium Property Platform
            </p>
            <h1 className="text-6xl font-black leading-tight mb-6 max-w-2xl">
              FIND YOUR
              <br />
              <span style={{ color: "#c9a84c" }}>DREAM HOME</span>
              <br />
              TODAY
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Discover premium properties for rent. Modern, verified, and
              hassle-free.
            </p>
            <button
              onClick={() => navigate("/register")}
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:opacity-90 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                color: "#0a0a0a",
              }}
            >
              Search <ChevronRight size={20} />
            </button>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 p-6 rounded-2xl flex flex-wrap gap-4 items-end max-w-3xl"
            style={{ background: "rgba(255,255,255,0.95)", color: "#0a0a0a" }}
          >
            <div className="flex-1 min-w-[140px]">
              <p className="text-xs text-gray-500 font-semibold mb-1">
                City / Street
              </p>
              <p className="font-bold text-lg">Location</p>
              <select className="w-full bg-transparent text-sm text-gray-600 border-none outline-none mt-1">
                <option>Jakarta</option>
                <option>Bandung</option>
                <option>Surabaya</option>
                <option>Yogyakarta</option>
              </select>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden md:block" />
            <div className="flex-1 min-w-[140px]">
              <p className="text-xs text-gray-500 font-semibold mb-1">
                Typology of Rent
              </p>
              <select className="w-full bg-transparent font-bold text-lg border-none outline-none">
                <option>Home & Apart</option>
                <option>Kost</option>
                <option>Villa</option>
              </select>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden md:block" />
            <div className="flex-1 min-w-[120px]">
              <p className="text-xs text-gray-500 font-semibold mb-1">Price</p>
              <select className="w-full bg-transparent font-bold text-lg border-none outline-none">
                <option>Any Price</option>
                <option>Under 1M</option>
                <option>1M - 3M</option>
                <option>3M - 5M</option>
              </select>
            </div>
            <button
              onClick={() => navigate("/register")}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all hover:opacity-90"
              style={{ background: "#0a0a0a", color: "#c9a84c" }}
            >
              <Search size={18} /> Search
            </button>
          </motion.div>
        </div>
      </div>

      {/* Property Type Tabs */}
      <div className="py-12 px-8" style={{ background: "#141414" }}>
        <div className="container mx-auto">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {propertyTypes.map((type, i) => (
              <motion.button
                key={type}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all"
                style={
                  i === 0
                    ? {
                        background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                        color: "#0a0a0a",
                      }
                    : {
                        background: "#1c1c1c",
                        color: "#888",
                        border: "1px solid #2e2e2e",
                      }
                }
              >
                {type}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="py-16 px-8" style={{ background: "#0a0a0a" }}>
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <p
                className="text-sm font-semibold tracking-widest uppercase mb-2"
                style={{ color: "#c9a84c" }}
              >
                Featured
              </p>
              <h2 className="text-4xl font-black">PREMIUM LISTINGS</h2>
            </div>
            <button
              onClick={() => navigate("/register")}
              className="flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-80"
              style={{ color: "#c9a84c" }}
            >
              View All <ChevronRight size={16} />
            </button>
          </div>

          {/* Property Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Modern Apartment",
                location: "Jakarta Selatan",
                price: "3,500,000",
                type: "Apartment",
                img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
              },
              {
                title: "Cozy House",
                location: "Bandung",
                price: "2,000,000",
                type: "House",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
              },
              {
                title: "Strategic Kost",
                location: "Yogyakarta",
                price: "800,000",
                type: "Kost",
                img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
              },
            ].map((prop, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="rounded-2xl overflow-hidden cursor-pointer"
                style={{ background: "#141414", border: "1px solid #2e2e2e" }}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={prop.img}
                    alt={prop.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div
                    className="absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-bold"
                    style={{
                      background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                      color: "#0a0a0a",
                    }}
                  >
                    {prop.type}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1">{prop.title}</h3>
                  <p
                    className="flex items-center gap-1 text-sm mb-3"
                    style={{ color: "#888" }}
                  >
                    <MapPin size={14} /> {prop.location}
                  </p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-gray-500">Per Month</p>
                      <p
                        className="font-black text-lg"
                        style={{ color: "#c9a84c" }}
                      >
                        Rp {prop.price}
                      </p>
                    </div>
                    <button
                      onClick={() => navigate("/register")}
                      className="px-4 py-2 rounded-xl text-sm font-bold transition-all hover:opacity-90"
                      style={{
                        background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
                        color: "#0a0a0a",
                      }}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-16 px-8" style={{ background: "#141414" }}>
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p
                className="text-4xl font-black mb-2"
                style={{ color: "#c9a84c" }}
              >
                {stat.number}
              </p>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Categories & Features */}
      <div className="py-16 px-8" style={{ background: "#0a0a0a" }}>
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-2"
              style={{ color: "#c9a84c" }}
            >
              Explore
            </p>
            <h2 className="text-4xl font-black">CATEGORIES & INFORMATION</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-4 p-5 rounded-2xl cursor-pointer transition-all"
                style={{ background: "#141414", border: "1px solid #2e2e2e" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "#c9a84c")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "#2e2e2e")
                }
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c20, #e8c97a20)",
                    color: "#c9a84c",
                  }}
                >
                  {feature.icon}
                </div>
                <div>
                  <p className="font-bold text-sm">{feature.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#888" }}>
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        className="py-20 px-8 text-center"
        style={{
          background: "linear-gradient(135deg, #1c1c1c 0%, #141414 100%)",
          borderTop: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#c9a84c" }}
          >
            Get Started
          </p>
          <h2 className="text-5xl font-black mb-6">
            READY TO FIND
            <br />
            YOUR HOME?
          </h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Join thousands of renters who found their perfect home through
            HouseHunt.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="px-10 py-4 rounded-xl font-black text-lg transition-all hover:opacity-90 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #e8c97a)",
              color: "#0a0a0a",
            }}
          >
            Get Started — Free!
          </button>
        </motion.div>
      </div>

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

export default HomePage;
