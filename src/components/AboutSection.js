import React from "react";
import { FaPaperPlane } from "react-icons/fa";
import ProfileCard from "./ProfileCard";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 bg-[#F9FAFB] flex justify-center items-center"
    >
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center gap-10 md:gap-20 px-6 sm:px-8 md:px-12">
        <div className="md:w-1/2">
          <ProfileCard />
        </div>

        <div className="md:w-1/2 flex flex-col justify-center md:-ml-14 lg:-ml-20">
          <h2 className="text-3xl sm:text-3xl font-bold text-gray-900 mb-4 font-poppins">About Me</h2>

          <p className="text-gray-600 leading-relaxed mb-6 text-base sm:text-lg font-poppins">
            Hi! I'm Vena, a passionate designer and frontend developer based in
            Surabaya. With a background in visual design and a love for coding,
            I specialize in building websites and apps that are not only
            stunning but also user-friendly.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { name: "UI/UX Design", icon: "✓" },
              { name: "Web Development", icon: "✓" },
              { name: "Branding", icon: "✓" },
              { name: "Motion Graphics", icon: "✓" }
            ].map((skill, index) => (
              <span
                key={index}
                className="flex items-center gap-2 px-3 py-1 bg-[#EDE7FF] text-[#7755FF] rounded-lg text-sm font-bold font-poppins"
              >
                <span className="font-bold">{skill.icon}</span>
                {skill.name}
              </span>
            ))}
          </div>

          <button className="w-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white px-6 py-3.5 rounded-xl font-semibold shadow-lg hover:opacity-90 transition flex items-center justify-center gap-3 font-poppins">
            <FaPaperPlane size={16} className="-rotate-50" />
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  );
}