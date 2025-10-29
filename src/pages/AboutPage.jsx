import React from "react";
import Navbar from "../components/navbar"; // adjust the path as needed
import Footer from "../components/Footer"; // adjust the path as needed

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* About Content */}
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            About ClimaVision 🌍
          </h2>
          <p className="text-gray-200 text-lg text-center mb-8 leading-relaxed">
            ClimaVision is an AI-powered platform that transforms a simple photo
            of the sky into a real-time climate prediction. By analyzing cloud
            formations, colors, and environmental factors, our system delivers
            accurate insights about the weather around you.
          </p>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition duration-300 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">🌟 Our Mission</h3>
              <p className="text-gray-200 leading-relaxed">
                To democratize climate prediction by making it accessible to
                everyone, anywhere, with just a photo. We aim to empower people
                with AI-driven insights for safer, smarter decisions.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition duration-300 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">🚀 Our Vision</h3>
              <p className="text-gray-200 leading-relaxed">
                To build a future where climate awareness is instant, reliable,
                and available at everyone’s fingertips—helping communities adapt
                better to environmental changes.
              </p>
            </div>
          </div>

          {/* Tech Section */}
          <div className="mt-12 p-6 rounded-xl bg-white/10 hover:bg-white/20 transition duration-300 shadow-lg">
            <h3 className="text-2xl font-semibold mb-4 text-center">🧠 Powered by AI</h3>
            <p className="text-gray-200 leading-relaxed text-center">
              Our platform uses advanced computer vision and deep learning
              models to analyze cloud textures, sky gradients, and environmental
              cues. Combined with weather datasets, ClimaVision delivers
              real-time, accurate climate predictions.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutPage;
