import React, { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
const apiurl = process.env.REACT_APP_BACKEND_URL;

function ImagePage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setPrediction(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    setLoading(true);
    try {
      const response = await fetch(`${apiurl}/api/recognize/predict_weather/`, {
        method: "POST",
        body: formData,
      });


      const data = await response.json();

      if (response.ok) {
        setPrediction(data);
      } else {
        alert(data.error || "Prediction failed.");
      }
    } catch (err) {
      alert("⚠️ Error connecting to backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 text-white font-sans">
      <Navbar />

      <header className="pt-32 text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Image Weather Prediction 🌤️</h1>
        <p className="text-lg">Upload any photo and find out the predicted climate instantly.</p>
      </header>

      <section className="flex flex-col items-center space-y-6 pb-16">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="text-white"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="rounded-lg shadow-lg w-80 h-60 object-cover border-2 border-white"
          />
        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          className={`px-6 py-3 rounded-xl text-white font-semibold ${loading ? "bg-gray-500 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"
            }`}
        >
          {loading ? "Predicting..." : "Predict Weather"}
        </button>

        {prediction && (
          <div className="mt-4 p-4 bg-white bg-opacity-20 rounded-lg text-center">
            <span className="text-4xl">{prediction.icon || "☀️"}</span>
            <p className="text-lg font-bold mt-2">{prediction.prediction}</p>
            <p className="text-sm text-gray-200">Confidence: {prediction.confidence}</p>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default ImagePage;
