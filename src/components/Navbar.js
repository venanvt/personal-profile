import React, { useState } from "react";
import { FaBars, FaTimes, FaPaperPlane } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-4 shadow-sm bg-white fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
        <div className="text-xl font-bold text-gray-800 font-poppins">MyProfil</div>

        <nav
          className={`${
            isOpen ? "flex" : "hidden"
          } flex-col md:flex md:flex-row absolute md:static top-16 left-0 w-full md:w-auto bg-white md:bg-transparent items-center gap-6 md:gap-10 text-base font-semibold font-poppins text-gray-700 shadow-md md:shadow-none py-4 md:py-0 transition-all duration-300`}
        >
          <a href="#about" className="hover:text-[#7755FF] transition">
            About
          </a>
          <a href="#skills" className="hover:text-[#7755FF] transition">
            Skills
          </a>
          <a href="#portfolio" className="hover:text-[#7755FF] transition">
            Portfolio
          </a>
          <a href="#contact" className="hover:text-[#7755FF] transition">
            Contact
          </a>

          <button className="flex md:hidden items-center gap-2 text-white px-5 py-2 rounded-lg shadow bg-gradient-to-r from-[#7755FF] to-[#FF54B0] hover:opacity-90 transition font-poppins font-semibold mt-2">
            <FaPaperPlane size={16} className="-rotate-50" />
            Hire Me
          </button>
        </nav>

        <button className="hidden md:flex items-center gap-2 text-white px-5 py-2 rounded-lg shadow bg-gradient-to-r from-[#7755FF] to-[#FF54B0] hover:opacity-90 transition font-poppins font-semibold">
          <FaPaperPlane size={16} className="-rotate-50" />
          Hire Me
        </button>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="text-2xl text-gray-800"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}