# 🌤️ Weather App

A simple and responsive **Weather App** that allows users to search for any city and view its current weather information in real time.

The application uses the **WeatherAPI.com API** to fetch live weather data and displays temperature, weather condition, humidity, wind speed, feels-like temperature, and the last updated time.

---

## ✨ Features

* 🔍 Search weather by city name
* 🌡️ Display current temperature in °C
* 🌤️ Display current weather condition
* 🗺️ Show city, region, and country
* 🌡️ Show "Feels Like" temperature
* 💧 Show humidity
* 💨 Show wind speed
* 🖼️ Display dynamic weather icons
* 🕒 Show last updated time
* ⚠️ Error message for invalid locations
* ⏳ Loading state while fetching data
* ⌨️ Search using the **Enter** key
* 📱 Responsive design for mobile devices
* 🎨 Clean and modern user interface

---

## 🛠️ Technologies Used

* **HTML5** – Structure of the application
* **CSS3** – Styling, layout, gradients, and responsive design
* **JavaScript (ES6+)** – Application logic and API integration
* **WeatherAPI.com** – Real-time weather data

---

## 📂 Project Structure

```text
Weather-App/
│
├── index.html
├── Style.css
├── App.js
└── README.md
```

---

## 🔑 API Configuration

This project uses **WeatherAPI.com** to retrieve weather information.

In `App.js`, replace:

```javascript
const API_KEY = "YOUR_API_KEY";
```

with your own WeatherAPI key:

```javascript
const API_KEY = "YOUR_ACTUAL_API_KEY";
```

The application uses the current weather API endpoint:

```text
https://api.weatherapi.com/v1/current.json
```

> ⚠️ Do not upload your real API key to a public GitHub repository. For a portfolio project, it's better to keep the key in a secure environment variable or backend.

---

## 🚀 How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

Open the project folder in **VS Code**.

### 3. Add Your API Key

Open `App.js` and replace:

```javascript
const API_KEY = "YOUR_API_KEY";
```

with your WeatherAPI key.

### 4. Run the Application

You can open `index.html` using **Live Server** in VS Code.

Then search for a city such as:

```text
Lucknow
London
Delhi
Mumbai
Ayodhya
```

and the application will display the current weather information.

---

## 🌦️ Weather Information Displayed

After searching for a location, the app displays:

| Information     | Description                    |
| --------------- | ------------------------------ |
| 📍 Location     | City, region, and country      |
| 🌡️ Temperature | Current temperature in Celsius |
| 🌤️ Condition   | Current weather condition      |
| 🌡️ Feels Like  | Feels-like temperature         |
| 💧 Humidity     | Current humidity percentage    |
| 💨 Wind         | Wind speed in km/h             |
| 🕒 Last Updated | Latest weather update time     |

---

## ⚙️ How It Works

1. User enters a city name.
2. The application validates the input.
3. JavaScript sends a request to WeatherAPI.com.
4. The API returns the current weather data.
5. The application extracts the required information.
6. The weather card is updated dynamically.
7. If the location is invalid, an error message is displayed.

---

## 📱 Responsive Design

The application is designed to work on:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile devices

On smaller screens, the search input and button automatically adjust to a vertical layout for better usability.

---

## 🎨 UI Highlights

* Modern gradient background
* Clean weather card
* Rounded corners
* Smooth button hover effect
* Weather icons
* Responsive layout
* Simple and user-friendly interface

---

## 🔮 Future Improvements

Some possible improvements for future versions:

* 📍 Detect user's current location
* 🌙 Add Dark Mode
* 📅 Add 7-day weather forecast
* 🌡️ Add Celsius/Fahrenheit toggle
* 🌅 Add sunrise and sunset information
* ⭐ Save favorite cities
* 🕘 Add recent search history
* 📊 Display additional weather information

---

## 📸 Screenshots

Add screenshots of your Weather App here:

```text
![Weather App Screenshot](screenshot.png)
```

---

## 👩‍💻 Author

**Sanjana Verma**

BCA Student | Aspiring Software Developer

### Skills Used in This Project

`HTML` `CSS` `JavaScript` `REST API` `Responsive Design`


