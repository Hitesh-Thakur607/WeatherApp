import React from 'react';
import Card from './components/Card';
import Button from './components/Button';
import Input from './components/Input';
import { useWeather } from './context/Weather';

export default function App() {
  const { city, fetchdata, data } = useWeather();

  return (
    <div className="app-wrapper">
      <h1 className="app-title">🌤️ Weather Forecast</h1>

      <div className="input-button-group">
        <Input />
        <Button onClick={() => fetchdata(city)} />
      </div>

      {data && <Card />}
    </div>
  );
}
