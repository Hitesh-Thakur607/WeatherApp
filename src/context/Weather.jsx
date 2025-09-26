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

  // Dummy fetch function — replace this with real API call
  const fetchdata = async (cityName) => {
    console.log("Fetching data for:", cityName);
    const data = await getWeatherdataforCity(cityName);
    setData(data);
  };

  return (
    <WeatherContext.Provider value={{ data, city, setData, setCity, fetchdata }}>
      {children}
    </WeatherContext.Provider>
  );
};
