// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const locationBtn = document.getElementById('location-btn');
const messageBox = document.getElementById('message-box');
const weatherContent = document.getElementById('weather-content');

const cityNameEl = document.getElementById('city-name');
const currentDateEl = document.getElementById('current-date');
const weatherConditionEl = document.getElementById('weather-condition');
const weatherIconEl = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const feelsLikeEl = document.getElementById('feels-like');
const forecastContainer = document.getElementById('forecast-container');

// Map WMO Weather Codes (from Open-Meteo API - no API key needed!) to descriptions, icons & themes
function getWeatherDetails(code) {
  if (code === 0) {
    return { label: 'Sunny / Clear', icon: '☀️', theme: 'sunny-bg' };
  } else if ([1, 2, 3].includes(code)) {
    return { label: 'Partly Cloudy', icon: '⛅', theme: 'cloudy-bg' };
  } else if ([45, 48].includes(code)) {
    return { label: 'Foggy', icon: '🌫️', theme: 'cloudy-bg' };
  } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return { label: 'Rainy', icon: '🌧️', theme: 'rainy-bg' };
  } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: 'Snowy', icon: '❄️', theme: 'snowy-bg' };
  } else if ([95, 96, 99].includes(code)) {
    return { label: 'Thunderstorm', icon: '⛈️', theme: 'rainy-bg' };
  }
  return { label: 'Cloudy', icon: '☁️', theme: 'cloudy-bg' };
}

// Show loading or error message
function showMessage(text, isLoading = false) {
  messageBox.textContent = text;
  messageBox.classList.remove('hidden', 'loading');
  if (isLoading) {
    messageBox.classList.add('loading');
    weatherContent.classList.add('hidden');
  }
}

function hideMessage() {
  messageBox.classList.add('hidden');
}

// Fetch coordinates for a city name using Open-Meteo Geocoding API
async function fetchCityCoordinates(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const response = await fetch(geoUrl);
  if (!response.ok) throw new Error('Failed to connect to location service.');
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
  }

  const place = data.results[0];
  return {
    name: `${place.name}${place.country ? ', ' + place.country : ''}`,
    lat: place.latitude,
    lon: place.longitude
  };
}

// Fetch weather + 3-day forecast using Open-Meteo Weather API
async function fetchWeather(lat, lon, displayLocationName) {
  try {
    showMessage('Fetching live weather data...', true);

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4`;
    const response = await fetch(weatherUrl);
    if (!response.ok) throw new Error('Unable to fetch weather data.');

    const data = await response.json();
    updateDashboardUI(data, displayLocationName);
    hideMessage();
    weatherContent.classList.remove('hidden');
  } catch (error) {
    weatherContent.classList.add('hidden');
    showMessage(error.message || 'Something went wrong while fetching weather.');
  }
}

// Update DOM with current weather and 3-day forecast
function updateDashboardUI(data, locationName) {
  const current = data.current;
  const daily = data.daily;
  const details = getWeatherDetails(current.weather_code);

  // Update background theme based on weather condition
  document.body.className = details.theme;

  // Format current date
  const today = new Date();
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };

  cityNameEl.textContent = locationName;
  currentDateEl.textContent = today.toLocaleDateString('en-US', dateOptions);
  weatherConditionEl.textContent = details.label;
  weatherIconEl.textContent = details.icon;
  temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
  humidityEl.textContent = `${current.relative_humidity_2m}%`;
  windSpeedEl.textContent = `${current.wind_speed_10m} km/h`;
  feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°C`;

  // Render next 3 days forecast (indices 1, 2, 3)
  forecastContainer.innerHTML = '';
  for (let i = 1; i <= 3; i++) {
    const forecastDate = new Date(daily.time[i]);
    const dayName = forecastDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const dayWeather = getWeatherDetails(daily.weather_code[i]);
    const maxTemp = Math.round(daily.temperature_2m_max[i]);
    const minTemp = Math.round(daily.temperature_2m_min[i]);

    const card = document.createElement('div');
    card.className = 'forecast-card';
    card.innerHTML = `
      <div class="forecast-day">${dayName}</div>
      <div class="forecast-icon">${dayWeather.icon}</div>
      <div class="forecast-temp">${maxTemp}° / ${minTemp}°C</div>
      <div class="forecast-cond">${dayWeather.label}</div>
    `;
    forecastContainer.appendChild(card);
  }
}

// Handle Search Button Click or Enter Key
async function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) {
    showMessage('Please enter a city name first.');
    return;
  }

  try {
    showMessage('Searching city...', true);
    const location = await fetchCityCoordinates(city);
    await fetchWeather(location.lat, location.lon, location.name);
  } catch (error) {
    weatherContent.classList.add('hidden');
    showMessage(error.message);
  }
}

// Handle Current Location Button (Bonus)
function handleCurrentLocation() {
  if (!navigator.geolocation) {
    showMessage('Geolocation is not supported by your browser.');
    return;
  }

  showMessage('Detecting your current location...', true);
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      await fetchWeather(latitude, longitude, 'Your Current Location');
    },
    () => {
      showMessage('Location permission denied. Please search for a city manually.');
    }
  );
}

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    handleSearch();
  }
});
locationBtn.addEventListener('click', handleCurrentLocation);
