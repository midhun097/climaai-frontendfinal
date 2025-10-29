// src/pages/NeedHelp.jsx
import React from "react";
import { Link } from "react-router-dom"; // import Link
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

const NeedHelp = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Need Help Content */}
      <main className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Need Help? 🤝
          </h1>
          <p className="text-gray-200 text-lg mb-8 leading-relaxed text-center">
            We're here to assist you with any questions or issues related to ClimaVision. Please find below the ways you can reach out for help.
          </p>

          {/* Contact Options */}
          <div className="grid md:grid-cols-3 gap-8 mt-10 text-center">
            <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition duration-300 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">📧 Email Support</h3>
              <p className="text-gray-200 leading-relaxed">
                Reach out to our support team via email at{" "}
                <a
                  href="mailto:support@climavision.com"
                  className="text-teal-300 hover:underline"
                >
                  support@climavision.com
                </a>
                .
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition duration-300 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">💬 Live Chat</h3>
              <p className="text-gray-200 leading-relaxed">
                Use the live chat on our website for real-time assistance during support hours.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/10 hover:bg-white/20 transition duration-300 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">📞 Phone Support</h3>
              <p className="text-gray-200 leading-relaxed">
                Call us at <span className="text-teal-300">+1 (555) 123-4567</span> for urgent inquiries.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-200">
              You can also reach us via our{" "}
              <Link to="/contact" className="text-teal-300 hover:underline">
                Contact
              </Link>{" "}
              page for more detailed inquiries.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default NeedHelp;
