import React, { useEffect, useState, useRef } from "react";
import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";
import { logout } from "../../firebase";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Smooth scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = ["Home", "TV Shows", "Movies", "New & Popular", "My List", "Browse by Languages"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 flex items-center justify-between
      px-6 lg:px-14 py-6 transition-all duration-500 ease-in-out
      ${scrolled ? "bg-black/90 backdrop-blur-md shadow-2xl py-3" : "bg-linear-to-b from-black/80 via-black/40 to-transparent"}`}
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-10">
        <img 
          src={logo} 
          alt="Netflix" 
          className="w-24 sm:w-28 cursor-pointer transition-transform hover:scale-105 active:scale-95" 
        />

        <ul className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <li 
              key={link}
              className="text-[14px] text-[#e5e5e5] font-normal transition-colors duration-300 hover:text-gray-400 cursor-pointer"
            >
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-6 text-white">
        <div className="group relative cursor-pointer">
          <img src={search_icon} alt="Search" className="w-5 transition-transform group-hover:scale-110" />
        </div>

        <p className="hidden md:block text-[14px] font-light cursor-pointer hover:text-gray-300">Children</p>

        <div className="relative cursor-pointer group">
          <img src={bell_icon} alt="Notifications" className="w-5" />
          <span className="absolute -top-1 -right-1 bg-[#E50914] text-[10px] font-bold px-1.5 rounded-full">4</span>
        </div>

        {/* PROFILE + DROPDOWN */}
        <div className="relative flex items-center gap-2 group" ref={dropdownRef}>
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setOpen(!open)}
          >
            <img src={profile_img} alt="Profile" className="w-8 h-8 rounded-md" />
            <img
              src={caret_icon}
              alt="Caret"
              className={`w-3 transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
            />
          </div>

          {/* DROPDOWN MENU */}
          <div className={`absolute top-full right-0 mt-3 w-44 bg-black/95 border border-white/10 rounded-sm overflow-hidden transition-all duration-300 origin-top-right
            ${open ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}>
            
            <div className="p-3 border-b border-white/10 hover:bg-white/10 transition-colors">
                <p className="text-xs font-semibold">Manage Profiles</p>
            </div>
            <button
              onClick={() => { logout(); setOpen(false); }}
              className="w-full text-left p-3 text-xs font-bold hover:underline"
            >
              Sign out of Netflix
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;