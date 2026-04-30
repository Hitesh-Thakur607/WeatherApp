import React from 'react';

const Card = ({ weatherData, city }) => {
  const current = weatherData?.current;
  const location = weatherData?.location;
  const aqi = current?.air_quality;

  const getWeatherEmoji = (condition) => {
    const conditionText = condition?.text?.toLowerCase() || '';
    if (conditionText.includes('cloud')) return '☁️';
    if (conditionText.includes('rain')) return '🌧️';
    if (conditionText.includes('clear') || conditionText.includes('sunny')) return '☀️';
    if (conditionText.includes('snow')) return '❄️';
    if (conditionText.includes('mist') || conditionText.includes('fog')) return '🌫️';
    if (conditionText.includes('thunder')) return '⛈️';
    return '🌤️';
  };

  const getAQILabel = (aqi) => {
    if (!aqi) return 'N/A';
    const usEpaIndex = aqi['us-epa-index'];
    const labels = ['Good', 'Moderate', 'Unhealthy for Sensitive Groups', 'Unhealthy', 'Very Unhealthy', 'Hazardous'];
    return labels[usEpaIndex - 1] || 'Unknown';
  };

  const getUVIndex = () => {
    if (!current?.uv) return 'N/A';
    const uv = current.uv;
    if (uv < 3) return `${uv.toFixed(1)} (Low)`;
    if (uv < 6) return `${uv.toFixed(1)} (Moderate)`;
    if (uv < 8) return `${uv.toFixed(1)} (High)`;
    if (uv < 11) return `${uv.toFixed(1)} (Very High)`;
    return `${uv.toFixed(1)} (Extreme)`;
  };

  return (
    <div className="card-container">
      <div className="card main-card">
        <div className="card-header">
          <div className="temperature-section">
            <span className="weather-emoji">{getWeatherEmoji(current?.condition)}</span>
            <div className="temp-group">
              <h2 className="temperature">{current?.temp_c}°C</h2>
              <p className="feels-like">Feels like {current?.feelslike_c}°C</p>
            </div>
          </div>
        </div>

        <div className="location-info">
          <h3 className="city-name">{city}</h3>
          <p className="country">{location?.country}</p>
          <p className="region">{location?.region}</p>
          <p className="date">{current?.last_updated}</p>
        </div>

        <p className="condition-text">{current?.condition?.text}</p>

        <div className="grid-2">
          <div className="weather-item">
            <span className="icon">💧</span>
            <div>
              <p className="label">Humidity</p>
              <p className="value">{current?.humidity}%</p>
            </div>
          </div>
          <div className="weather-item">
            <span className="icon">💨</span>
            <div>
              <p className="label">Wind Speed</p>
              <p className="value">{current?.wind_kph} km/h</p>
            </div>
          </div>
          <div className="weather-item">
            <span className="icon">🌡️</span>
            <div>
              <p className="label">Pressure</p>
              <p className="value">{current?.pressure_mb} mb</p>
            </div>
          </div>
          <div className="weather-item">
            <span className="icon">👁️</span>
            <div>
              <p className="label">Visibility</p>
              <p className="value">{current?.vis_km} km</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card secondary-card">
        <h4 className="card-title">Additional Details</h4>
        
        <div className="grid-2">
          <div className="detail-item">
            <span className="detail-icon">☀️</span>
            <div>
              <p className="label">UV Index</p>
              <p className="value">{getUVIndex()}</p>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">💨</span>
            <div>
              <p className="label">Wind Gust</p>
              <p className="value">{current?.gust_kph} km/h</p>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">🌊</span>
            <div>
              <p className="label">Precip</p>
              <p className="value">{current?.precip_mm} mm</p>
            </div>
          </div>
          <div className="detail-item">
            <span className="detail-icon">💨</span>
            <div>
              <p className="label">Wind Dir</p>
              <p className="value">{current?.wind_dir}</p>
            </div>
          </div>
        </div>
      </div>

      {aqi && (
        <div className="card aqi-card">
          <h4 className="card-title">Air Quality</h4>
          <div className="aqi-status">
            <p className="aqi-label">{getAQILabel(aqi)}</p>
            <div className="aqi-details">
              <div className="aqi-item">
                <p className="aqi-metric">PM2.5</p>
                <p className="aqi-value">{aqi?.pm2_5?.toFixed(1)} µg/m³</p>
              </div>
              <div className="aqi-item">
                <p className="aqi-metric">PM10</p>
                <p className="aqi-value">{aqi?.pm10?.toFixed(1)} µg/m³</p>
              </div>
              <div className="aqi-item">
                <p className="aqi-metric">O3</p>
                <p className="aqi-value">{aqi?.o3?.toFixed(1)} ppb</p>
              </div>
              <div className="aqi-item">
                <p className="aqi-metric">NO2</p>
                <p className="aqi-value">{aqi?.no2?.toFixed(1)} ppb</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Card;
