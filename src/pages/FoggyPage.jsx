// src/pages/FoggyPage.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import fog from "../images/foggy.png"

const FoggyPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-gray-300 via-gray-400 to-gray-500 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-100">Foggy Weather</h1>
        <p className="text-lg text-gray-200">A misty day with low visibility!</p>
      </header>

      {/* Foggy Image Section */}
      <section className="flex justify-center my-8">
        <img
          src={fog}
          alt="Foggy Weather"
          className="rounded-2xl shadow-xl max-w-md w-full object-cover"
        />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default FoggyPage;
