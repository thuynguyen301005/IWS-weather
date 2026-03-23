/* eslint-disable react-prop-types */
import humidIcon from "../../assets/icons/icons8-humidity-50.png";
import windIcon from "../../assets/icons/icons8-wind-50.png";
import visibilityIcon from "../../assets/icons/icons8-visibility-50.png";
import pressureIcon from "../../assets/icons/icons8-pressure-50.png";
import airQualityIcon from "../../assets/icons/icons8-air-quality-24.png"; // Đổi tên icon
import snowIcon from "../../assets/icons/icons8-snow-50.png";
import rainIcon from "../../assets/icons/icons8-rain-50.png";

import "../../assets/styles/CurrentWeatherContainer.css";
import { humidityPredict } from "../../services/HumidityPredict";
import { windDirect } from "../../services/WindPredict";
import { pressureLevel } from "../../services/PressurePredict";
import { visibilityLevel } from "../../services/VisibilityPredict";
import { rainLevel } from "../../services/PrecipitionPredict";
import { snowLevel } from "../../services/PrecipitionPredict";

// Hàm đánh giá chất lượng không khí dựa trên chỉ số AQI thực tế
const getAirQualityLevel = (aqi) => {
  // AQI (Air Quality Index) thường từ 0-500
  if (!aqi && aqi !== 0) return { text: "No data", className: "no-data" };

  if (aqi <= 50) return { text: "Good", className: "good" };
  if (aqi <= 100) return { text: "Moderate", className: "moderate" };
  if (aqi <= 150)
    return { text: "Unhealthy for Sensitive Groups", className: "poor" };
  if (aqi <= 200) return { text: "Unhealthy", className: "poor" };
  if (aqi <= 300) return { text: "Very Unhealthy", className: "extreme" };
  return { text: "Hazardous", className: "extreme" };
};

// Hàm lấy mô tả chi tiết cho AQI
const getAirQualityDescription = (aqi) => {
  if (!aqi && aqi !== 0) return "No data";
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for sensitive";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very unhealthy";
  return "Hazardous";
};

export const CurrentWeatherContainer = ({
  unit,
  currentTemp,
  mainDescription,
  icon,
  description,
  humidity,
  wind,
  visibility,
  pressure,
  address,
  feelLike,
  windDeg,
  rain,
  snow,
  windUnit,
  aqi, // Nhận chỉ số AQI thực tế từ props
}) => {
  const iconUrl = `http://openweathermap.org/img/wn/${icon}@2x.png`;

  // Lấy thông tin thời gian chi tiết
  const now = new Date();
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayOfWeek = days[now.getDay()];
  const month = months[now.getMonth()];
  const date = now.getDate();
  const year = now.getFullYear();

  const currentTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  // Chỉ xử lý air quality nếu có dữ liệu aqi
  const airQuality =
    aqi !== undefined
      ? getAirQualityLevel(aqi)
      : { text: "No data", className: "no-data" };
  const airQualityDesc =
    aqi !== undefined
      ? getAirQualityDescription(aqi)
      : "Air quality data unavailable";

  return (
    <div className="current-weather-wrapper">
      {/* Box trái: Weather Overview với thứ ngày tháng */}
      <div className="weather-overview-box">
        <div className="weather-overview">
          <h1>{address}</h1>

          <div className="date-time">
            <div className="day-of-week">{dayOfWeek}</div>
            <div className="full-date">
              {month} {date}, {year}
            </div>
            <div className="current-time">{currentTime}</div>
          </div>

          <img src={iconUrl} alt="weather icon" />
          <p className="temperature">
            {currentTemp} {unit}
          </p>
          <h3 className="description">{mainDescription}</h3>
          <div className="sub-description">{description}</div>
        </div>
      </div>

      {/* Box phải: 6 ô dữ liệu pro hơn */}
      <div className="weather-highlights-box">
        {/* Air Quality - với dữ liệu thực tế */}
        <div className="small-container">
          <div className="header-container">
            <img
              src={airQualityIcon}
              alt="air quality"
              className="icon-picture"
            />
            <p>Air Quality</p>
          </div>
          <p className="weather-value">{aqi !== undefined ? aqi : "--"}</p>
          <p className={`weather-status ${airQuality.className}`}>
            {airQuality.text}
          </p>
          <p
            className={`weather-status ${airQuality.className}`}
            style={{ fontSize: "0.7rem", marginTop: "2px" }}
          >
            {airQualityDesc}
          </p>
        </div>

        {/* Rain/Snow */}
        <div className="small-container">
          {rain ? (
            <>
              <div className="header-container">
                <img src={rainIcon} alt="rain" className="icon-picture" />
                <p>Rain</p>
              </div>
              <p className="weather-value">{rain} mm</p>
              <p className={`weather-status ${rainLevel(rain).className}`}>
                {rainLevel(rain).level}
              </p>
            </>
          ) : snow ? (
            <>
              <div className="header-container">
                <img src={snowIcon} alt="snow" className="icon-picture" />
                <p>Snow</p>
              </div>
              <p className="weather-value">{snow} mm</p>
              <p className={`weather-status ${snowLevel(snow).className}`}>
                {snowLevel(snow).level}
              </p>
            </>
          ) : (
            <>
              <div className="header-container">
                <img src={rainIcon} alt="rain" className="icon-picture" />
                <p>Precipitation</p>
              </div>
              <p className="weather-value">0 mm</p>
              <p className="weather-status">No precipitation</p>
            </>
          )}
        </div>

        {/* Humidity */}
        <div className="small-container">
          <div className="header-container">
            <img src={humidIcon} alt="humidity" className="icon-picture" />
            <p>Humidity</p>
          </div>
          <p className="weather-value">{humidity}%</p>
          <p
            className={`weather-status ${humidityPredict(humidity).className}`}
          >
            {humidityPredict(humidity).level}
          </p>
        </div>

        {/* Wind */}
        <div className="small-container">
          <div className="header-container">
            <img src={windIcon} alt="wind" className="icon-picture" />
            <p>Wind</p>
          </div>
          <p className="weather-value">
            {wind} {windUnit}
          </p>
          <p className="weather-status">{windDirect(windDeg)}</p>
        </div>

        {/* Pressure */}
        <div className="small-container">
          <div className="header-container">
            <img src={pressureIcon} alt="pressure" className="icon-picture" />
            <p>Pressure</p>
          </div>
          <p className="weather-value">{pressure} hPa</p>
          <p className={`weather-status ${pressureLevel(pressure).className}`}>
            {pressureLevel(pressure).level}
          </p>
        </div>

        {/* Visibility */}
        <div className="small-container">
          <div className="header-container">
            <img
              src={visibilityIcon}
              alt="visibility"
              className="icon-picture"
            />
            <p>Visibility</p>
          </div>
          <p className="weather-value">{(visibility / 1000).toFixed(1)} km</p>
          <p
            className={`weather-status ${visibilityLevel(visibility).className}`}
          >
            {visibilityLevel(visibility).level}
          </p>
        </div>
      </div>
    </div>
  );
};
