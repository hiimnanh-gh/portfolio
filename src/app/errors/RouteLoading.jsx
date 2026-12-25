import { useLanguage } from "@/shared/contexts/languageContext";

export default function RouteLoading() {
  const { locale } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      className="route-loading"
    >
      <div className="route-loading-inner">
        <span className="route-loading-dot" aria-hidden="true" />
        <span className="tabular-nums-mono text-xs uppercase tracking-[0.08em] text-ink-secondary">
          {locale.common.loadingPage}
        </span>
      </div>
    </div>
  );
}
