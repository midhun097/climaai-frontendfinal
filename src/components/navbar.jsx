import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Check token in localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    // ✅ Listen for login/logout events
    const handleStorageChange = () => {
      const newToken = localStorage.getItem("token");
      setIsLoggedIn(!!newToken);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    setIsLoggedIn(false);
    alert("👋 Logged out successfully!");
    navigate("/login");
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <header className="w-full px-6 py-4 flex justify-between items-center bg-gradient-to-r from-blue-900 via-purple-900 to-teal-900 shadow-lg">
      <h1 className="text-2xl font-bold tracking-wide text-white">ClimaVision</h1>

      <nav className="space-x-6 hidden md:flex items-center">
        <Link to="/" className="text-gray-200 hover:text-teal-300 transition">Home</Link>
        <Link to="/about" className="text-gray-200 hover:text-teal-300 transition">About</Link>
        <Link to="/live" className="text-gray-200 hover:text-teal-300 transition">Live</Link>
        <Link to="/images" className="text-gray-200 hover:text-teal-300 transition">Image</Link>
        <Link to="/contact" className="text-gray-200 hover:text-teal-300 transition">Contact</Link>
        <Link to="/map" className="text-gray-200 hover:text-teal-300 transition">Climate Map</Link>

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="text-red-400 hover:text-white transition"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="text-gray-200 hover:text-teal-300 transition">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
