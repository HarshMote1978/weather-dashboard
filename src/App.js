import React, { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import LoadingSpinner from './components/LoadingSpinner';
import { getCurrentWeather, getForecast } from './services/weatherAPI';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    
    try {
      // Fetch both current weather and forecast simultaneously
      const [currentWeather, forecast] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city)
      ]);
      
      setWeatherData(currentWeather);
      setForecastData(forecast);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">🌤️ Weather Dashboard</h1>
        <p className="app-subtitle">Get real-time weather information for any city</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} loading={loading} />
        
        {loading && <LoadingSpinner />}
        
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {weatherData && !loading && (
          <>
            <WeatherCard weatherData={weatherData} />
            <Forecast forecastData={forecastData} />
          </>
        )}

        {!weatherData && !loading && !error && (
          <div className="welcome-message">
            <h2>Welcome to Weather Dashboard!</h2>
            <p>Enter a city name above to get started</p>
            <div className="feature-list">
              <div className="feature">✅ Current Weather</div>
              <div className="feature">✅ 5-Day Forecast</div>
              <div className="feature">✅ Responsive Design</div>
              <div className="feature">✅ Real-time Data</div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by OpenWeatherMap API</p>
      </footer>
    </div>
  );
}

export default App;