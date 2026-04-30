import React from 'react';
import { useWeather } from '../context/Weather';

const Input = ({ onKeyPress }) => {
  const { city, setCity } = useWeather();

  return (
    <input
      className="input-field"
      placeholder="🌍 Enter city name"
      value={city}
      onChange={(e) => setCity(e.target.value)}
      onKeyPress={onKeyPress}
      type="text"
      aria-label="Search for city"
    />
  );
};

export default Input;
