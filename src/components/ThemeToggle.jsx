import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(nextTheme)}
    >
      {nextTheme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}

export default ThemeToggle;