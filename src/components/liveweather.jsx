import React, { useEffect, useState } from "react";

const LiveWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with your actual API or mock data
    const fetchWeather = async () => {
      try {
        // Example API fetch (you can replace with a real weather API)
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current_weather=true"
        );
        const data = await response.json();
        setWeather(data.current_weather);
      } catch (error) {
        console.error("Weather fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <p className="text-center p-4 font-medium text-slate-600">
        Loading weather...
      </p>
    );
  }

  if (!weather) {
    return (
      <p className="text-center p-4 font-medium text-red-500">
        Unable to fetch weather data.
      </p>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-3xl shadow-lg border border-slate-200">
      <h2 className="text-xl font-bold mb-2 text-emerald-900">Live Weather</h2>
      <p className="mb-1">
        Temperature: <span className="font-semibold">{weather.temperature}°C</span>
      </p>
      <p className="mb-1">
        Wind Speed: <span className="font-semibold">{weather.windspeed} km/h</span>
      </p>
      <p>
        Wind Direction: <span className="font-semibold">{weather.winddirection}°</span>
      </p>
    </div>
  );
};

export default LiveWeather;
