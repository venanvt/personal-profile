import React from "react";

export default function Footer() {
  return (
    <footer className="py-6 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto text-center text-sm text-gray-500 font-poppins">
        © {new Date().getFullYear()} Vena Novita. Crafted with{" "}
        <span className="text-red-500">❤️</span> in Surabaya.
      </div>
    </footer>
  );
}