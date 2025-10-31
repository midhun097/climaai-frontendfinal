// src/pages/HomePage.jsx
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
const apiurl = process.env.REACT_APP_BACKEND_URL;
const HomePage = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [stream, setStream] = useState(null);
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  // Start camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
      setCameraActive(true);
    } catch (err) {
      console.error(err);
      alert("Camera access denied or not available.");
    }
  };

  // Close camera
  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      if (videoRef.current) videoRef.current.srcObject = null;
      setStream(null);
      setCameraActive(false);
    }
  };

  // Capture snapshot (Step 1: convert to File)
  const takeSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, 320, 240);

    canvasRef.current.toBlob((blob) => {
      if (!blob) return;

      const imageFile = new File([blob], "snapshot.png", { type: "image/png" });
      const imageUrl = URL.createObjectURL(blob);

      setImages((prev) => [
        ...prev,
        { id: Date.now(), url: imageUrl, file: imageFile, prediction: null },
      ]);
    }, "image/png");
  };

  // Predict weather (Step 2: send snapshot to Django)
  const handlePredict = async (id) => {
    const snapshot = images.find((img) => img.id === id);
    if (!snapshot || !snapshot.file) return;

    const formData = new FormData();
    formData.append("image", snapshot.file);

    try {
      const res = await fetch(`${apiurl}/api/recognize/`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setImages((prev) =>
        prev.map((img) => (img.id === id ? { ...img, prediction: data } : img))
      );
    } catch (err) {
      console.error("Error sending snapshot to backend:", err);
      alert("Error connecting to backend.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-purple-900 to-teal-900 text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center flex-grow px-6 py-16">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Capture a Photo. Predict the Climate.
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-8">
          Harness the power of AI to analyze sky, clouds, and environment for real-time climate prediction.
        </p>

        {/* Live Camera Section */}
        <div className="flex flex-col items-center space-y-4">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            width="320"
            height="240"
            className={`rounded-2xl border-2 border-white shadow-lg ${!cameraActive ? "hidden" : ""}`}
          />
          <canvas ref={canvasRef} width="320" height="240" className="hidden"></canvas>

          <div className="flex space-x-4 mt-4">
            {!cameraActive ? (
              <button
                onClick={startCamera}
                className="bg-green-500 px-6 py-2 rounded-xl hover:scale-105 transition"
              >
                Start Camera
              </button>
            ) : (
              <button
                onClick={closeCamera}
                className="bg-red-500 px-6 py-2 rounded-xl hover:scale-105 transition"
              >
                Close Camera
              </button>
            )}
            <button
              onClick={takeSnapshot}
              disabled={!cameraActive}
              className={`px-6 py-2 rounded-xl hover:scale-105 transition ${
                cameraActive ? "bg-purple-600" : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Capture Snapshot
            </button>
          </div>
        </div>
      </section>

      {/* Snapshots Grid */}
      {images.length > 0 && (
        <section className="py-16 px-6 md:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="bg-white/20 backdrop-blur-md rounded-xl p-4 flex flex-col items-center"
            >
              <img
                src={img.url}
                alt="Snapshot"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />
              <button
                onClick={() => handlePredict(img.id)}
                className="bg-purple-600 text-white px-6 py-2 rounded-xl hover:scale-105 transition"
              >
                Predict Weather
              </button>
              {img.prediction && (
                <div className="mt-4 p-3 bg-white/20 rounded-lg text-center">
                  <span className="text-3xl">{img.prediction.icon}</span>
                  <p className="text-lg font-semibold">{img.prediction.label}</p>
                  {img.prediction.confidence && (
                    <p className="text-sm text-gray-300">
                      Confidence: {img.prediction.confidence}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Sample Predictions */}
      <section className="py-16 bg-white/5 backdrop-blur-sm">
        <h2 className="text-3xl font-bold text-center mb-10">Sample Predictions</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 px-8 md:px-20 text-center">
          <div onClick={() => navigate("/sunny")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            ☀️<p className="mt-2">Sunny</p>
          </div>
          <div onClick={() => navigate("/rainy")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            🌧️<p className="mt-2">Rainy</p>
          </div>
          <div onClick={() => navigate("/cloudy")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            ⛅<p className="mt-2">Cloudy</p>
          </div>
          <div onClick={() => navigate("/foggy")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            🌫️<p className="mt-2">Foggy</p>
          </div>
          <div onClick={() => navigate("/snowy")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            ❄️<p className="mt-2">Snowy</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-8 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div onClick={() => navigate("/images")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            <div className="text-4xl mb-4">📤</div>
            <h3 className="text-xl font-semibold mb-2">Upload</h3>
            <p className="text-gray-300">Take a photo of the sky or environment using your camera.</p>
          </div>
          <div onClick={() => navigate("/about")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">Analyze</h3>
            <p className="text-gray-300">Our AI model scans the clouds, colors, and patterns in real time.</p>
          </div>
          <div onClick={() => navigate("/report")} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition cursor-pointer">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Get Report</h3>
            <p className="text-gray-300">Instantly receive a climate prediction report with visuals.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
