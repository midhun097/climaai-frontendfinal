// src/pages/CloudyPage.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import cld from "../images/clooudy.png"
const CloudyPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-100">Cloudy Weather</h1>
        <p className="text-lg text-gray-200">A calm and overcast day!</p>
      </header>

      {/* Cloudy Image Section */}
      <section className="flex justify-center my-8">
        <img
          src={cld}
          alt="Cloudy Weather"
          className="rounded-2xl shadow-xl max-w-md w-full object-cover"
        />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CloudyPage;
