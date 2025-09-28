// API details
const API_KEY = "88c7f6912e2a61fd9ffc665c0b632004"; 
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const input = document.getElementById("cityInput");
const button = document.getElementById("getWeatherBtn");
const result = document.getElementById("weatherResult");

// Fetch weather data
async function getWeather(city) {
  try {
    // Build API URL
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    // Fetch data from API
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }

    // Convert response to JSON
    const data = await response.json();

    // Extract useful info
    const temperature = data.main.temp;
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon; // weather icon
    const countryCode = data.sys.country;  // country code

    // Build icon + flag URLs
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    const flagUrl = `https://flagsapi.com/${countryCode}/flat/32.png`;

    // Display result
    result.innerHTML = `
      <h3>
        Weather in ${city}, ${countryCode}
        <img src="${flagUrl}" alt="flag">
      </h3>
      <p>
        <img src="${iconUrl}" alt="weather"> 
        🌡 Temperature: ${temperature}°C
      </p>
      <p>☁ Condition: ${description}</p>
    `;
  } catch (error) {
    // Handle errors (e.g., wrong city name)
    result.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
  }
}

// Add click event to button
button.addEventListener("click", () => {
  const city = input.value.trim();
  if (city) {
    getWeather(city); // call async function
  } else {
    result.innerHTML = `<p style="color:red;">❌ Please enter a city name!</p>`;
  }
});
