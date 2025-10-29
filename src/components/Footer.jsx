// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full py-6 px-6 bg-gradient-to-r from-blue-900 via-purple-900 to-teal-900 text-center text-sm text-gray-300">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto space-y-4 md:space-y-0">
        {/* Brand */}
        <p>© {new Date().getFullYear()} ClimaVision. All rights reserved.</p>

        {/* Links */}
        <div className="flex flex-wrap justify-center space-x-6">
          <a href="/privacy" className="hover:text-teal-300 transition">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-teal-300 transition">
            Terms of Use
          </a>
          <a href="/need" className="hover:text-teal-300 transition">
            Need Help?
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
