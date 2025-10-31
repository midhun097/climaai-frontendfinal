import React, { useRef, useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
const apiurl = process.env.REACT_APP_BACKEND_URL;
function LivePage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [cameraActive, setCameraActive] = useState(false);
  const [stream, setStream] = useState(null);
  const [loadingIds, setLoadingIds] = useState([]);

  // ✅ Start Camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setCameraActive(true);
    } catch (err) {
      alert("Camera access denied or not available.");
    }
  };

  // ✅ Stop Camera
  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      if (videoRef.current) videoRef.current.srcObject = null;
      setStream(null);
      setCameraActive(false);
    }
  };

  // ✅ Take Snapshot
  const takeSnapshot = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx.drawImage(videoRef.current, 0, 0, 320, 240);
      canvasRef.current.toBlob((blob) => {
        if (!blob) return;
        const file = new File([blob], `snapshot_${Date.now()}.png`, { type: "image/png" });
        const newImage = {
          id: Date.now(),
          url: URL.createObjectURL(file),
          file,
          prediction: null,
        };
        setImages((prev) => [...prev, newImage]);
      }, "image/png");
    }
  };

  // ✅ Send image to backend for prediction
  const handlePredict = async (id) => {
    const selectedImage = images.find((img) => img.id === id);
    if (!selectedImage) return;

    setLoadingIds((prev) => [...prev, id]);

    const formData = new FormData();
    formData.append("image", selectedImage.file);

    try {
      const response = await fetch(`${apiurl}/api/recognize/predict_weather/`, {
        method: "POST",
        body: formData,
      });


      const data = await response.json();

      if (response.ok) {
        setImages((prev) =>
          prev.map((img) =>
            img.id === id ? { ...img, prediction: data } : img
          )
        );
      } else {
        alert(data.error || "Prediction failed.");
      }
    } catch (err) {
      alert("⚠️ Error connecting to backend.");
      console.error(err);
    } finally {
      setLoadingIds((prev) => prev.filter((imgId) => imgId !== id));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-sans">
      <Navbar />

      {/* Header */}
      <header className="pt-32 text-center mb-6">
        <h1 className="text-4xl font-bold mb-2">Live Climate Prediction 🌦️</h1>
        <p className="text-lg">Open your camera, capture a snapshot, and predict the weather instantly.</p>
      </header>

      {/* Camera Controls */}
      <section className="flex flex-col items-center mb-8">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          width="320"
          height="240"
          className="rounded-lg border-2 border-white shadow-lg"
        ></video>
        <canvas ref={canvasRef} width="320" height="240" className="hidden"></canvas>

        <div className="flex space-x-4 mt-4">
          {!cameraActive ? (
            <button
              onClick={startCamera}
              className="bg-green-500 px-6 py-2 rounded-xl hover:bg-green-600 transition"
            >
              Start Camera
            </button>
          ) : (
            <button
              onClick={closeCamera}
              className="bg-red-500 px-6 py-2 rounded-xl hover:bg-red-600 transition"
            >
              Stop Camera
            </button>
          )}
          <button
            onClick={takeSnapshot}
            disabled={!cameraActive}
            className={`px-6 py-2 rounded-xl transition ${cameraActive ? "bg-purple-600 hover:bg-purple-700" : "bg-gray-400 cursor-not-allowed"
              }`}
          >
            Capture Snapshot
          </button>
        </div>
      </section>

      {/* Prediction Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 pb-12 flex-1">
        {images.map((img) => (
          <div
            key={img.id}
            className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl p-4 flex flex-col items-center"
          >
            <img
              src={img.url}
              alt="Snapshot"
              className="rounded-lg mb-4 w-full h-48 object-cover"
            />
            <button
              onClick={() => handlePredict(img.id)}
              disabled={loadingIds.includes(img.id)}
              className={`bg-purple-600 text-white px-6 py-2 rounded-xl hover:scale-105 transition ${loadingIds.includes(img.id) ? "opacity-50 cursor-not-allowed" : ""
                }`}
            >
              {loadingIds.includes(img.id) ? "Predicting..." : "Predict Weather"}
            </button>

            {img.prediction && (
              <div className="mt-4 p-3 bg-white bg-opacity-20 rounded-lg text-center">
                <span className="text-3xl">{img.prediction.icon || "☁️"}</span>
                <p className="text-lg font-semibold">{img.prediction.prediction}</p>
                <p className="text-sm text-gray-300">
                  Confidence: {img.prediction.confidence}
                </p>
              </div>
            )}
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default LivePage;
