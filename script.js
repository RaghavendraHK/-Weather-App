const apiKey = "cd6166affab71b7113ee70f4963fae56"; // Replace with your OpenWeatherMap API key

function getWeather() {
    const city = document.getElementById("city").value.trim();
    const button = document.querySelector("button");

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    button.disabled = true;
    button.innerText = "Loading...";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found! Please check the spelling.");
            }
            return response.json();
        })
        .then(data => {
            if (data.cod !== 200 && data.cod !== "200") {
                throw new Error("City not found! Please check the spelling.");
            }

            document.getElementById("location").innerText =
                `${data.name}, ${data.sys.country}`;

            document.getElementById("temperature").innerText =
                `🌡️ Temperature: ${data.main.temp} °C`;

            document.getElementById("description").innerText =
                `☁️ Weather: ${data.weather[0].description}`;

            document.getElementById("humidity").innerText =
                `💧 Humidity: ${data.main.humidity}%`;

            document.getElementById("wind").innerText =
                `💨 Wind Speed: ${data.wind.speed} m/s`;

            document.getElementById("city").value = "";
        })
        .catch(error => {
            document.getElementById("location").innerText = "";
            document.getElementById("temperature").innerText = "";
            document.getElementById("description").innerText = error.message;
            document.getElementById("humidity").innerText = "";
            document.getElementById("wind").innerText = "";
        })
        .finally(() => {
            button.disabled = false;
            button.innerText = "Get Weather";
        });
}
