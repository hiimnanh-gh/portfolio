import { useLanguage } from "@/shared/contexts/languageContext";

const LANG_OPTIONS = [
  { code: "vi", label: "VI", title: "Tiếng Việt" },
  { code: "en", label: "EN", title: "English" },
];

export default function LanguageSwitch({ compact = false }) {
  const { lang, setLanguage, locale } = useLanguage();
  const ariaLabel = locale.navigation.langSwitchAria;

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`lang-switch ${compact ? "lang-switch--compact" : ""}`.trim()}
    >
      {LANG_OPTIONS.map((option, idx) => {
        const isActive = lang === option.code;
        return (
          <span key={option.code} className="lang-switch-slot">
            {idx > 0 && (
              <span className="lang-switch-sep" aria-hidden="true">
                /
              </span>
            )}
            <button
              type="button"
              lang={option.code}
              title={option.title}
              aria-pressed={isActive}
              className="lang-switch-btn tabular-nums-mono"
              onClick={() => setLanguage(option.code)}
            >
              <span>{option.label}</span>
              <span className="lang-switch-bar" aria-hidden="true" />
            </button>
          </span>
        );
      })}
    </div>
  );
}
