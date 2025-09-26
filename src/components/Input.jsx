import React from 'react';
import { useWeather } from '../context/Weather';

const Input = () => {
  const { city, setCity } = useWeather();

  return (
    <input
      className="input-field"
      placeholder="Search here"
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />
  );
};

export default Input;
