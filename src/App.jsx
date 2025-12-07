import React, { useEffect, useState } from "react";
import axios from "axios";
import Searchbox from "./component/SearchBox";
import Forecast from "./component/ForeCas";
import ThemeToggle from "./component/ThemeToggle";
import ErrorToast from "./component/ErrorToast";
import WeatherCard from "./component/weatherCard";


export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecastList, setForecastList] = useState([]);
  const [error, setError] = useState("");
  const [bgClass, setBgClass] = useState("from-blue-400 via-blue-600 to-cyan-500");

  const showError = (msg) => {
    setError(msg);
    setTimeout(() => setError(""), 4000);
  };

  const weatherToBg = (main) => {
    switch (main.toLowerCase()) {
      case "clouds": return "from-gray-400 via-gray-600 to-gray-600";
      case "rain": return "from-blue-700 via-blue-800 to-gray-700";
      case "clear": return "from-yellow-400 via-orange-500 to-red-500";
      default: return "from-blue-400 via-blue-600 to-cyan-500";
    }
  };

    const API_KEY = "cc7482a3c3947ae8861c62f9ce175ded"
  const fetchByCity = async (city) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const r = await axios.get(url);
      setWeather(r.data);
      setBgClass(weatherToBg(r.data.weather[0].main));
      await fetchForecastByCoords(r.data.coord.lat, r.data.coord.lon);
    } catch (err) {
      console.error(err);
      showError("City not found or API error");
      setWeather(null);
      setForecastList([]);
    }
  };

  const fetchForecastByCoords = async (lat, lon) => {
    try {
      const url2 = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      const res = await axios.get(url2);
      const grouped = {};
      res.data.list.forEach((it) => {
        const date = it.dt_txt.split(" ")[0];
        if (!grouped[date]) grouped[date] = [];
        grouped[date].push(it);
      });
      const processed = Object.keys(grouped).map((date) => {
        const entries = grouped[date];
        let pick = entries.find(e => e.dt_txt.includes("12:00:00")) || entries[0];
        return {
          date,
          icon: pick.weather[0].icon,
          temp: pick.main.temp,
          desc: pick.weather[0].description,
        };
      });
      setForecastList(processed.slice(0, 5));
    } catch (err) {
      console.error(err);
      setForecastList([]);
    }
  };

  const usemylocation = () => {
    if (!navigator.geolocation) {
      showError("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
        const r = await axios.get(url);
        setWeather(r.data);
        setBgClass(weatherToBg(r.data.weather[0].main));
        await fetchForecastByCoords(latitude, longitude);
      } catch (err) {
        console.error(err);
        showError("Unable to fetch weather for location");
      }
    }, (err) => {
      showError("Location permission denied");
    }, { timeout: 10000 });
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-start py-8 px-4 bg-gradient-to-r ${bgClass} transition-all duration-700`}>
      <ThemeToggle />
      <h1 className="text-4xl font-bold text-white">Weather App</h1>
      <Searchbox onSearch={fetchByCity} onUseLocation={usemylocation} />
      <div className="w-full max-w-xl mt-4">
        {weather ? (
          <>
            <WeatherCard data={weather} />
            <Forecast list={forecastList} />
          </>
        ) : (
          <div className="mt-8 text-white/90 text-center">
            <p>Search a city or use location to see weather</p>
          </div>
        )}
      </div>
      <ErrorToast message={error} onClose={() => setError("")} />
      <footer className="mt-8 text-white/80 text-xs">
        Data from OpenWeatherMap
      </footer>
    </div>
  );
}
