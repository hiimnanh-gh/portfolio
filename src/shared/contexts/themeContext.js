import { createContext, useContext } from "react";

export const THEME_STORAGE_KEY = "portfolio_theme";
export const VALID_THEME_PREFERENCES = ["dark", "light", "system"];

export const ThemeContext = createContext(null);

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return value;
}
