// -----------------------------
// 1. Get Coordinates (Open-Meteo Geocoding API)
// -----------------------------
async function getCoordinates(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
  const response = await fetch(geoUrl);
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }

  return {
    latitude: data.results[0].latitude,
    longitude: data.results[0].longitude,
    name: data.results[0].name,
    country: data.results[0].country
  };
}

// -----------------------------
// 2. Weather Icons (OpenWeather CDN)
// -----------------------------
const weatherIcons = {
  0: "https://openweathermap.org/img/wn/01d@2x.png", // Clear sky
  1: "https://openweathermap.org/img/wn/02d@2x.png", // Mostly clear
  2: "https://openweathermap.org/img/wn/03d@2x.png", // Partly cloudy
  3: "https://openweathermap.org/img/wn/04d@2x.png", // Overcast
  45: "https://openweathermap.org/img/wn/50d@2x.png", // Fog
  48: "https://openweathermap.org/img/wn/50d@2x.png", // Dense fog
  51: "https://openweathermap.org/img/wn/09d@2x.png", // Drizzle
  61: "https://openweathermap.org/img/wn/10d@2x.png", // Light rain
  63: "https://openweathermap.org/img/wn/10d@2x.png", // Moderate rain
  65: "https://openweathermap.org/img/wn/10d@2x.png", // Heavy rain
  71: "https://openweathermap.org/img/wn/13d@2x.png", // Light snow
  75: "https://openweathermap.org/img/wn/13d@2x.png", // Heavy snow
  77: "https://openweathermap.org/img/wn/13d@2x.png", // Snow grains
  80: "https://openweathermap.org/img/wn/09d@2x.png", // Showers
  81: "https://openweathermap.org/img/wn/09d@2x.png", // Heavy showers
  82: "https://openweathermap.org/img/wn/09d@2x.png", // Violent showers
  95: "https://openweathermap.org/img/wn/11d@2x.png", // Thunderstorm
  96: "https://openweathermap.org/img/wn/11d@2x.png", // Thunderstorm w/hail
  99: "https://openweathermap.org/img/wn/11d@2x.png"  // Severe thunderstorm
};

// -----------------------------
// 3. Weather Descriptions with Emoji
// -----------------------------
const weatherCodes = {
  0: "☀️ Clear sky",
  1: "🌤 Mostly clear",
  2: "⛅ Partly cloudy",
  3: "☁️ Overcast",
  45: "🌫 Fog",
  48: "🌫 Dense fog",
  51: "🌦 Light drizzle",
  61: "🌦 Light rain",
  63: "🌧 Moderate rain",
  65: "🌧 Heavy rain",
  71: "❄️ Light snow",
  75: "❄️ Heavy snow",
  77: "🌨 Snow grains",
  80: "🌦 Rain showers",
  81: "🌧 Heavy showers",
  82: "🌧 Violent showers",
  95: "⛈ Thunderstorm",
  96: "⛈ Thunderstorm with hail",
  99: "⛈ Severe thunderstorm with hail"
};

// -----------------------------
// 4. Set Icon Animation Based on Weather
// -----------------------------
function setIconAnimation(weatherCode) {
  const bigIcon = document.getElementById("bigIcon");
  bigIcon.className = ""; // Reset previous animation

  if ([0,1].includes(weatherCode)) {             // Sunny
    bigIcon.classList.add("sun-anim");
  } else if ([61,63,65,80,81,82].includes(weatherCode)) { // Rain
    bigIcon.classList.add("rain-anim");
  } else if ([71,75,77].includes(weatherCode)) { // Snow
    bigIcon.classList.add("snow-anim");
  } else if ([95,96,99].includes(weatherCode)) { // Thunderstorm
    bigIcon.classList.add("thunder-anim");
  }
}

// -----------------------------
// 5. Set Background Color Dynamically
// -----------------------------
function setBackground(weatherCode) {
  const body = document.body;
  if ([0,1].includes(weatherCode)) { // sunny
    body.style.background = "linear-gradient(135deg, #fceabb, #f8b500)";
  } else if ([61,63,65,80,81,82].includes(weatherCode)) { // rain
    body.style.background = "linear-gradient(135deg, #4a90e2, #003366)";
  } else if ([71,75,77].includes(weatherCode)) { // snow
    body.style.background = "linear-gradient(135deg, #cfd9df, #e2ebf0)";
  } else if ([95,96,99].includes(weatherCode)) { // thunderstorm
    body.style.background = "linear-gradient(135deg, #2c3e50, #4ca1af)";
  } else { // default
    body.style.background = "linear-gradient(135deg, #1a1a2e, #162447)"; // Neutral
  }
}

// -----------------------------
// 6. Get Weather and Display
// -----------------------------
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const coords = await getCoordinates(city);
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current_weather=true`;
    const response = await fetch(weatherUrl);
    const data = await response.json();

    const weather = data.current_weather;

    // Display main city weather
    document.getElementById("cityName").textContent = `${coords.name}, ${coords.country}`;
    document.getElementById("temperature").textContent = `🌡 Temp: ${weather.temperature}°C`;
    document.getElementById("windspeed").textContent = `💨 Wind: ${weather.windspeed} km/h`;
    document.getElementById("condition").textContent = weatherCodes[weather.weathercode] || `🌍 Code: ${weather.weathercode}`;

    // Set icon and animation
    const icon = document.getElementById("bigIcon");
    icon.src = weatherIcons[weather.weathercode] || "https://openweathermap.org/img/wn/50d@2x.png";
    setIconAnimation(weather.weathercode);

    // Set dynamic background
    setBackground(weather.weathercode);

    document.getElementById("weatherResult").style.display = "block";
  } catch (error) {
    alert(error.message);
  }
}

// -----------------------------
// 7. Reset Weather App
// -----------------------------
function resetWeather() {
  document.getElementById("cityInput").value = "";
  document.getElementById("weatherResult").style.display = "none";

  // Reset body to neutral default background
  document.body.style.background = "linear-gradient(135deg, #1a1a2e, #162447)";
}

// -----------------------------
// 8. Top Cities Weather (India)
// -----------------------------
const topCities = ["Delhi", "Mumbai", "Bangalore", "Kolkata", "Chennai"];

async function showTopCitiesWeather() {
  const container = document.getElementById("cityCards");
  container.innerHTML = ""; // Clear previous cards

  for (const city of topCities) {
    try {
      const coords = await getCoordinates(city);
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current_weather=true`;
      const response = await fetch(weatherUrl);
      const data = await response.json();

      const weather = data.current_weather;

      // Create Card Element
      const card = document.createElement("div");
      card.classList.add("city-card");

      card.innerHTML = `
        <h3>${coords.name}</h3>
        <img src="${weatherIcons[weather.weathercode] || 'https://openweathermap.org/img/wn/50d@2x.png'}" alt="Weather Icon">
        <p>🌡 ${weather.temperature}°C</p>
        <p>💨 ${weather.windspeed} km/h</p>
        <p>${weatherCodes[weather.weathercode] || "🌍 N/A"}</p>
      `;

      container.appendChild(card);
    } catch (error) {
      console.log(`Error fetching weather for ${city}: ${error.message}`);
    }
  }
}

// -----------------------------
// 9. Load Top Cities Weather on Page Load
// -----------------------------
window.addEventListener("load", showTopCitiesWeather);
