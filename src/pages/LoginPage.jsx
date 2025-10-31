import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const apiurl = process.env.REACT_APP_BACKEND_URL;

const LoginPage = () => {
  const [identifier, setIdentifier] = useState(""); // username or email
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        username: identifier, // Django expects "username"
        password: password,
      };

      const res = await fetch(`${apiurl}/api/accounts/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.access && data.refresh) {
        // ✅ Save tokens
        localStorage.setItem("token", data.access);
        localStorage.setItem("refresh", data.refresh);

        // ✅ Notify Navbar of login status
        window.dispatchEvent(new Event("storage"));

        alert("✅ Login successful!");
        navigate("/");
      } else {
        alert(data.detail || "❌ Invalid username or password.");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("⚠️ Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8">
        {/* Logo / Title */}
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          ClimaVision 🌍
        </h1>
        <p className="text-gray-300 text-center mb-8">
          Welcome back! Please log in to continue.
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-200 mb-2">
              Username or Email
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter your username or email"
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:ring-2 focus:ring-teal-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-200 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:ring-2 focus:ring-teal-400 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl bg-gradient-to-r from-teal-400 to-purple-500 hover:scale-105 hover:shadow-lg transition transform duration-300 font-semibold ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-center text-gray-300 mt-8">
          Don’t have an account?{" "}
          <a href="/signup" className="text-teal-300 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
