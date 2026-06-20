import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setcity] = useState("");
  const [weather, setweather] = useState("");
  const [temp, settemp] = useState("");
  const [desc, setdesc] = useState("");
  const [showResult, setShowResult] = useState(false);

  function handleCity(evt) {
    setcity(evt.target.value);
  }

  function getWeather() {
    axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0efe0b956e513b1217ad609add553e0e`
    )
      .then(function (success) {
        setweather(success.data.weather[0].main);
        setdesc(success.data.weather[0].description);
        settemp(success.data.main.temp);
        setShowResult(true);
      })
      .catch(function () {
        alert("City not found!");
      });
  }

  return (
    <div className="four">
      <h2>⛅ Weather Radar</h2>
      <p>I can give you a weather report about your city!</p>

      <input
        onChange={handleCity}
        type="text"
        placeholder="Enter your City Name"
      />
      <button onClick={getWeather}>Get Report</button>

      {showResult && (
        <div className="five">
          <h2>☁ Weather: {weather}</h2>
          <h2>🌡️ Temperature: {temp}°C</h2>
          <h2>📑 Description: {desc}</h2>
        </div>
      )}
    </div>
  );
}

export default Weather;