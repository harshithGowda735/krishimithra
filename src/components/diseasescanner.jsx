import React, { useState, useRef } from "react";
import { detectCropDisease, getFarmingAdvice } from "../services/services";

export default function DiseaseScanner({ onClose }) {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result.split(",")[1]); // base64 without prefix
    };
    reader.readAsDataURL(file);
  };

  const handleScan = async () => {
    if (!image) return;
    setLoading(true);
    const response = await detectCropDisease(image);
    setResult(response);
    setLoading(false);
  };

  const handleVoiceQuery = async () => {
    const query = prompt("Ask your farming question:");
    if (!query) return;
    setLoading(true);
    const response = await getFarmingAdvice(query);
    setResult(response);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="font-bold text-lg">Crop / Fruit Disease Scanner</h2>
          <button onClick={onClose} className="text-xl font-bold">✕</button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-4">
          {/* Image Upload */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
          />
          {image && (
            <img
              src={`data:image/jpeg;base64,${image}`}
              alt="Preview"
              className="w-full h-64 object-cover rounded-xl"
            />
          )}

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleScan}
              className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700"
            >
              Scan Disease
            </button>
            <button
              onClick={handleVoiceQuery}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700"
            >
              Ask Voice/Query
            </button>
          </div>

          {/* Result */}
          <div className="p-4 bg-slate-50 rounded-xl min-h-[100px]">
            {loading ? (
              <p>Analyzing...</p>
            ) : (
              <p className="text-sm">{result}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
