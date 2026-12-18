const API_KEY = "YOUR_WEATHERAPI_KEY";

const cityInput = document.getElementById("city");
const searchButton = document.getElementById("search");
const message = document.getElementById("message");

async function getData(city) {
  
  const url = new URL(
    "https://api.weatherapi.com/v1/current.json"
  );
  
  url.search = new URLSearchParams({
    key: API_KEY,
    q: city,
    aqi: "yes"
  });
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error("City not found or API request failed.");
  }
  
  return await response.json();
}

async function search() {
  
  const city = cityInput.value.trim();
  
  if (!city) {
    message.innerText = "Please enter a city name.";
    return;
  }
  
  searchButton.disabled = true;
  searchButton.innerText = "Loading...";
  message.innerText = "";
  
  try {
    
    const data = await getData(city);
    
    const location = data.location;
    const current = data.current;
    
    // Location Information
    document.getElementById("name").innerText =
      location.name;
    
    document.getElementById("region").innerText =
      location.region || "N/A";
    
    document.getElementById("country").innerText =
      location.country;
    
    document.getElementById("localtime").innerText =
      location.localtime;
    
    document.getElementById("tz_id").innerText =
      location.tz_id;
    
    // Weather Information
    document.getElementById("temp").innerText =
      current.temp_c;
    
    document.getElementById("condition").innerText =
      current.condition.text;
    
    document.getElementById("weatherIcon").src =
      "https:" + current.condition.icon;
    
    document.getElementById("feelslike").innerText =
      current.feelslike_c;
    
    document.getElementById("humidity").innerText =
      current.humidity;
    
    document.getElementById("wind").innerText =
      current.wind_kph;
    
  } catch (error) {
    
    message.innerText = error.message;
    
  } finally {
    
    searchButton.disabled = false;
    searchButton.innerText = "Search";
    
  }
}

// Search Button
searchButton.addEventListener("click", search);

// Enter Key
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    search();
  }
});