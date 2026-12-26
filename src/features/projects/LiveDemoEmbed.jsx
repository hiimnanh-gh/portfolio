import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ExternalLink, Maximize2, Minimize2, Play, X } from "lucide-react";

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
  const demoRef = useRef(null);
  const startRef = useRef(null);
  const closeRef = useRef(null);
  const restoreStart = useRef(false);

  useEffect(() => {
    if (!onRegisterFullscreenExit) return undefined;
    if (isFullscreen) {
      onRegisterFullscreenExit(() => setIsFullscreen(false));
      return () => onRegisterFullscreenExit(null);
    }
    onRegisterFullscreenExit(null);
    return undefined;
  }, [isFullscreen, onRegisterFullscreenExit]);

  // Promote the same iframe to the browser top layer without reloading the app.
  useLayoutEffect(() => {
    if (!hasStarted) {
      if (restoreStart.current) startRef.current?.focus({ preventScroll: true });
      return;
    }
    const dialog = demoRef.current;
    const shell = dialog.parentElement;
    const previousOverflow = document.body.style.overflow;
    if (isFullscreen) {
      shell.style.height = dialog.offsetHeight + "px";
      dialog.removeAttribute("open");
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialog.setAttribute("open", "");
    }
    toggleBtnRef.current.focus({ preventScroll: true });
    return () => {
      if (isFullscreen) {
        dialog.close();
        document.body.style.overflow = previousOverflow;
        shell.style.height = "";
      }
    };
  }, [hasStarted, isFullscreen]);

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
            ref={startRef}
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
    <div>
      <dialog
        ref={demoRef}
        aria-label={displayTitle}
        onCancel={event => {
          event.preventDefault();
          setIsFullscreen(false);
        }}
        onClick={event => {
          if (isFullscreen && event.target === event.currentTarget) setIsFullscreen(false);
        }}
        className="demo-frame relative m-0 flex w-full max-w-none flex-col overflow-hidden rounded-studio-sm border border-hairline bg-sheet p-0 text-inherit backdrop:bg-[var(--color-overlay)]"
      >
        {/* Minimal Instrument Bar — zero macOS dots */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-hairline bg-recessed/75 px-3 py-1.5">
          <span className="tabular-nums-mono min-w-0 truncate text-xs font-medium text-ink-secondary">
            {hostLabel}
          </span>

          <div className="flex min-w-0 items-center gap-1.5">
            <button
              ref={toggleBtnRef}
              onKeyDown={event => {
                // Keep reverse wrap on the toolbar. The cross-origin app handles
                // its own keys once the visitor tabs forward into the iframe.
                if (isFullscreen && event.key === "Tab" && event.shiftKey) {
                  event.preventDefault();
                  event.stopPropagation();
                  closeRef.current.focus({ preventScroll: true });
                }
              }}
              type="button"
              onClick={() => setIsFullscreen(prev => !prev)}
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
            <button
              type="button"
              ref={closeRef}
              aria-label={copy.closeLabel}
              title={copy.closeLabel}
              className="grid size-11 place-items-center rounded-studio-sm border border-hairline bg-sheet hover:bg-recessed"
              onClick={() => {
                restoreStart.current = true;
                setIsFullscreen(false);
                setHasStarted(false);
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Single persistent iframe container — never remounts when toggling fullscreen */}
        <div className="demo-viewport relative w-full bg-sheet">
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
      </dialog>
    </div>
  );
}
