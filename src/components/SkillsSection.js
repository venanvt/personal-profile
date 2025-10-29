import React from "react";
import { FaPaintBrush, FaCode, FaPenNib, FaBolt } from "react-icons/fa";

export default function SkillsSection() {
  const skills = [
    { 
      name: "UI/UX Design", 
      desc: "Figma, Adobe XD, Sketch", 
      bg: "bg-[#F3E8FF]", 
      icon: <FaPaintBrush className="text-[#A855F7]" size={40} />
    },
    { 
      name: "Frontend Dev", 
      desc: "React, Vue, Tailwind", 
      bg: "bg-[#DBEAFE]", 
      icon: <FaCode className="text-[#3B82F6]" size={40} />
    },
    { 
      name: "Branding", 
      desc: "Logo, Identity, Print", 
      bg: "bg-[#FEF3C7]", 
      icon: <FaPenNib className="text-[#EAB308]" size={40} />
    },
    { 
      name: "Motion Graphic", 
      desc: "After Effects, Lottie", 
      bg: "bg-[#DBEAFE]", 
      icon: <FaBolt className="text-[#3B82F6]" size={40} />
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-8 md:px-12">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-20 font-poppins">My Skills</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {skills.map((skill, i) => (
            <div key={i} className={`${skill.bg} rounded-3xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
              <div className="flex justify-center mb-4">{skill.icon}</div>
              <h3 className="text-base font-bold text-gray-900 mb-2 font-poppins">{skill.name}</h3>
              <p className="text-gray-600 text-xs leading-relaxed font-poppins">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}