// src/pages/SnowyPage.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import img from '../images/snowy.png'

const SnowyPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-900">Snowy Weather</h1>
        <p className="text-lg text-blue-800">A chilly snowy day!</p>
      </header>

      {/* Snowy Image Section */}
      <section className="flex justify-center my-8">
        <img
          src={img}
          alt="Snowy Weather"
          className="rounded-2xl shadow-xl max-w-md w-full object-cover"
        />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SnowyPage;
