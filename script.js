const weatherData = [
  { city: "New York", temperature: 16, humidity: 70, windSpeed: 7 },
  { city: "London", temperature: 12, humidity: 80, windSpeed: 5 },
  { city: "Tokyo", temperature: 22, humidity: 60, windSpeed: 4 },
  { city: "Sydney", temperature: 25, humidity: 50, windSpeed: 6 },
  { city: "Paris", temperature: 15, humidity: 65, windSpeed: 5 },
  { city: "Berlin", temperature: 14, humidity: 60, windSpeed: 6 },
  { city: "Moscow", temperature: 5, humidity: 75, windSpeed: 10 },
  { city: "Toronto", temperature: 17, humidity: 55, windSpeed: 8 },
  { city: "Rio de Janeiro", temperature: 26, humidity: 85, windSpeed: 7 },
  { city: "Beijing", temperature: 20, humidity: 40, windSpeed: 3 },
  { city: "Mumbai", temperature: 30, humidity: 70, windSpeed: 5 },
  { city: "Los Angeles", temperature: 19, humidity: 65, windSpeed: 4 },
  { city: "Cape Town", temperature: 18, humidity: 60, windSpeed: 6 },
  { city: "Rome", temperature: 21, humidity: 55, windSpeed: 3 },
  { city: "Bangkok", temperature: 33, humidity: 75, windSpeed: 2 },
  { city: "Istanbul", temperature: 20, humidity: 60, windSpeed: 4 },
  { city: "Lagos", temperature: 29, humidity: 80, windSpeed: 3 },
  { city: "Buenos Aires", temperature: 23, humidity: 70, windSpeed: 5 },
  { city: "Chicago", temperature: 10, humidity: 65, windSpeed: 7 },
  { city: "Shanghai", temperature: 19, humidity: 80, windSpeed: 6 },
];

// Exercise 01: Display current weather

function fetchWeather(city) {
  return weatherData.find(
    (weather) => weather.city.toLowerCase() === city.toLowerCase()
  );
}

function displayCurrentWeather(data) {
  const weatherDisplay = document.querySelector("#weatherDisplay");
  const weather = fetchWeather(data);

  if (weather) {
    weatherDisplay.innerHTML = `
      <h3>Current Weather for ${weather.city}</h3>
      <p>Temperature: ${weather.temperature}°C</p>
      <p>Humidity: ${weather.humidity}%</p>
      <p>Wind Speed: ${weather.windSpeed} m/s</p>
    `;
  } else {
    alert("Please try again. Cannot find the city");
  }
}

function searchWeather() {
  const cityInput = document.querySelector("#cityName").value.trim();

  console.log("User searched for:", cityInput);

  if (!cityInput) {
    alert("Please enter a city name");
    return;
  }

  // localStorage.removeItem("recentSearches");

  document.querySelector("#weatherDisplay").innerHTML = "";

  displayCurrentWeather(cityInput);
  displayForecast(cityInput);
  saveRecentSearch(cityInput);
}

// Exercise 02: Fetch and display 5-day forecast

function fetchForecast(city) {
  console.log(`Fetching forecast for: ${city}`);
  const weather = fetchWeather(city);
  if (!weather) {
    return null;
  }
  let forecast = [];
  for (let i = 0; i < 5; i++) {
    forecast.push({
      day: i + 1,
      temperature: weather.temperature + (i + 1),
    });
  }
  console.log(` Forecast for ${city}:`, forecast);
  return forecast;
}

function displayForecast(data) {
  console.log(`Displaying forecast for: ${data}`);
  const forecastDisplay = document.querySelector("#weatherDisplay");
  const forecast = fetchForecast(data);

  if (!forecast) {
    alert("City not found for forecast.");
    return;
  }

  let forecastHTML = `<h3>5-Day Forecast for ${data}</h3>`;

  forecast.forEach((day) => {
    forecastHTML += `
      <p>Day ${day.day}: Temperature: ${day.temperature}°C</p>  
    `;
  });

  forecastDisplay.innerHTML += forecastHTML;
  console.log(`Forecast displayed for ${data}`);
}

// Exercise 03: Save recent searches to local storage
function saveRecentSearch(city) {
  console.log("Saving search:", city);

  let recentSearches = localStorage.getItem("recentSearches");

  if (!recentSearches) {
    recentSearches = city;
  } else {
    let searchesArray = recentSearches.split(",");

    if (!searchesArray.includes(city)) {
      searchesArray.push(city);
    }

    recentSearches = searchesArray.join(",");
  }

  localStorage.setItem("recentSearches", recentSearches);
  console.log("Updated recent searches:", recentSearches);

  displayRecentSearches();
}

function displayRecentSearches() {
  console.log("Displaying recent searches...");

  let historyContainer = document.getElementById("recentSearches");

  if (!historyContainer) {
    historyContainer = document.createElement("div");
    historyContainer.id = "recentSearches";
    historyContainer.classList.add("card", "p-3", "shadow-sm", "mt-3");
    document.body.appendChild(historyContainer);
  }

  historyContainer.innerHTML = "";

  let recentSearches = localStorage.getItem("recentSearches");
  if (!recentSearches) return;

  let searchesArray = recentSearches.split(",");

  let searchList = "<ul class='list-group'>";
  searchesArray.forEach((city) => {
    searchList += `<li class="list-group-item list-group-item-action search-item" style="cursor: pointer;">${city}</li>`;
  });
  searchList += "</ul>";

  historyContainer.innerHTML = searchList;

  //Exercise 04: Add click event to search items
  document.querySelectorAll(".search-item").forEach((item) => {
    item.addEventListener("click", function () {
      document.querySelector("#cityName").value = this.textContent;
      searchWeather();
    });
  });
}

window.onload = function () {
  displayRecentSearches();
  document
    .getElementById("searchButton")
    .addEventListener("click", searchWeather);
};
