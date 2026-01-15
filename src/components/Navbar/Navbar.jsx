import React, { useEffect, useState } from "react";
import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";
import { logout } from "../../firebase";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // 🔥 Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 w-full z-50 flex items-center
      justify-start lg:justify-between
      px-4 sm:px-6 lg:px-8 py-3 transition-all duration-300
      ${scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"}`}
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        <img src={logo} alt="Netflix" className="w-28 sm:w-32 cursor-pointer" />

        {/* MENU — ONLY LG */}
        <ul className="hidden lg:flex items-center text-white font-semibold space-x-6">
          <li className="cursor-pointer hover:text-gray-300">Home</li>
          <li className="cursor-pointer hover:text-gray-300">TV Shows</li>
          <li className="cursor-pointer hover:text-gray-300">Movies</li>
          <li className="cursor-pointer hover:text-gray-300">New & Popular</li>
          <li className="cursor-pointer hover:text-gray-300">My List</li>
          <li className="cursor-pointer hover:text-gray-300">
            Browse by Languages
          </li>
        </ul>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4 ml-auto text-white">
        <img
          src={search_icon}
          alt="Search"
          className="w-5 h-5 cursor-pointer"
        />

        <p className="hidden md:block text-sm">Children</p>

        <img src={bell_icon} alt="Bell" className="w-5 h-5 cursor-pointer" />

        {/* PROFILE + DROPDOWN */}
        <div className="relative flex items-center gap-2">
          <img
            src={profile_img}
            alt="Profile"
            className="w-8 h-8 rounded cursor-pointer"
            onClick={() => setOpen(!open)}
          />

          <img
            src={caret_icon}
            alt="Caret"
            className="w-4 h-4 cursor-pointer"
            onClick={() => setOpen(!open)}
          />

          {/* DROPDOWN */}
          {open && (
            <div
              onClick={() => {
                logout();
                setOpen(false);
              }}
              className="absolute top-full right-0 mt-2
              bg-black text-white text-sm px-4 py-2 rounded
              whitespace-nowrap cursor-pointer hover:bg-gray-800"
            >
              Sign out of Netflix
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
