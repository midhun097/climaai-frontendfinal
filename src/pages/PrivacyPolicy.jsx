// src/pages/PrivacyPolicy.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Privacy Policy Content */}
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Privacy Policy
          </h1>
          <p className="text-gray-200 text-lg mb-6 leading-relaxed">
            At <strong>ClimaVision</strong>, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website and AI-powered climate prediction services.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            We may collect information you provide directly, such as your name, email address, and uploaded photos. Additionally, we may collect non-personal data such as usage statistics to improve our services.
          </p>

          <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            Your information is used to deliver climate prediction results, communicate with you, and improve our platform. We do not sell your personal data to third parties.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is completely secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Cookies</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            ClimaVision may use cookies or similar technologies to enhance your user experience and collect analytics. You can choose to disable cookies in your browser settings.
          </p>

          <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            If you have any questions about this Privacy Policy, feel free to reach out via our <a href="/contact" className="text-teal-300 hover:underline">Contact</a> page.
          </p>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
