/* eslint-disable react/prop-types */
import { useState } from "react";
import "../../assets/styles/Header.css";
import weatherIcon from "../../assets/icons/weather-forecast.png";
import gearIcon from "../../assets/icons/icons8-gear-48.png";

export const Header = ({
  setAddress,
  fetchData,
  metrics,
  setMetrics,
  recentSearches,
}) => {
  const [inputVal, setInputVal] = useState("");
  const [navOpen, setNavOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setAddress(inputVal.trim());
    setTimeout(() => fetchData(), 0);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSubmit(e);
  };

  return (
    <>
      <header className="wt-header">
        {/* Brand */}
        <div className="wt-brand">
          <img src={weatherIcon} alt="logo" className="wt-brand-icon" />
          <span className="wt-brand-name">Weather App</span>
        </div>

        {/* Search */}
        <form className="wt-search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="wt-search-input"
            placeholder="Search your location..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKey}
          />
          <button type="submit" className="wt-search-btn">
            Search
          </button>
        </form>

        {/* Settings gear */}
        <button
          className="wt-gear-btn"
          onClick={() => setNavOpen(true)}
          aria-label="Settings"
        >
          <img src={gearIcon} alt="settings" className="wt-gear-img" />
        </button>
      </header>

      {/* Sidenav */}
      <div className={`wt-sidenav ${navOpen ? "open" : ""}`}>
        <button className="wt-close-btn" onClick={() => setNavOpen(false)}>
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
            <p className="wt-nav-label">Recent Searches</p>
            <ul className="wt-recent-list">
              {recentSearches.map((s, i) => (
                <li
                  key={i}
                  className="wt-recent-item"
                  onClick={() => {
                    setInputVal(s);
                    setAddress(s);
                    setTimeout(() => fetchData(), 0);
                    setNavOpen(false);
                  }}
                >
                  ↩ {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Overlay */}
      {navOpen && (
        <div className="wt-overlay" onClick={() => setNavOpen(false)} />
      )}
    </>
  );
};
