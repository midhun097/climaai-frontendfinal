// src/pages/MapPage.jsx
import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";

const MapPage = () => {
  const [position, setPosition] = useState(null);
  const [prediction, setPrediction] = useState(null);

  // Get coordinates when user clicks on the map
  const MapClickHandler = () => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        fetchClimate(lat, lng);
      },
    });
    return null;
  };

  // Call backend to get climate for this location
  const fetchClimate = async (lat, lng) => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/location_climate/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latitude: lat, longitude: lng }),
      });
      const data = await res.json();
      setPrediction(data);
    } catch (err) {
      console.error("Error fetching climate data:", err);
    }
  };

  return (
    <div className="h-screen">
      <MapContainer
        center={[20.5937, 78.9629]} // Default: India
        zoom={5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler />
        {position && (
          <Marker position={position}>
            <Popup>
              {prediction ? (
                <div className="text-center">
                  <div className="text-2xl">{prediction.icon}</div>
                  <p>{prediction.label}</p>
                  <p className="text-sm text-gray-600">Confidence: {prediction.confidence}</p>
                </div>
              ) : (
                <p>Loading climate info...</p>
              )}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
};

export default MapPage;
