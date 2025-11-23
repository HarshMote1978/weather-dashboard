import React from 'react';
import './Forecast.css';

const Forecast = ({ forecastData }) => {
  if (!forecastData || !forecastData.list) return null;

  // Get unique days (one forecast per day)
  const dailyForecasts = forecastData.list.filter((item, index) => index % 8 === 0);

  const formatDay = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="forecast">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-list">
        {dailyForecasts.slice(0, 5).map((day) => (
          <div key={day.dt} className="forecast-item">
            <div className="forecast-day">{formatDay(day.dt)}</div>
            <img 
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
              alt={day.weather[0].description}
              className="forecast-icon"
            />
            <div className="forecast-temp">
              {Math.round(day.main.temp)}°C
            </div>
            <div className="forecast-desc">
              {day.weather[0].description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;