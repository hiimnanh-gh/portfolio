import { createContext, useContext } from "react";

export const LANGUAGE_STORAGE_KEY = "portfolio_lang";

export const LanguageContext = createContext(null);

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return value;
}
