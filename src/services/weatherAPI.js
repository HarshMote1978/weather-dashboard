import axios from 'axios';

const API_KEY = '5dbd96a74070fcd6d3ab24cbb6c63df3'; // Replace with your actual API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Fetches current weather data for a city
 * @param {string} city - City name to search
 * @returns {Promise} Weather data
 */
export const getCurrentWeather = async (city) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    return response.data;
  } catch (error) {
    throw new Error('City not found. Please try again.');
  }
};

/**
 * Fetches 5-day weather forecast for a city
 * @param {string} city - City name to search
 * @returns {Promise} Forecast data
 */
export const getForecast = async (city) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch forecast data.');
  }
};