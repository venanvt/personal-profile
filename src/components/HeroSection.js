import React from "react";
import {
  FaInstagram,
  FaLinkedinIn,
  FaDribbble,
  FaGithub,
} from "react-icons/fa";
import profile from "../assets/images/vena.jpg";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-[#f0f3ff] to-[#fbe9ff] w-full pt-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 flex flex-col md:flex-row items-center justify-between gap-14">
        <div className="flex-1 text-center md:text-left">
          <p className="text-[#7755FF] font-medium mb-2 font-poppins">Hello, I'm</p>
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-bold text-gray-900 leading-tight font-poppins">
            Creative Designer &<br /> Frontend Developer
          </h1>

          <p className="mt-4 text-gray-600 max-w-md mx-auto md:mx-0 font-poppins">
            Passionate in creating beautiful and functional digital experiences.
            I love blending creativity with technology to make impactful
            solutions for users and brands.
          </p>

          <div className="mt-8 flex justify-center md:justify-start gap-4">
            <button className="relative overflow-hidden text-white px-6 py-2.5 rounded-lg shadow-lg bg-gradient-to-r from-[#7755FF] to-[#FF54B0] font-poppins font-semibold group">
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              <span className="relative z-10">See My Work</span>
            </button>
            <button className="border-2 border-[#7755FF] text-[#7755FF] px-6 py-2.5 rounded-lg font-semibold hover:bg-[#7755FF] hover:text-white transition font-poppins">
              Contact Me
            </button>
          </div>

          <div className="mt-8 flex justify-center md:justify-start gap-6 text-2xl">
            <a href="#" className="text-[#E1306C] hover:scale-110 transition-transform" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" className="text-[#333333] hover:scale-110 transition-transform" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="#" className="text-[#EA4C89] hover:scale-110 transition-transform" aria-label="Dribbble">
              <FaDribbble />
            </a>
            <a href="#" className="text-[#0077B5] hover:scale-110 transition-transform" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="relative w-64 h-64 rounded-full border-4 border-white bg-white shadow-lg overflow-visible">
            <div 
              className="absolute w-48 h-48 rounded-full border border-gray-300 opacity-20 -top-6 -left-6 bg-gradient-to-br from-[#FF5480] via-[#7755FF] to-[#FFE978]"
            ></div>

            <img
              src={profile}
              alt="Profile"
              className="relative w-full h-full object-cover rounded-full z-10"
            />
          </div>

          <div className="absolute -bottom-4 right-0 bg-white rounded-xl px-4 py-2 shadow-lg flex items-center gap-2 z-20 border border-gray-200">
            <span className="text-yellow-400 text-xl">🏆</span>
            <span className="text-[#7755FF] font-semibold text-sm whitespace-nowrap font-poppins">5+ Years Exp</span>
          </div>
        </div>
      </div>
    </section>
  );
}