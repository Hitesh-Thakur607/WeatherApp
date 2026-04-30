import React, { useState } from 'react';
import Card from './components/Card';
import Button from './components/Button';
import Input from './components/Input';
import { useWeather } from './context/Weather';

export default function App() {
  const { city, fetchdata, data, loading, error } = useWeather();
  const [theme, setTheme] = useState('dark');

  const handleSearch = () => {
    if (city.trim()) {
      fetchdata(city);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className={`app-wrapper ${theme}`}>
      <div className="theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </div>

      <div className="header">
        <h1 className="app-title">🌤️ Weather Forecast</h1>
        <p className="subtitle">Real-time weather updates</p>
      </div>

      <div className="search-container">
        <div className="input-button-group">
          <Input onKeyPress={handleKeyPress} />
          <Button onClick={handleSearch} />
        </div>
      </div>

      {loading && (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Fetching weather data...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {data && !loading && <Card weatherData={data} city={city} />}

      {!data && !loading && !error && (
        <div className="welcome-message">
          <p>Search for a city to get started</p>
        </div>
      )}
    </div>
  );
}
