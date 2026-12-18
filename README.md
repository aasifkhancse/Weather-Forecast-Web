
# 🌦️ Weather Forecast Web Application

A responsive Weather Forecast Web Application developed using HTML, CSS, and JavaScript with WeatherAPI integration. The application provides real-time weather information, including temperature, humidity, wind speed, weather conditions, feels-like temperature, and location details through a clean and interactive user interface.

---

## 📌 Overview

The Weather Forecast Web Application allows users to search for any city and retrieve its current weather information.

It uses the WeatherAPI service to fetch real-time weather data and dynamically displays the results without reloading the webpage.

The application demonstrates practical implementation of JavaScript Fetch API, asynchronous programming, DOM manipulation, API integration, and responsive web design.

---

## 🚀 Features

### 🌍 Weather Search
- Search weather information by city name.
- Fetch real-time weather data using WeatherAPI.
- Validate empty search input.
- Display appropriate error messages for invalid locations.

### 🌡️ Weather Information
- Display current temperature in Celsius.
- Show current weather conditions.
- Display feels-like temperature.
- Show humidity percentage.
- Display wind speed in km/h.
- Display dynamic weather icons.

### 📍 Location Information
- Display city name.
- Show region and country.
- Display local date and time.
- Show timezone information.

### ⚡ Dynamic Functionality
- Fetch weather data without page reload.
- Use JavaScript asynchronous functions.
- Display loading status during API requests.
- Handle API errors and failed requests.
- Support searching using the Enter key.

### 📱 Responsive Design
- Mobile-friendly interface.
- Responsive weather information cards.
- Modern gradient background.
- Glassmorphism-inspired UI.
- Flexible layout for different screen sizes.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Application functionality |
| WeatherAPI | Real-time weather data |
| Fetch API | HTTP requests |
| DOM Manipulation | Dynamic content updates |
| Async/Await | Asynchronous programming |
| CSS Grid | Weather information layout |
| CSS Flexbox | Component alignment |

---

## 📂 Project Structure

```text
Weather-Forecast-Web/
│
├── index.html
├── style.css
├── script.js
├── LICENSE
└── README.md
```

### 📄 File Description

| File | Description |
|---|---|
| index.html | Main HTML structure of the application |
| style.css | Styling and responsive design |
| script.js | API integration and weather functionality |
| LICENSE | MIT License |
| README.md | Project documentation |

---

## 🌐 API Integration

This project uses **WeatherAPI** to retrieve real-time weather information.

**API Provider:** [WeatherAPI](https://www.weatherapi.com/)

### API Endpoint

```text
https://api.weatherapi.com/v1/current.json
```

### API Parameters

| Parameter | Description |
|---|---|
| key | WeatherAPI authentication key |
| q | City name or location |
| aqi | Air quality information (`yes` or `no`) |

### Example API Request

```text
https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=London&aqi=yes
```

### Weather Data Retrieved

The application uses the following API response fields:

| API Field | Description |
|---|---|
| location.name | City name |
| location.region | Region name |
| location.country | Country name |
| location.localtime | Local date and time |
| location.tz_id | Timezone |
| current.temp_c | Current temperature |
| current.condition.text | Weather condition |
| current.condition.icon | Weather icon |
| current.feelslike_c | Feels-like temperature |
| current.humidity | Humidity percentage |
| current.wind_kph | Wind speed |

---

## 🔑 API Key Configuration

To use the application, you need a WeatherAPI API key.

### 1️⃣ Create an Account

Visit [WeatherAPI](https://www.weatherapi.com/) and create an account.

### 2️⃣ Get Your API Key

Generate or copy your API key from your WeatherAPI account dashboard.

### 3️⃣ Configure API Key

Open `script.js` and replace the placeholder:

```javascript
const API_KEY = "YOUR_WEATHERAPI_KEY";
```

With your actual API key:

```javascript
const API_KEY = "your_actual_api_key";
```

**Note:** Do not expose a private API key in a public GitHub repository. For production deployment, use a backend to protect the API key.

---

## ⚙️ Installation and Setup

### 📋 Prerequisites

Ensure the following tools are available:

- Web browser (Chrome, Firefox, Edge, etc.).
- Code editor (VS Code recommended).
- Git.
- Active internet connection.
- WeatherAPI API key.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/aasifkhancse/Weather-Forecast-Web.git
```

### 2️⃣ Navigate to Project Directory

```bash
cd Weather-Forecast-Web
```

### 3️⃣ Configure API Key

Open `script.js` and add your WeatherAPI key.

### 4️⃣ Run the Application

Open `index.html` in your web browser.

Alternatively, use the VS Code Live Server extension to run the application locally.

---

## 🔄 Application Workflow

```text
          Application Start
                  |
                  v
             Load Webpage
                  |
                  v
             Enter City
                  |
                  v
             Click Search
                  |
                  v
          Validate City Input
                  |
                  v
          Send API Request
                  |
                  v
          Receive JSON Data
                  |
                  v
          Process Weather Data
                  |
                  v
          Update DOM Elements
                  |
                  v
          Display Weather Details
                  |
                  v
                 End
```

---

## 💻 Core JavaScript Concepts Implemented

This project demonstrates the following JavaScript concepts:

- Variables and Constants.
- Functions and Arrow Functions.
- Async and Await.
- Promises.
- Fetch API.
- URL and URLSearchParams.
- Try-Catch-Finally.
- DOM Manipulation.
- Event Listeners.
- Conditional Statements.
- Template and String Handling.
- JSON Data Processing.
- Error Handling.
- Keyboard Events.

---

## 🎨 UI and Design Concepts

- CSS Flexbox.
- CSS Grid.
- Linear Gradients.
- Glassmorphism Effects.
- Backdrop Filter.
- Box Shadows.
- Border Radius.
- CSS Transitions.
- Hover Effects.
- Media Queries.
- Responsive Layout.

---

## 🔮 Future Enhancements

The application can be extended with additional functionality:

- 🌤️ 7-day weather forecast.
- 🕒 Hourly weather forecast.
- 📍 Current location weather using Geolocation API.
- 🌧️ Rain probability information.
- 🌅 Sunrise and sunset timings.
- 🌬️ Air quality information.
- 🌡️ Celsius and Fahrenheit conversion.
- ⭐ Favorite cities management.
- 🕘 Recent search history.
- 🌙 Dark and light theme.
- 📊 Weather charts and visualization.
- 🔐 Backend integration for secure API key management.

---

## 🎯 Learning Objectives

This project helps develop practical knowledge of:

- Frontend web development.
- HTML, CSS, and JavaScript integration.
- Working with third-party APIs.
- Fetching and processing JSON data.
- Asynchronous JavaScript programming.
- DOM manipulation and event handling.
- Error handling in API requests.
- Responsive web application development.

---

## 👨‍💻 Author

**Aasif Khan**

- GitHub Profile: [@aasifkhancse](https://github.com/aasifkhancse)
- Project Repository: [Weather-Forecast-Web](https://github.com/aasifkhancse/Weather-Forecast-Web)

---

## 📜 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ star on GitHub. Your support is appreciated!
