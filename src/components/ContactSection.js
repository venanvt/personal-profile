import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaInstagram,
  FaGithub,
  FaDribbble,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  return (
    <section id="contact" className="py-20 bg-[#F0E7FF]">
      <div className="container mx-auto px-6 sm:px-10 md:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div className="flex-1 md:pl-12 lg:pl-20">
          <h3 className="text-2xl sm:text-2xl font-bold text-gray-900 mb-6 font-poppins">
            Contact Me
          </h3>
          <p className="text-gray-700 mb-10 max-w-md font-poppins">
            Interested working together? Let's talk about your project and make
            something amazing!
          </p>

          <div className="space-y-3 mb-10">
            <div className="flex items-center gap-2 text-[#7755FF] font-medium font-poppins">
              <FaEnvelope />
              <span>venanovita7@email.com</span>
            </div>
            <div className="flex items-center gap-2 text-[#7755FF] font-medium font-poppins">
              <FaPhone />
              <span>+62 895-3372-28395</span>
            </div>
          </div>

          <div className="flex gap-4">
            <a href="#" aria-label="Instagram">
              <FaInstagram className="text-[#E4405F] hover:scale-110 transition-transform cursor-pointer w-6 h-6" />
            </a>
            <a href="#" aria-label="GitHub">
              <FaGithub className="text-[#333333] hover:scale-110 transition-transform cursor-pointer w-6 h-6" />
            </a>
            <a href="#" aria-label="Dribbble">
              <FaDribbble className="text-[#EA4C89] hover:scale-110 transition-transform cursor-pointer w-6 h-6" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedin className="text-[#0077B5] hover:scale-110 transition-transform cursor-pointer w-6 h-6" />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 sm:p-10 w-full md:w-1/2 max-w-xl md:-ml-16 lg:-ml-20 transition-all duration-300">
          <div className="mb-6">
            <label className="block text-base font-bold text-gray-900 mb-2 font-poppins">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-[#E0EAFE] rounded-lg px-4 py-3 text-gray-400 placeholder-gray-300 focus:outline-none focus:border-[#7755FF] focus:ring-2 focus:ring-[#7755FF]/20 font-poppins transition-all"
            />
          </div>

          <div className="mb-6">
            <label className="block text-base font-bold text-gray-900 mb-2 font-poppins">
              Email
            </label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full border border-[#E0EAFE] rounded-lg px-4 py-3 text-gray-400 placeholder-gray-300 focus:outline-none focus:border-[#7755FF] focus:ring-2 focus:ring-[#7755FF]/20 font-poppins transition-all"
            />
          </div>

          <div className="mb-8">
            <label className="block text-base font-bold text-gray-900 mb-2 font-poppins">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Type your message..."
              className="w-full border border-[#E0EAFE] rounded-lg px-4 py-3 text-gray-400 placeholder-gray-300 focus:outline-none focus:border-[#7755FF] focus:ring-2 focus:ring-[#7755FF]/20 font-poppins resize-none transition-all"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl text-white font-semibold text-base bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all font-poppins"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}