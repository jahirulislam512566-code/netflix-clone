import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";

export const TitleCards = ({ title = "Movies", category = "popular" }) => {
  const scrollRef = useRef(null);
  const [movies, setMovies] = useState([]);

  const API_KEY = "49ecbf7961ab4f85f31fe6884dad46fe";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        let url = "";

        switch (category) {
          case "top_rated":
            url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;
            break;
          case "upcoming":
            url = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;
            break;
          case "now_playing":
            url = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`;
            break;
          case "trending":
            url = `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`;
            break;
          default:
            url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
        }

        const res = await fetch(url);
        const data = await res.json();
        setMovies(data?.results || []);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, [category]);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="px-3 sm:px-6 lg:px-8 relative">
      {/* TITLE */}
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-4">
        {title}
      </h2>

      {/* SCROLL BUTTONS (hide on mobile) */}
      <button
        onClick={scrollLeft}
        className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2
        bg-black/60 text-white p-2 md:p-3 rounded-full z-10"
      >
        ◀
      </button>

      <button
        onClick={scrollRight}
        className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2
        bg-black/60 text-white p-2 md:p-3 rounded-full z-10"
      >
        ▶
      </button>

      {/* MOVIE ROW */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-3 sm:space-x-4 pb-4 hide-scrollbar"
      >
        {movies.map((movie) => (
          <Link
            to={`/player/${movie.id}`}
            key={movie.id}
            className="
              min-w-[120px]
              sm:min-w-[160px]
              md:min-w-[180px]
              lg:min-w-[220px]
              hover:scale-105 transition duration-300"
          >
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : "/placeholder.png"
              }
              alt={movie.title}
              className="
                w-full
                h-36 sm:h-44 md:h-52 lg:h-60
                object-cover rounded-lg"
            />

            <p className="text-white text-xs sm:text-sm md:text-base mt-2 text-center truncate">
              {movie.title}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};
