import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getLocale, getProfileView, normalizeLang } from "@/content";
import {
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
} from "@/shared/contexts/languageContext";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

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
  const switchTimerRef = useRef(null);

  const pulseLanguageContinuity = useCallback(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (window.matchMedia?.(REDUCED_MOTION_QUERY).matches) return;
    document.documentElement.dataset.langSwitching = "true";
    window.clearTimeout(switchTimerRef.current);
    switchTimerRef.current = window.setTimeout(() => {
      delete document.documentElement.dataset.langSwitching;
      switchTimerRef.current = null;
    }, 150);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(switchTimerRef.current);
      if (typeof document !== "undefined") {
        delete document.documentElement.dataset.langSwitching;
      }
    },
    []
  );

  const setLanguage = useCallback(
    (code) => {
      if (code !== "vi" && code !== "en") return;
      setLangState((prev) => {
        if (prev === code) return prev;
        pulseLanguageContinuity();
        return code;
      });
    },
    [pulseLanguageContinuity]
  );

  const toggleLanguage = useCallback(() => {
    pulseLanguageContinuity();
    setLangState((prev) => (prev === "vi" ? "en" : "vi"));
  }, [pulseLanguageContinuity]);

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
