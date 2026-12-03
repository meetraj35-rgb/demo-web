import React, { useState, useEffect } from "react";
import "../Styles/Theme.css";

export default function ThemeToggle() {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("wealthify-theme") === "dark"
      ? "dark"
      : "light";
  });

  useEffect(() => {

    document.documentElement.setAttribute(
      "data-theme", theme
    );

    document.documentElement.setAttribute(
      "data-bs-theme", theme
    );

    localStorage.setItem("wealthify-theme", theme);

  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "light" ? "dark" : "light"
    );
  };

  return (
    <button
      type="button"
      className="wf-theme-toggle"
      onClick={toggleTheme}
      aria-label="Dark mode"
      aria-pressed={theme === "dark"}
      title={
        theme === "light"
          ? "Enable Dark Mode"
          : "Enable Light Mode"
      }
    >

      <i className={
        theme === "light"
          ? "bi bi-moon-stars-fill"
          : "bi bi-sun-fill"
      }></i>

    </button>
  );
}