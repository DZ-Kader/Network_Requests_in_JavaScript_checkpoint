const apiKey = "API_KEY";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;

  getWeather(city);
});

async function getWeather(city) {

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (data.cod === "404") {
      alert("City not found");
      return;
    }

    document.getElementById("cityName").innerText = data.name;

    document.getElementById(
      "temperature"
    ).innerText = `Temperature: ${data.main.temp}°C`;

    document.getElementById(
      "description"
    ).innerText = `Weather: ${data.weather[0].description}`;

    document.getElementById(
      "humidity"
    ).innerText = `Humidity: ${data.main.humidity}%`;

  } catch (error) {

    console.log(error);

    alert("Something went wrong");

  }
}