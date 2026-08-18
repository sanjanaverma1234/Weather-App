// Weather API Configuration
const API_KEY = "YOUR_API_KEY"; // Replace with your actual WeatherAPI key
const API_URL = "https://api.weatherapi.com/v1/current.json";
// ======================================
// Get HTML Elements
// ======================================

const locationInput = document.getElementById("locationInput");

const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");

const countryName = document.getElementById("countryName");

const weatherIcon = document.getElementById("weatherIcon");

const temperature = document.getElementById("temperature");

const condition = document.getElementById("condition");

const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

const lastUpdated = document.getElementById("lastUpdated");
searchBtn.addEventListener("click", function () {
    getWeather();
});
locationInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
// Get Weather Function
// ======================================
async function getWeather() {
    const location = locationInput.value.trim();
    // Check empty input
    if (location === "") {
        showError("Please enter a city name.");
        return;
    }
    // Clear old error
    errorMessage.textContent = "";
    searchBtn.textContent = "Loading...";
    searchBtn.disabled = true;
    try {
        // Create API URL
        const url =
            `${API_URL}?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes`;
        // Send request
        const response = await fetch(url);
        // Check response
        if (!response.ok) {
            throw new Error("Location not found");
        }
        // Convert response to JSON
        const data = await response.json();
        // Display weather
        displayWeather(data);
    } catch (error) {
        console.error(error);
        weatherCard.classList.add("hidden");
        showError(
            "Location not found. Please enter a valid city."
        );
    } finally {
        searchBtn.textContent = "Search";
        searchBtn.disabled = false;
    }
}
// Display Weather
// ======================================
function displayWeather(data) {
    // Location
    cityName.textContent =
        data.location.name;
    countryName.textContent =
        `${data.location.region ? data.location.region + ", " : ""}${data.location.country}`;
    // Temperature
    temperature.textContent =
        Math.round(data.current.temp_c);
    // Weather condition
    condition.textContent =
        data.current.condition.text;
    // Weather icon
    weatherIcon.src =
        "https:" + data.current.condition.icon;
    weatherIcon.alt =
        data.current.condition.text;
    // Feels like
    feelsLike.textContent =
        `${Math.round(data.current.feelslike_c)} °C`;
    // Humidity
    humidity.textContent =
        `${data.current.humidity}%`;
    // Wind
    wind.textContent =
        `${data.current.wind_kph} km/h`;
    // Last updated
    lastUpdated.textContent =
        data.current.last_updated;
    // Show weather card
    weatherCard.classList.remove("hidden");
    // Clear error
    errorMessage.textContent = "";
}
// Error Function
function showError(message) {

    errorMessage.textContent = message;

}