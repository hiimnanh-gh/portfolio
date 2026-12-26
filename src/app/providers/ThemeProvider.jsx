import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  THEME_META_COLORS,
  THEME_STORAGE_KEY,
  ThemeContext,
  VALID_THEME_PREFERENCES,
} from "@/shared/contexts/themeContext";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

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
    return "light";
  }
  return window.matchMedia(DARK_MEDIA_QUERY).matches ? "dark" : "light";
}

function persistThemePreference(preference) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Theme state remains in-memory when storage is blocked.
  }
}

export default function ThemeProvider({ children }) {
  const [themePreference, setThemePreferenceState] = useState(
    readInitialThemePreference
  );
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const transitionTimerRef = useRef(null);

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

  const triggerRestrainedTransition = useCallback(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (window.matchMedia?.(REDUCED_MOTION_QUERY).matches) return;
    // Never overlap theme transitions with an active route View Transition
    if (document.documentElement.dataset.vtVariant) return;
    document.documentElement.dataset.themeTransition = "true";
    clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = window.setTimeout(() => {
      delete document.documentElement.dataset.themeTransition;
      transitionTimerRef.current = null;
    }, 240);
  }, []);

  useEffect(
    () => () => {
      clearTimeout(transitionTimerRef.current);
      if (typeof document !== "undefined") {
        delete document.documentElement.dataset.themeTransition;
      }
    },
    []
  );

  const resolvedTheme =
    themePreference === "system" ? systemTheme : themePreference;

  const setThemePreference = useCallback(
    (nextPreference) => {
      if (!VALID_THEME_PREFERENCES.includes(nextPreference)) return;
      triggerRestrainedTransition();
      persistThemePreference(nextPreference);
      setThemePreferenceState(nextPreference);
    },
    [triggerRestrainedTransition]
  );

  const toggleTheme = useCallback(() => {
    triggerRestrainedTransition();
    setThemePreferenceState((prev) => {
      const active = prev === "system" ? getSystemTheme() : prev;
      const next = active === "dark" ? "light" : "dark";
      persistThemePreference(next);
      return next;
    });
  }, [triggerRestrainedTransition]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.dataset.themePreference = themePreference;
    root.style.colorScheme = resolvedTheme;

    let themeColorMeta = document.head.querySelector('meta[name="theme-color"]');
    if (!themeColorMeta) {
      themeColorMeta = document.createElement("meta");
      themeColorMeta.setAttribute("name", "theme-color");
      document.head.appendChild(themeColorMeta);
    }
    themeColorMeta.setAttribute(
      "content",
      THEME_META_COLORS[resolvedTheme] ?? THEME_META_COLORS.light
    );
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
