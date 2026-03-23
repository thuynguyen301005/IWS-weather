/* eslint-disable react-hooks/exhaustive-deps */
import "bootstrap/dist/css/bootstrap.css";
import { useEffect, useState, useContext, useRef, useCallback } from "react";
import axios from "axios";
import { useError } from "./context/ErrorContext";
import { WeatherContext } from "./context/WeatherContext";
import ErrorPopup from "./components/ErrorPopup";
import ForecastDayDetails from "./components/ForecastDayDetails";
import Map from "./components/Map";
import { getDataByDay } from "../services/GatherWeatherInfo";
import { TimeConverter } from "../utils/TimeConverter";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Chart } from "react-chartjs-2";
import "../assets/styles/HomePage.css";
import "../assets/styles/Header.css";
import weatherIcon from "../assets/icons/weather-forecast.png";
import gearIcon from "../assets/icons/icons8-gear-48.png";
import sunriseIcon from "../assets/icons/icons8-sun-64.png";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const OWM = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;
const fmt12 = (ts) =>
  ts
    ? new Date(ts * 1000).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : "--:--";

const uvInfo = (v) => {
  if (v == null) return { badge: "N/A", color: "var(--w3)" };
  if (v <= 2) return { badge: "Low", color: "#66bb6a" };
  if (v <= 5) return { badge: "Moderate", color: "#ffc107" };
  if (v <= 7) return { badge: "High", color: "#fb8c00" };
  if (v <= 10) return { badge: "Very High", color: "#ef5350" };
  return { badge: "Extreme", color: "#ce93d8" };
};

/* ── SVG Icons ── */
const IcoWind = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
  </svg>
);
const IcoPressure = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </svg>
);
const IcoHumid = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M12 2C6 12 6 17 12 22c6-5 6-10 0-20z" />
  </svg>
);
const IcoRain = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
    <path d="M16 14v2M8 14v2M12 16v4" />
  </svg>
);
const IcoDrop = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="rgba(79,195,247,.8)">
    <path d="M12 2C6 12 6 17 12 22c6-5 6-10 0-20z" />
  </svg>
);


/*  HEADER */


const Header = ({
  onSearch,
  metrics,
  setMetrics,
  recentSearches,
  unit,
  onUnitToggle,
  loading,
}) => {
  const [val, setVal] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  const submit = (e) => {
    e?.preventDefault?.();
    const q = val.trim();
    if (!q || loading) return;
    onSearch(q);
  };

  const pickRecent = (s) => {
    setVal(s);
    onSearch(s);
    setOpen(false);
  };

  return (
    <>
      <header className="wt-header">
        <div className="wt-brand">
          <img src={weatherIcon} className="wt-brand-icon" alt="" />
          <span className="wt-brand-name">Weather App</span>      
        </div>

        <form className="wt-search-form" onSubmit={submit}>
          <input
            ref={inputRef}
            className="wt-search-input"     // search input 
            placeholder="Search your location…"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="wt-search-btn" disabled={loading}>  
            {loading ? "…" : "Search"}
          </button>
        </form>


        <div
          className="wt-unit-toggle"     // thay đổi nhiệt độ 
          onClick={!loading ? onUnitToggle : undefined}
        >
          <span className={unit === "°F" ? "active" : ""}>F°</span>
          <span className="sep">|</span>
          <span className={unit !== "°F" ? "active" : ""}>C°</span>
          
        </div>

        <button className="wt-gear-btn" onClick={() => setOpen(true)}>   
          <img src={gearIcon} className="wt-gear-img" alt="" />
        </button>
      </header>

      <div className={`wt-sidenav ${open ? "open" : ""}`}>
        <div className="wt-sidenav-inner">
          <button className="wt-close-btn" onClick={() => setOpen(false)}>
            ×
          </button>
          <p className="wt-nav-heading">Settings</p>
          <label className="wt-nav-label">Units system</label>
          <select
            className="wt-nav-select"
            value={metrics}
            onChange={(e) => setMetrics(e.target.value)}
          >
            <option value="metric">Metric (°C, m/s)</option>
            <option value="imperial">Imperial (°F, mph)</option>
            <option value="standard">Standard (K, m/s)</option>
          </select>

          {recentSearches?.length > 0 && (
            <div className="wt-recent">   
              <label className="wt-nav-label">Recent Searches</label>  
              <ul className="wt-recent-list">
                {recentSearches.map((s, i) => (
                  <li
                    key={i}
                    className="wt-recent-item"
                    onClick={() => pickRecent(s)}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {open && <div className="wt-overlay" onClick={() => setOpen(false)} />}
    </>
  );
};

/*  ROW 1 LEFT — Main weather card */   
const CardMain = ({ data, unit, name }) => {
  const now = new Date();
  const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const MONTHS = [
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
  return (
    <div className="hp-glass card-main">
      <div className="cm-top">
        <div className="cm-topleft">
          <div className="cm-day">{DAYS[now.getDay()]}</div>
          <span className="cm-badge pulse-animation">Recently Updated</span>
          <div className="cm-date">
            {now.getDate()} {MONTHS[now.getMonth()]}, {now.getFullYear()}
          </div>
          <div className="cm-loc">{name}</div>
        </div>
        <img
          className="cm-icon float-animation"
          src={OWM(data.weather[0].icon)}
          alt=""
        />
      </div>
      <div className="cm-bottom">
        <div className="cm-bleft">
          <div className="cm-temp">
            {data.main.temp.toFixed(1)}
            <sup className="cm-unit">{unit}</sup>
          </div>
          <div className="cm-feels">
            Feels like
            <br />
            <strong>{data.main.feels_like.toFixed(0)}°</strong>
          </div>
        </div>
        <div className="cm-bright">
          <div className="cm-desc">{data.weather[0].main}</div>
          <div className="cm-hilo">
            High: {data.main.temp_max.toFixed(0)} &nbsp; Low:{" "}
            {data.main.temp_min.toFixed(0)}
          </div>
        </div>
      </div>
    </div>
  );
};


/* ROW 1 RIGHT — Forecast card  */

// dự báo theo giờ 
const CardForecast = ({ forecast, timezone, unit, windUnit }) => {
  const [view, setView] = useState("hourly");
  const [active, setActive] = useState(0);
  const { selectedDay, setSelectedDay } = useContext(WeatherContext);

  const items = forecast.list.slice(0, 4).map((item, i) => ({
    time: i === 0 ? "Now" : TimeConverter(item.dt, timezone).substring(11, 16),
    icon: item.weather[0].icon,
    desc: item.weather[0].main,
    temp: item.main.temp.toFixed(0),
    precip: Math.round((item.pop || 0) * 100),
  }));

  const allDays = getDataByDay(forecast.list, timezone);
  const next7Days = allDays.slice(1, 8);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dName = (i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return d.toLocaleString("default", { weekday: "short" });
  };
  const formatDate = (i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return `${d.getDate()} ${d.toLocaleString("default", { month: "short" })}`;
  };

  return (
    <>
      <div className="hp-glass card-hourly">
        <div className="ch-header">
          <div className="cf-toggle">
            <button
              className={`cf-btn ${view === "hourly" ? "cf-active" : ""}`}
              onClick={() => setView("hourly")}
            >
              Hourly
            </button>
            <button
              className={`cf-btn ${view === "7day" ? "cf-active" : ""}`}
              onClick={() => setView("7day")}
            >
              5 Days
            </button>
          </div>
        </div>

        {view === "hourly" && (
          <>
            <div className="ch-cards">
              {items.map((h, i) => (
                <div
                  key={i}
                  className={`ch-card ${active === i ? "active" : ""} card-hover-animation`}
                  onClick={() => setActive(i)}
                >
                  <div className="ch-ctime">{h.time}</div>
                  <img className="ch-cicon" src={OWM(h.icon)} alt="" />
                  <div className="ch-ctemp">
                    {h.temp}°&nbsp;
                    <span className="ch-cunit">{unit.replace("°", "")}</span>
                  </div>
                  <div className="ch-cdesc">{h.desc}</div>
                  <div className="ch-cprecip">
                    <IcoDrop />
                    &nbsp;{h.precip}% <span>Precipitation</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {view === "7day" && (
          <div className="seven-inline-grid">
            {next7Days.map((item, i) => {
              const maxT = Math.max(...item.temperatures);
              const minT = Math.min(...item.temperatures);
              const icon = item.icons[Math.floor(item.icons.length / 2)];
              return (
                <div
                  key={i}
                  className="day-col card-hover-animation"
                  onClick={() => setSelectedDay(item)}
                >
                  <div className="day-name">{dName(i)}</div>
                  <div className="day-date">{formatDate(i)}</div>
                  <img
                    className="day-icon float-animation"
                    src={`https://openweathermap.org/img/wn/${icon}.png`}
                    alt=""
                  />
                  <div className="day-temp">{Math.round(maxT)}°</div>
                  <div className="day-tempmin">/{Math.round(minT)}°</div>
                  <div className="day-precip">
                    <IcoDrop />
                    &nbsp;45%
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedDay && (
        <ForecastDayDetails
          selectedDay={selectedDay}
          setSelectedDay={setSelectedDay}
          unit={unit}
          windUnit={windUnit}
        />
      )}
    </>
  );
};


/* ROW 2 */


const Row2 = ({ data, windUnit, uvIndex }) => {
  const uv = uvInfo(uvIndex);
  const rain = data.rain?.["1h"] ?? 0;
  const snow = data.snow?.["1h"] ?? 0;
  const diff = data.sys.sunset - data.sys.sunrise;
  const hh = Math.floor(diff / 3600);
  const mm = Math.floor((diff % 3600) / 60);

  const getSunPosition = () => {
    const now = Math.floor(Date.now() / 1000);
    if (now < data.sys.sunrise) return 0;
    if (now > data.sys.sunset) return 100;
    return (
      ((now - data.sys.sunrise) / (data.sys.sunset - data.sys.sunrise)) * 100
    );
  };
  const sunPosition = getSunPosition();

  const chips = [
    {
      Ico: IcoWind,
      val: `${data.wind.speed.toFixed(1)} ${windUnit}`,
      lbl: "Wind",
    },
    { Ico: IcoPressure, val: `${data.main.pressure} hPa`, lbl: "Pressure" },
    { Ico: IcoHumid, val: `${data.main.humidity}%`, lbl: "Humidity" },
    {
      Ico: IcoRain,
      val: `${rain > 0 ? rain : snow > 0 ? snow : 45}%`,
      lbl: "Precipitation",
    },
  ];

  const extras = [
    {
      lbl: "UV Index",
      dot: "#ffc107",
      val: uv.badge,
      valC: uv.color,
      icon: "🌞",
    },
    { lbl: "Outdoor", dot: "#66bb6a", val: "Go", valC: "#66bb6a", icon: "🏃" },
    {
      lbl: "Umbrella",
      dot: "#f5a623",
      val: "Need",
      valC: "#f5a623",
      icon: "☂️",
    },
    {
      lbl: "Cloth",
      dot: "#ffc107",
      val: "Medium",
      valC: "#ffc107",
      icon: "👔",
    },
  ];

  return (
    <div className="hp-row-2">
      <div className="hp-glass r2-stats">
        <div className="r2s-grid">
          {chips.map(({ Ico, val, lbl }, i) => (
            <div key={i} className="r2s-chip chip-hover-animation">
              <div className="r2s-ico">
                <Ico />
              </div>
              <div>
                <div className="r2s-val">{val}</div>
                <div className="r2s-lbl">{lbl}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hp-glass r2-sun">
        <div className="r2sun-row">
          <div>
            <div className="r2sun-lbl">Sunrise</div>
            <div className="r2sun-val">{fmt12(data.sys.sunrise)}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="r2sun-lbl">Sunset</div>
            <div className="r2sun-val">{fmt12(data.sys.sunset)}</div>
          </div>
        </div>
        <div
          className="sun-track"
          style={{ "--sun-position": `${sunPosition}%` }}
        >
          <img
            src={sunriseIcon}
            className="sun-track-icon"
            alt="sun"
            style={{ left: `calc(${sunPosition}% - 40px)` }}
          />
        </div>
        <div className="r2sun-dur">
          {hh} hr {mm} min
        </div>
      </div>

      <div className="hp-glass r2-extras">
        {extras.map((it, i) => (
          <div key={i} className="r2ex-row">
            <div className="r2ex-ico">{it.icon}</div>
            <span className="r2ex-lbl">{it.lbl}</span>
            <span className="r2ex-dot" style={{ background: it.dot }} />
            <span className="r2ex-val" style={{ color: it.valC }}>
              {it.val}
            </span>
          </div>
        ))}
      </div>

   <div className="hp-glass r2-ai">
  <div className="r2ai-title">Should I go Outside?</div>
  <div className="r2ai-meta">
    Temp: {data.main.temp.toFixed(0)}°C &nbsp;|&nbsp;{" "}
    {data.weather[0].main} &nbsp;|&nbsp; 
    Rain: {data.rain?.["1h"] ? `${data.rain["1h"]}mm` : data.snow?.["1h"] ? `${data.snow["1h"]}mm snow` : "0mm"}
  </div>
  <div className="r2ai-badge pulse-animation">
    {(() => {
      const rainAmount = data.rain?.["1h"] ?? 0;
      const snowAmount = data.snow?.["1h"] ?? 0;
      
      if (snowAmount > 0) {
        return <span>❄️ Snowing! Wear warm clothes and be careful</span>;
      } else if (rainAmount > 2) {
        return <span>☔ Heavy rain! Don't forget your umbrella 🌂</span>;
      } else if (rainAmount > 0) {
        return <span>🌂 Light rain, better bring an umbrella</span>;
      } else {
        return <span>☀️ Enjoy the nice weather!</span>;
      }
    })()}
  </div>
  <div className="r2ai-body">
    {(() => {
      const rainAmount = data.rain?.["1h"] ?? 0;
      const snowAmount = data.snow?.["1h"] ?? 0;
      const temp = data.main.temp;
      const weather = data.weather[0].main;
      
      if (snowAmount > 0) {
        return `Snowing with ${snowAmount}mm. Temperature ${temp.toFixed(0)}°C. Wear warm clothes and be careful when going out.`;
      } else if (rainAmount > 2) {
        return `Heavy rain (${rainAmount}mm) with ${weather.toLowerCase()} skies. It's best to stay indoors or carry a strong umbrella if you need to go out.`;
      } else if (rainAmount > 0) {
        return `Light rain (${rainAmount}mm) with ${weather.toLowerCase()} skies. Better bring an umbrella just in case.`;
      } else {
        return `No rain with ${weather.toLowerCase()} skies. Temperature ${temp.toFixed(0)}°C. Great weather to go out!`;
      }
    })()}
  </div>
</div>
    </div>
  );
};


/* ROW 3 — Chart + Map */


const Row3 = ({ forecast, timezone, unit, location }) => {
  const temps = [],
    times = [],
    precips = [];
  for (let i = 0; i < 10; i++) {
    const w = forecast.list[i];
    times.push(TimeConverter(w.dt, timezone).substring(11, 16));
    temps.push(w.main.temp);
    precips.push((w.rain?.["3h"] || 0) + (w.snow?.["3h"] || 0));
  }
  const cd = {
    labels: times,
    datasets: [
      {
        type: "bar",
        label: "Rain/Snow (mm)",
        data: precips,
        yAxisID: "yp",
        backgroundColor: "rgba(79,195,247,.35)",
        borderColor: "rgba(79,195,247,.8)",
        borderWidth: 1,
        borderRadius: 6,
        barThickness: 14,
      },
      {
        type: "line",
        label: `Temp (${unit})`,
        data: temps,
        yAxisID: "yt",
        borderColor: "#f5a623",
        backgroundColor: "rgba(245,166,35,.10)",
        tension: 0.4,
        borderWidth: 2.5,
        fill: true,
        pointBackgroundColor: "#f5a623",
        pointBorderColor: "#fff",
        pointRadius: 4,
        pointHoverRadius: 7,
      },
    ],
  };
  const opts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "rgba(255,255,255,.55)",
          font: { family: "Nunito", size: 13, weight: "700" },
          boxWidth: 12,
          padding: 16,
        },
      },
      tooltip: {
        mode: "index",
        intersect: false,
        backgroundColor: "rgba(8,24,42,.95)",
        borderColor: "rgba(255,255,255,.1)",
        borderWidth: 1,
        titleColor: "rgba(255,255,255,.7)",
        bodyColor: "#fff",
        padding: 10,
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(255,255,255,.05)" },
        ticks: {
          color: "rgba(255,255,255,.45)",
          font: { family: "Nunito", size: 13 },
        },
      },
      yt: {
        position: "left",
        grid: { color: "rgba(255,255,255,.05)" },
        ticks: {
          color: "rgba(255,255,255,.45)",
          font: { family: "Nunito", size: 13 },
        },
      },
      yp: {
        position: "right",
        beginAtZero: true,
        grid: { drawOnChartArea: false },
        ticks: {
          color: "rgba(255,255,255,.45)",
          font: { family: "Nunito", size: 13 },
        },
      },
    },
  };
  return (
    <div className="hp-row-3">
      <div className="hp-glass chart-card">
        <p className="hp-label">Temperature &amp; Precipitation</p>
        <div className="chart-wrap">
          <Chart type="bar" data={cd} options={opts} />
        </div>
      </div>
      <div className="hp-glass map-card">
        <p className="hp-label">Map</p>
        <div className="map-inner">
          <Map lat={location.lat} lon={location.lon} />
        </div>
      </div>
    </div>
  );
};

/* WELCOME */
const Welcome = () => {
  const tips = [
    "The highest temperature ever recorded was 56.7°C in Death Valley.",
    "The coldest was −89.2°C at Vostok Station, Antarctica.",
    "Mawsynram, India is the wettest place on Earth — 467.4 in/year.",
    "A lightning bolt heats air to 5× hotter than the sun's surface.",
  ];
  return (
    <div className="hp-welcome">
      <h1>Welcome to Weather App</h1>
      <div className="hp-tip">
        <img src={weatherIcon} className="hp-tip-icon float-animation" alt="" />
        <div>
          <h2>Weather Tip</h2>
          <p>{tips[Math.floor(Math.random() * tips.length)]}</p>
        </div>
      </div>
    </div>
  );
};

/*   MAIN — Fixed search flow */
export const HomePage = () => {
  const [data, setData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [uvIndex, setUvIndex] = useState(null);
  const [location, setLocation] = useState({ lat: "", lon: "" });
  const [unit, setUnit] = useState("°C");
  const [windUnit, setWindUnit] = useState("m/s");
  const [metrics, setMetrics] = useState("metric");
  const [recentSearches, setRecentSearches] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const { setError } = useError();
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  /* ── Fetch weather từ lat/lon ── */
  const fetchWeather = useCallback(
    async (lat, lon, currentMetrics) => {
      setLoading(true);
      try {
        // Cập nhật unit trước khi fetch
        const u = currentMetrics === "imperial" ? "°F" : currentMetrics === "standard" ? "K" : "°C";
        const w = currentMetrics === "imperial" ? "mph" : "m/s";
        setUnit(u);
        setWindUnit(w);

        const [cur, fore] = await Promise.all([
          axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&lang=en&appid=${API_KEY}&units=${currentMetrics}`,
          ),
          axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${currentMetrics}`,
          ),
        ]);
        
        setData(cur.data);
        setForecast(fore.data);

        // UV
        axios
          .get(
            `https://api.openweathermap.org/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${API_KEY}`,
          )
          .then((r) => setUvIndex(r.data.value))
          .catch(() => setUvIndex(null));
          
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    },
    [API_KEY, setError],
  );

  /* ── Hàm tìm kiếm chính ── */
  const handleSearch = useCallback(
    async (query) => {
      if (!query || loading) return;
      setLoading(true);
      try {
        const r = await axios.get(
          `https://nominatim.openstreetmap.org/search.php?q=${encodeURIComponent(query)}&format=jsonv2&accept-language=en`,
        );
        if (!r.data.length) {
          setError("Can't find location!");
          setLoading(false);
          return;
        }
        const { lat, lon, display_name } = r.data[0];
        const shortName = display_name.split(',')[0];
        setName(shortName);
        setLocation({ lat, lon });

        // Fetch weather với metrics hiện tại
        await fetchWeather(lat, lon, metrics);

        // Lưu recent searches
        setRecentSearches((prev) =>
          [query, ...prev.filter((s) => s !== query)].slice(0, 10),
        );
      } catch (e) {
        setError(e.message);
        setLoading(false);
      }
    },
    [loading, fetchWeather, metrics, setError],
  );

  /* ── Khi đổi metrics → fetch lại với location hiện tại ── */
  useEffect(() => {
    if (!location.lat || !location.lon || !name) return;
    
    const fetchDataWithNewUnit = async () => {
      setLoading(true);
      try {
        const u = metrics === "imperial" ? "°F" : metrics === "standard" ? "K" : "°C";
        const w = metrics === "imperial" ? "mph" : "m/s";
        setUnit(u);
        setWindUnit(w);

        const [cur, fore] = await Promise.all([
          axios.get(
            `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&lang=en&appid=${API_KEY}&units=${metrics}`,
          ),
          axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${location.lat}&lon=${location.lon}&appid=${API_KEY}&units=${metrics}`,
          ),
        ]);
        
        setData(cur.data);
        setForecast(fore.data);

        // UV
        axios
          .get(
            `https://api.openweathermap.org/data/2.5/uvi?lat=${location.lat}&lon=${location.lon}&appid=${API_KEY}`,
          )
          .then((r) => setUvIndex(r.data.value))
          .catch(() => setUvIndex(null));
          
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDataWithNewUnit();
  }, [metrics, location.lat, location.lon, API_KEY, setError]);

  // Hàm toggle đơn vị
  const toggleUnit = useCallback(() => {
    setMetrics(prev => {
      if (prev === "metric") return "imperial";
      if (prev === "imperial") return "standard";
      return "metric";
    });
  }, []);

  return (
    <main className="hp-app">
      <ErrorPopup />
      <Header
        onSearch={handleSearch}
        metrics={metrics}
        setMetrics={setMetrics}
        recentSearches={recentSearches}
        unit={unit}
        onUnitToggle={toggleUnit}
        loading={loading}
      />
      {data && forecast && name ? (
        <div className="hp-layout">
          <div className="hp-row-1">
            <CardMain data={data} unit={unit} name={name} />
            <CardForecast
              forecast={forecast}
              timezone={data.timezone}
              unit={unit}
              windUnit={windUnit}
            />
          </div>
          <Row2 data={data} windUnit={windUnit} uvIndex={uvIndex} />
          <Row3
            forecast={forecast}
            timezone={data.timezone}
            unit={unit}
            location={location}
          />
        </div>
      ) : (
        <Welcome />
      )}
    </main>
  );
};