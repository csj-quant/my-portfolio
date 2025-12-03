import { useEffect, useState } from "react";
import "../styles/components.css";

export default function ThemeToggleFloating() {
  const [dark, setDark] = useState(false);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.body.classList.add("dark");
      setDark(true);
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);

    if (newTheme) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <button className="theme-toggle-floating" onClick={toggleTheme}>
      <span className={`icon sun ${dark ? "hidden" : ""}`}>☀️</span>
      <span className={`icon moon ${dark ? "" : "hidden"}`}>🌙</span>
    </button>
  );
}
