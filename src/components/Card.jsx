import React from 'react';
import { useWeather } from '../context/Weather';

const Card = () => {
  const { city, data } = useWeather();

  return (
    <div className="card">
      <img src={data?.current?.condition?.icon} alt="Weather Icon" />
      <h2 className="city-name">{city}</h2>
      <p className="date">{data?.current?.last_updated}</p>
      <p className="temperature">{data?.current?.temp_c} °C</p>
      <p className="description">{data?.location?.country}</p>
    </div>
  );
};

export default Card;
