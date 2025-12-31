import React, { useEffect, useState } from "react";

export default function NearbyOfficer({ onClose }) {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => setError("Location access denied")
    );
  }, []);

  if (error) {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur flex justify-center items-center">
        <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-6 text-center">
          <p className="text-red-600 font-semibold">{error}</p>
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-2xl"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur flex justify-center items-center">
      <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-xl">
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="font-bold text-lg">Nearest Agriculture Officer</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {location ? (
          <iframe
            title="Google Map"
            width="100%"
            height="450"
            loading="lazy"
            className="border-0"
            src={`https://www.google.com/maps?q=Krishi%20Vigyan%20Kendra%20near%20me&ll=${location.lat},${location.lng}&z=14&output=embed`}
          />
        ) : (
          <div className="p-10 text-center font-semibold">
            Fetching your location...
          </div>
        )}
      </div>
    </div>
  );
}
