import { useCallback, useEffect, useMemo, useState } from "react";
import { getLocale, getProfileView, normalizeLang } from "@/content";
import {
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
} from "@/shared/contexts/languageContext";

function readInitialLanguage() {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return normalizeLang(stored);
  } catch {
    return "vi";
  }
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLanguage);

  const setLanguage = useCallback((code) => {
    if (code !== "vi" && code !== "en") return;
    setLangState(code);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLangState((prev) => (prev === "vi" ? "en" : "vi"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Language switching remains functional even when storage is blocked.
    }
  }, [lang]);

  const value = useMemo(() => {
    const locale = getLocale(lang);
    const profile = getProfileView(lang);
    return {
      lang,
      setLanguage,
      toggleLanguage,
      locale,
      profile,
    };
  }, [lang, setLanguage, toggleLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
