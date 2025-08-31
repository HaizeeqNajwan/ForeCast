const weatherIcons = {
    clear: "☀️",
    pcloudy: "⛅",
    cloudy: "☁️",
    humid: "💧",
    lightrain: "🌦️",
    oshower: "🌧️",
    ishower: "🌧️",
    rain: "🌧️",
    snow: "❄️",
    ts: "⛈️",
    tsrain: "⛈️"
  };
  
  document.getElementById("getForecast").addEventListener("click", async () => {
    const cityCoords = document.getElementById("city").value.split(",");
    const lat = cityCoords[0];
    const lon = cityCoords[1];
  
    const url = `https://www.7timer.info/bin/api.pl?lon=${lon}&lat=${lat}&product=civil&output=json`;
  
    try {
      const response = await fetch(url);
      const data = await response.json();
  
      displayForecast(data.dataseries);
    } catch (error) {
      console.error("Error fetching forecast:", error);
    }
  });
  
  function displayForecast(series) {
    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";
  
    series.slice(0, 7).forEach((day, index) => {
      const icon = weatherIcons[day.weather] || "🌍";
  
      const card = document.createElement("div");
      card.className = "day-card";
  
      card.innerHTML = `
        <h3>Day ${index + 1}</h3>
        <div class="weather-icon">${icon}</div>
        <p><strong>Temp:</strong> ${day.temp2m}°C</p>
        <p><strong>Weather:</strong> ${day.weather}</p>
        <p><strong>Wind:</strong> ${day.wind10m.direction} at ${day.wind10m.speed} m/s</p>
      `;
  
      forecastDiv.appendChild(card);
    });
  }
  