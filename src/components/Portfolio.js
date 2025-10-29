import React from "react";
import dashboardImg from "../assets/images/dashboard.png";
import mobileImg from "../assets/images/mobile.png";
import motionImg from "../assets/images/motion.png";
import { FaDribbble } from "react-icons/fa";

export default function Portfolio() {
  const projects = [
    { 
      title: "Dashboard Web App", 
      subtitle: "UI/UX, Frontend", 
      tag: "UI Design", 
      tagColor: "#7755FF",
      image: dashboardImg
    },
    { 
      title: "Mobile App Landing", 
      subtitle: "Design, Branding", 
      tag: "Mobile App", 
      tagColor: "#FF54B0",
      image: mobileImg
    },
    { 
      title: "Motion Graphic", 
      subtitle: "Animation, Branding", 
      tag: "Motion", 
      tagColor: "#EAB308",
      image: motionImg
    }
  ];

  return (
    <section id="portfolio" className="pt-24 pb-8 bg-[#F9FAFB]">
      <div className="max-w-5xl mx-auto px-8 md:px-12">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-20 font-poppins">Portfolio</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
          {projects.map((project, i) => (
            <div key={i} className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <span 
                  className="absolute top-4 right-4 h-6 rounded-full px-3 flex items-center shadow font-poppins"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    fontWeight: 600,
                    fontSize: '12px',
                    lineHeight: '100%',
                    color: project.tagColor
                  }}
                >
                  {project.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-gray-900 mb-1 font-poppins">{project.title}</h3>
                <p className="text-gray-500 text-sm font-poppins">{project.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white px-8 py-3.5 rounded-full font-semibold text-sm shadow-lg hover:opacity-90 transition font-poppins">
            <FaDribbble size={18} />
            More on Dribbble
          </button>
        </div>
      </div>
    </section>
  );
}