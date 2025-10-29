import React, { useEffect, useState } from "react";

const Test = () => {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    // Make a request to your Django backend
    fetch("http://127.0.0.1:8000/api/recognize/test/")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("⚠️ Could not connect to backend"));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 text-white">
      <h1 className="text-4xl font-bold mb-4">Backend Connection Test 🔗</h1>
      <p className="text-2xl">{message}</p>
    </div>
  );
};

export default Test;
