const apiKey = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap API key

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            alert("City not found");
            return;
        }

        document.getElementById("weatherCard").style.display = "block";
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText =
            `🌡 Temperature: ${data.main.temp} °C`;
        document.getElementById("humidity").innerText =
            `💧 Humidity: ${data.main.humidity}%`;

        const icon = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;

    } catch (error) {
        console.error(error);
        alert("Error fetching weather data");
    }
}