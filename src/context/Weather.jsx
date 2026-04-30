import { createContext, useContext, useState } from "react";
import { getWeatherdataforCity } from "../api";

// Create context
const WeatherContext = createContext(null);

// Custom hook
export const useWeather = () => {
  return useContext(WeatherContext);
};

// Provider
export const WeatherProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch function with error handling
  const fetchdata = async (cityName) => {
    if (!cityName.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    
    try {
      const data = await getWeatherdataforCity(cityName);
      
      if (data.error) {
        setError(data.error.message || "City not found");
        setData(null);
      } else {
        setData(data);
        setError("");
      }
    } catch (err) {
      setError("Failed to fetch weather data. Please try again.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <WeatherContext.Provider value={{ data, city, setData, setCity, fetchdata, loading, error }}>
      {children}
    </WeatherContext.Provider>
  );
};
