// src/pages/ReportPage.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

const ReportPage = () => {
  // Example report data (you can replace with dynamic data later)
  const reports = [
    { id: 1, type: "Sunny", icon: "☀️", description: "Clear skies, bright and sunny." },
    { id: 2, type: "Rainy", icon: "🌧️", description: "Expect showers and wet conditions." },
    { id: 3, type: "Cloudy", icon: "⛅", description: "Overcast with mild sunlight." },
    { id: 4, type: "Foggy", icon: "🌫️", description: "Low visibility, misty weather." },
    { id: 5, type: "Snowy", icon: "❄️", description: "Snowfall expected, cold conditions." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-blue-700 via-purple-700 to-teal-700 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <header className="pt-32 p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Climate Report</h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Summary of predicted weather conditions based on your snapshots and analysis.
        </p>
      </header>

      {/* Reports Grid */}
      <section className="py-16 px-6 md:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white/20 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center text-center hover:bg-white/30 transition"
          >
            <div className="text-6xl mb-4">{report.icon}</div>
            <h3 className="text-2xl font-bold mb-2">{report.type}</h3>
            <p className="text-gray-200">{report.description}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ReportPage;
