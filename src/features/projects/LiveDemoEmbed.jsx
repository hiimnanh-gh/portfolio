import { useEffect, useRef, useState } from "react";
import { ExternalLink, Maximize2, Minimize2, Play } from "lucide-react";

function getDisplayHost(url) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export default function LiveDemoEmbed({
  url,
  title,
  copy,
  onRegisterFullscreenExit,
}) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    if (!onRegisterFullscreenExit) return undefined;
    if (isFullscreen) {
      onRegisterFullscreenExit(() => setIsFullscreen(false));
      return () => onRegisterFullscreenExit(null);
    }
    onRegisterFullscreenExit(null);
    return undefined;
  }, [isFullscreen, onRegisterFullscreenExit]);

  useEffect(() => {
    if (!isFullscreen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setIsFullscreen(false);
        toggleBtnRef.current?.focus({ preventScroll: true });
      }
    }

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isFullscreen]);

  const displayTitle = copy?.title || title;
  const hostLabel = getDisplayHost(url);

  if (!hasStarted) {
    return (
      <div className="surface-drafting-grid rounded-studio-sm border border-hairline bg-recessed/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
          <span className="tabular-nums-mono inline-flex items-center gap-2 text-xs text-ink-secondary">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-forest" />
            {hostLabel}
          </span>
          <span className="tabular-nums-mono text-[11px] text-ink-muted">
            {displayTitle}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
          <button
            type="button"
            className="btn-primary min-h-[44px]"
            onClick={() => {
              setIsLoaded(false);
              setHasStarted(true);
            }}
          >
            <Play size={15} aria-hidden="true" />
            {copy.startLabel}
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary min-h-[44px]"
          >
            {copy.openExternalLabel}
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      {isFullscreen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[var(--z-overlay)] bg-[var(--color-overlay)]"
          onClick={() => setIsFullscreen(false)}
        />
      )}

      <div
        className={
          isFullscreen
            ? "fixed inset-3 z-[var(--z-modal)] flex flex-col overflow-hidden rounded-studio-md border border-strong bg-surface-elevated shadow-na-overlay sm:inset-6"
            : "relative flex flex-col overflow-hidden rounded-studio-sm border border-hairline bg-sheet"
        }
      >
        {/* Minimal Instrument Bar — zero macOS dots */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-hairline bg-recessed/75 px-3 py-1.5">
          <span className="tabular-nums-mono min-w-0 truncate text-xs font-medium text-ink-secondary">
            {hostLabel}
          </span>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setIsFullscreen((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-studio-sm border border-hairline bg-sheet px-2.5 text-xs font-medium text-ink-primary transition-colors hover:bg-recessed"
            >
              {isFullscreen ? (
                <Minimize2 size={14} aria-hidden="true" />
              ) : (
                <Maximize2 size={14} aria-hidden="true" />
              )}
              <span>{isFullscreen ? copy.exitFullscreenLabel : copy.fullscreenLabel}</span>
            </button>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.openExternalLabel}
              title={copy.openExternalLabel}
              className="grid min-h-[44px] min-w-[44px] place-items-center rounded-studio-sm border border-hairline bg-sheet text-ink-secondary transition-colors hover:bg-recessed hover:text-ink-primary"
            >
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Single persistent iframe container — never remounts when toggling fullscreen */}
        <div
          className={
            isFullscreen
              ? "relative min-h-0 w-full flex-1 bg-sheet"
              : "relative h-[420px] w-full bg-sheet sm:h-[500px]"
          }
        >
          {!isLoaded && (
            <div
              role="status"
              aria-live="polite"
              className="surface-drafting-grid absolute inset-0 z-10 flex items-center justify-center bg-sheet px-4 text-center"
            >
              <span className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/80 px-3 py-1.5 text-xs font-medium text-ink-secondary">
                {copy.loadingLabel}
              </span>
            </div>
          )}

          <iframe
            src={url}
            title={displayTitle}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            className="block h-full w-full border-0 bg-sheet"
          />
        </div>
      </div>
    </>
  );
}
