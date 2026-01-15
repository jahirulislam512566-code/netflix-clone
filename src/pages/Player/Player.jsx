import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import back_arrow_icon from "../../assets/back_arrow_icon.png";

const Player = () => {
  const { id } = useParams(); // movie id
  const navigate = useNavigate();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrailer = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
          {
            headers: {
              accept: "application/json",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0OWVjYmY3OTYxYWI0Zjg1ZjMxZmU2ODg0ZGFkNDZmZSIsIm5iZiI6MTc2NzM3NDI1OS4zODcsInN1YiI6IjY5NTdmZGIzNjVmODVjNGRiMDNiZDdmMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.cW5NzNjL78eW9M-Gcfd7U8mN1dBRovwv3S8hCcAPfFY",
            },
          }
        );

        const data = await res.json();

        if (Array.isArray(data.results) && data.results.length > 0) {
          const trailer =
            data.results.find(
              (v) => v.type === "Trailer" && v.site === "YouTube"
            ) || data.results.find((v) => v.site === "YouTube");

          setVideo(trailer || null);
        } else {
          setVideo(null);
        }
      } catch (error) {
        console.error("Failed to load trailer:", error);
        setVideo(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTrailer();
  }, [id]);

  return (
    <div className="relative w-full h-screen bg-black">
      {/* BACK BUTTON */}
      <img
        src={back_arrow_icon}
        alt="Back"
        onClick={() => navigate(-1)}
        className="absolute top-5 left-5 w-8 cursor-pointer z-20"
      />

      {/* LOADING */}
      {loading && (
        <p className="text-white text-center mt-20">Loading trailer...</p>
      )}

      {/* TRAILER */}
      {!loading && video && (
        <iframe
          src={`https://www.youtube.com/embed/${video.key}?autoplay=1&mute=1`}
          title="Trailer"
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      )}

      {/* NO TRAILER */}
      {!loading && !video && (
        <p className="text-white text-center mt-20">Trailer not available</p>
      )}

      {/* INFO */}
      {video && (
        <div className="absolute bottom-8 left-8 text-white">
          <p className="font-bold">{video.name}</p>
          <p className="text-sm">{video.type}</p>
        </div>
      )}
    </div>
  );
};

export default Player;
