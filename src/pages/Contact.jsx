import React, { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
const apiurl = process.env.REACT_APP_BACKEND_URL;


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${apiurl}/api/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert(data.message || "❌ Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("⚠️ Unable to connect to backend. Please check if Django is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 text-white flex flex-col">
      <Navbar />

      <main className="flex-grow flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center mb-6">Get in Touch 🌐</h2>
          <p className="text-center text-gray-200 mb-8">
            Have questions, feedback, or ideas? We’d love to hear from you.  
            Fill out the form below and we’ll get back to you soon.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm mb-2">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 focus:ring-2 focus:ring-teal-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 focus:ring-2 focus:ring-teal-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Message</label>
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 focus:ring-2 focus:ring-teal-400 outline-none resize-none"
                required
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className={`px-8 py-3 rounded-xl bg-gradient-to-r from-teal-400 to-purple-500 hover:scale-105 hover:shadow-lg transition transform duration-300 font-semibold ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
