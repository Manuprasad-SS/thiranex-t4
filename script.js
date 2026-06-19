const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();

        if (city !== "") {
            getWeather(city);
        }
    }
});

async function getWeather(city) {

    const cityElement = document.getElementById("city");
    const tempElement = document.getElementById("temp");
    const humidityElement = document.getElementById("humidity");
    const windElement = document.getElementById("wind");
    const conditionElement = document.getElementById("condition");
    const errorElement = document.getElementById("error");
    const weatherIcon = document.querySelector(".weather-icon");

    try {

        errorElement.innerText = "";
        cityElement.innerText = "Loading...";
        tempElement.innerText = "--";
        humidityElement.innerText = "--";
        windElement.innerText = "--";
        conditionElement.innerText = "--";

        const response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        if (!response.ok) {
            throw new Error("Weather data not available");
        }

        const data = await response.json();

        const current = data.current_condition[0];

        const temperature = current.temp_C;
        const humidity = current.humidity;
        const wind = current.windspeedKmph;
        const condition = current.weatherDesc[0].value;

        cityElement.innerText =
            city.charAt(0).toUpperCase() + city.slice(1);

        tempElement.innerText = temperature + " °C";
        humidityElement.innerText = humidity + " %";
        windElement.innerText = wind + " km/h";
        conditionElement.innerText = condition;

        const weatherText = condition.toLowerCase();

        if (weatherText.includes("sun")) {
            weatherIcon.innerHTML = "☀️";
        }
        else if (weatherText.includes("cloud")) {
            weatherIcon.innerHTML = "☁️";
        }
        else if (weatherText.includes("rain")) {
            weatherIcon.innerHTML = "🌧️";
        }
        else if (weatherText.includes("storm")) {
            weatherIcon.innerHTML = "⛈️";
        }
        else if (weatherText.includes("snow")) {
            weatherIcon.innerHTML = "❄️";
        }
        else if (weatherText.includes("fog")) {
            weatherIcon.innerHTML = "🌫️";
        }
        else {
            weatherIcon.innerHTML = "🌤️";
        }

    }
    catch (error) {

        cityElement.innerText = "City Not Found";
        tempElement.innerText = "--";
        humidityElement.innerText = "--";
        windElement.innerText = "--";
        conditionElement.innerText = "--";

        weatherIcon.innerHTML = "❌";

        errorElement.innerText =
            "Unable to fetch weather data. Please try again.";

        console.error(error);
    }
}

window.onload = () => {
    getWeather("Madurai");
};