import { useWeather } from "../context/WeatherContext.jsx";

const Navbar = () => {
  const { darkMode, setDarkMode, unit, setUnit } = useWeather();

  return (
    <nav className="navbar">
      <div className="brand">
        <span className="brand-mark">W</span>
        <span>WeatherFlow</span>
      </div>
      <div className="nav-controls">
        <button
          className="segmented-button"
          type="button"
          onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}
          aria-label="Toggle temperature unit"
        >
          {unit === "metric" ? "°C" : "°F"}
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={() => setDarkMode((value) => !value)}
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
        >
          {darkMode ? "☀" : "☾"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
