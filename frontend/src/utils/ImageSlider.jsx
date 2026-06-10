import { useState } from "react";
import { ChevronLeft, ChevronRight, Home, Play } from "lucide-react";

const BASE_URL = "http://localhost:8000";

const isVideo = (url) => {
  return url?.match(/\.(mp4|mov|avi|mkv|webm)$/i);
};

const ImageSlider = ({ images = [], videos = [], height = "h-52" }) => {
  const allMedia = [...images, ...(videos || [])];
  const [current, setCurrent] = useState(0);

  if (allMedia.length === 0) {
    return (
      <div
        className={`${height} flex items-center justify-center`}
        style={{ background: "linear-gradient(135deg, #1c1c1c, #2e2e2e)" }}
      >
        <div className="text-center">
          <Home
            size={40}
            style={{ color: "#2e2e2e" }}
            className="mx-auto mb-2"
          />
          <p className="text-xs" style={{ color: "#555" }}>
            No Media
          </p>
        </div>
      </div>
    );
  }

  const prev = (e) => {
    e.stopPropagation();
    setCurrent((i) => (i === 0 ? allMedia.length - 1 : i - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    setCurrent((i) => (i === allMedia.length - 1 ? 0 : i + 1));
  };

  const currentMedia = allMedia[current];
  const currentIsVideo = isVideo(currentMedia);

  return (
    <div className={`relative ${height} overflow-hidden bg-black`}>
      {currentIsVideo ? (
        <video
          src={`${BASE_URL}${currentMedia}`}
          className="w-full h-full object-cover"
          controls
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <img
          src={`${BASE_URL}${currentMedia}`}
          alt="property media"
          className="w-full h-full object-cover transition-all duration-500"
        />
      )}

      {/* Overlay gradient - only for images */}
      {!currentIsVideo && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)",
          }}
        />
      )}

      {/* Media type badge */}
      <div
        className="absolute top-2 left-2 px-2 py-1 rounded-lg text-xs font-bold z-10"
        style={{
          background: "rgba(0,0,0,0.7)",
          color: currentIsVideo ? "#84fab0" : "#c9a84c",
        }}
      >
        {currentIsVideo ? "🎥 Video" : "📷 Photo"}
      </div>

      {/* Navigation */}
      {allMedia.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center z-10"
            style={{ background: "rgba(0,0,0,0.6)" }}
          >
            <ChevronLeft size={16} color="white" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center z-10"
            style={{ background: "rgba(0,0,0,0.6)" }}
          >
            <ChevronRight size={16} color="white" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {allMedia.map((media, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                className="rounded-full transition-all"
                style={{
                  width: i === current ? "16px" : "6px",
                  height: "6px",
                  background:
                    i === current ? "#c9a84c" : "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </div>

          {/* Counter */}
          <div
            className="absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-bold z-10"
            style={{ background: "rgba(0,0,0,0.6)", color: "white" }}
          >
            {current + 1}/{allMedia.length}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageSlider;
