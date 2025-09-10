const apiKey = 'a38f3f37e29218a61950924141d3cac3'; // Replace with your OpenWeatherMap API key
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const weatherContainer = document.getElementById('weather-container');
const currentWeatherEl = document.getElementById('current-weather');
const forecastEl = document.getElementById('forecast');

// Show loading spinner
function showLoading() {
  loadingEl.style.display = 'flex';
  errorEl.textContent = '';
  weatherContainer.style.display = 'none';
}

// Hide loading spinner
function hideLoading() {
  loadingEl.style.display = 'none';
}

// Show error message
function showError(message) {
  errorEl.textContent = message;
  weatherContainer.style.display = 'none';
}

// Format date to weekday name
function getWeekday(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, { weekday: 'short' });
}

// Fetch weather data by city name
async function fetchWeatherByCity(city) {
  showLoading();
  try {
    // Fetch current weather
    const currentRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );
    if (!currentRes.ok) {
      throw new Error('City not found');
    }
    const currentData = await currentRes.json();

    // Fetch 3-day forecast
    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );
    if (!forecastRes.ok) {
      throw new Error('Forecast not found');
    }
    const forecastData = await forecastRes.json();

    hideLoading();
    renderWeather(currentData, forecastData);
  } catch (err) {
    hideLoading();
    showError(err.message);
  }
}

// Fetch weather data by geographic coordinates
async function fetchWeatherByCoords(lat, lon) {
  showLoading();
  try {
    const currentRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    if (!currentRes.ok) {
      throw new Error('Unable to fetch current weather');
    }
    const currentData = await currentRes.json();

    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    if (!forecastRes.ok) {
      throw new Error('Unable to fetch forecast');
    }
    const forecastData = await forecastRes.json();

    hideLoading();
    renderWeather(currentData, forecastData);
  } catch (err) {
    hideLoading();
    showError(err.message);
  }
}

// Render weather data to DOM
function renderWeather(current, forecast) {
  weatherContainer.style.display = 'block';
  errorEl.textContent = '';

  // Current weather
  const cityName = current.name;
  const country = current.sys.country;
  const temp = Math.round(current.main.temp);
  const description = current.weather[0].description;
  const icon = current.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  currentWeatherEl.innerHTML = `
    <h2>${cityName}, ${country}</h2>
    <img src="${iconUrl}" alt="${description}" class="weather-icon" />
    <div class="temp">${temp}°C</div>
    <div class="description">${description}</div>
  `;

  // Forecast - pick 3 days at 12:00:00
  const forecastDays = forecast.list.filter(item => item.dt_txt.includes('12:00:00')).slice(1, 4);

  forecastEl.innerHTML = forecastDays
    .map(day => {
      const dayName = getWeekday(day.dt_txt);
      const dayTemp = Math.round(day.main.temp);
      const dayIcon = day.weather[0].icon;
      const dayIconUrl = `https://openweathermap.org/img/wn/${dayIcon}@2x.png`;
      const dayDesc = day.weather[0].description;

      return `
        <div class="forecast-day" title="${dayDesc}">
          <h3>${dayName}</h3>
          <img src="${dayIconUrl}" alt="${dayDesc}" />
          <div class="forecast-temp">${dayTemp}°C</div>
        </div>
      `;
    })
    .join('');
}

// Event listeners
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeatherByCity(city);
  }
});

cityInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    searchBtn.click();
  }
});

// On page load, get user location and fetch weather
window.addEventListener('load', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => {
        // If user denies location, fallback to default city
        fetchWeatherByCity('New York');
      }
    );
  } else {
    // Geolocation not supported, fallback to default city
    fetchWeatherByCity('New York');
  }
});