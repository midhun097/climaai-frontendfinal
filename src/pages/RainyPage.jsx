// src/pages/RainyPage.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import rainy from "../images/rainy.png"

const RainyPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-blue-500 via-gray-600 to-blue-700 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-100">Rainy Weather</h1>
        <p className="text-lg text-blue-200">Stay cozy and enjoy the rainy day!</p>
      </header>

      {/* Rainy Image Section */}
      <section className="flex justify-center my-8">
        <img
          src={rainy}
          alt="Rainy Weather"
          className="rounded-2xl shadow-xl max-w-md w-full object-cover"
        />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default RainyPage;
