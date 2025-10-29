// src/pages/TermsOfUse.jsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

const TermsOfUse = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Terms of Use Content */}
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Terms of Use
          </h1>
          <p className="text-gray-200 text-lg mb-6 leading-relaxed">
            Welcome to <strong>ClimaVision</strong>. By accessing or using our website and AI-powered climate prediction services, you agree to comply with and be bound by these Terms of Use.
          </p>

          <h2 className="text-2xl font-semibold mb-4">1. Use of Services</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            ClimaVision grants you a limited, non-exclusive, non-transferable right to use our services for personal and non-commercial purposes. You may not use the platform for unlawful purposes or in ways that could harm the service.
          </p>

          <h2 className="text-2xl font-semibold mb-4">2. User Content</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            By uploading photos or providing any content, you retain ownership of your content but grant ClimaVision a license to use, display, and process it for delivering climate predictions and improving our services.
          </p>

          <h2 className="text-2xl font-semibold mb-4">3. Intellectual Property</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            All content, logos, and software on ClimaVision are the property of ClimaVision or its licensors. You may not copy, modify, or distribute any part of the platform without prior written permission.
          </p>

          <h2 className="text-2xl font-semibold mb-4">4. Disclaimers</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            ClimaVision provides AI-based climate predictions as informational purposes only. We do not guarantee accuracy and are not responsible for decisions made based on the results.
          </p>

          <h2 className="text-2xl font-semibold mb-4">5. Limitation of Liability</h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            To the maximum extent permitted by law, ClimaVision shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of our services.
          </p>

          <h2 className="text-2xl font-semibold mb-4">6. Contact Us</h2>
          <p className="text-gray-200 leading-relaxed">
            If you have questions regarding these Terms of Use, please contact us via our <a href="/contact" className="text-teal-300 hover:underline">Contact</a> page.
          </p>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TermsOfUse;
