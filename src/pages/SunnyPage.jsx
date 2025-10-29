// src/pages/SunnyPage.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import sun from "../images/sunny.png"

const SunnyPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-yellow-400 via-orange-300 to-yellow-200 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-yellow-900">Sunny Weather</h1>
        <p className="text-lg text-yellow-800">Enjoy the bright and sunny day!</p>
      </header>

      {/* Sunny Image Section */}
      <section className="flex justify-center my-8">
        <img
          src={sun}
          alt="Sunny Weather"
          className="rounded-2xl shadow-xl max-w-md w-full object-cover"
        />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SunnyPage;
