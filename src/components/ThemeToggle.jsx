import React from "react";

export default function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <label className="theme-toggle">
      <input
        type="checkbox"
        checked={darkMode}
        onChange={() => setDarkMode(!darkMode)}
      />
      {darkMode ? "Тёмная тема" : "Светлая тема"}
    </label>
  );
}
