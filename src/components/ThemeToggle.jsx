import { useEffect, useState } from "react";
import Icon from "./Icon";

// Light/dark toggle. The initial class is set pre-paint by the inline script in
// index.html (no flash); this just keeps React in sync and persists the choice.
function getInitial() {
  if (typeof document === "undefined") return false;

  return document.documentElement.classList.contains("dark");
}

export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(getInitial());

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", dark);

    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage may be unavailable (private mode) – ignore */
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((v) => !v)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`inline-grid h-9 w-9 cursor-pointer place-items-center rounded-md text-white/85 transition hover:bg-white/10 hover:text-white ${className}`}
    >
      <Icon
        name={dark ? "sun" : "moon"}
        className="h-5 w-5"
      />
    </button>
  );
}