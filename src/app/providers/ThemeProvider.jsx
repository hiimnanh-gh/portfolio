import { useCallback, useEffect, useMemo, useState } from "react";
import {
  THEME_STORAGE_KEY,
  ThemeContext,
  VALID_THEME_PREFERENCES,
} from "@/shared/contexts/themeContext";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

function readInitialThemePreference() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (VALID_THEME_PREFERENCES.includes(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage read restrictions.
  }
  return "system";
}

function getSystemTheme() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "dark";
  }
  return window.matchMedia(DARK_MEDIA_QUERY).matches ? "dark" : "light";
}

export default function ThemeProvider({ children }) {
  const [themePreference, setThemePreferenceState] = useState(
    readInitialThemePreference
  );
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }
    const mq = window.matchMedia(DARK_MEDIA_QUERY);
    const handleChange = (event) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const resolvedTheme =
    themePreference === "system" ? systemTheme : themePreference;

  const setThemePreference = useCallback((nextPreference) => {
    if (!VALID_THEME_PREFERENCES.includes(nextPreference)) return;
    setThemePreferenceState(nextPreference);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemePreferenceState((prev) => {
      const active = prev === "system" ? getSystemTheme() : prev;
      return active === "dark" ? "light" : "dark";
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.dataset.themePreference = themePreference;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themePreference);
    } catch {
      // Theme state remains in-memory when storage is blocked.
    }
  }, [resolvedTheme, themePreference]);

  const value = useMemo(
    () => ({
      themePreference,
      resolvedTheme,
      setThemePreference,
      toggleTheme,
    }),
    [themePreference, resolvedTheme, setThemePreference, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
