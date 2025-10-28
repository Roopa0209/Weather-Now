import React, { useEffect, useState } from 'react';
import './App.css';

import clouds from './assets/clouds.mp4';
import drizzle from './assets/drizzle.mp4';
import rain from './assets/rainy.mp4';
import snow from './assets/snow.mp4';
import thunderstorm from './assets/thunderstorm.mp4';
import mist from './assets/mist.mp4';

import searchIcon from './assets/searchIcon.png';
import searchCity from './assets/searchCity.png';


import humidityIcon from './assets/humidity.png';
import windIcon from './assets/wind.png';

const App = () => {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");

  const api = {
    baseUrl: "https://api.openweathermap.org/data/2.5/weather",
    key: "a67532da5c1f94cb987e3381ee461fad"
  };

  useEffect(() => {
    if (!city) return;

    fetch(`${api.baseUrl}?q=${city}&appid=${api.key}&units=metric`)
      .then(res => res.json())
      .then(d => {
        setData(d);
      })
      .catch(err => console.log(err));
  }, [city]);

  const getBackground = () => {
    if (!data?.weather?.[0]?.main) return clouds;
    const main = data.weather[0].main.toLowerCase();

    if (main.includes("clear")) return clouds;
    if (main.includes("cloud")) return clouds;
    if (main.includes("rain")) return rain;
    if (main.includes("drizzle")) return drizzle;
    if (main.includes("snow")) return snow;
    if (main.includes("thunder")) return thunderstorm;
    if (main.includes("mist") || main.includes("fog") || main.includes("haze")) return mist;

    return clouds;
  };

  return (
    <div className="app">
      <div className="background">
        <video className="bg-media" src={getBackground()} autoPlay loop muted />
      </div>

      <div className="weather-card">
        <div className="searchbar">
          <input
            type="text"
            placeholder="Search City"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setCity(search.trim());
            }}
          />
          <img
            src={searchIcon}
            alt="Search"
            className="search-icon"
            onClick={() => setCity(search.trim())}
            style={{ cursor: 'pointer' }}
          />
        </div>

        {!city && !data && (
          <div className="placeholder">
            <img src={searchCity} alt="Search Prompt" className="placeholder-img" />
            <p>Enter a city to see its weather</p>
          </div>
        )}

        {data?.cod === 200 ? (
          <>
           
            <h2 className="city">
              {data.name}, {data.sys?.country}
            </h2>

            <p className="latlong">
              📍 Lat: {data.coord?.lat?.toFixed(2)}, Lon: {data.coord?.lon?.toFixed(2)}
            </p>

            <p className="temp">{Math.round(data.main.temp)}°C</p>
            <p className="condition">{data.weather[0].main}</p>
            <p className="description">{data.weather[0].description}</p>

            <div className="weather-info">
              <div className="col">
                <img src={humidityIcon} alt="Humidity" className="icon" />
                <div>
                  <p>{data.main.humidity}%</p>
                  <span>Humidity</span>
                </div>
              </div>
              <div className="col">
                <img src={windIcon} alt="Wind Speed" className="icon" />
                <div>
                  <p>{data.wind.speed} m/s</p>
                  <span>Wind Speed</span>
                </div>
              </div>
            </div>
          </>
        ) : city ? (
          <p className="error">City not found</p>
        ) : null}
      </div>
    </div>
  );
};

export default App;
