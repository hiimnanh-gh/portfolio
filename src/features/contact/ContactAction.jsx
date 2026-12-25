import { memo, useEffect, useRef } from "react";
import { ArrowUp, ArrowUpRight, Check } from "lucide-react";
import { SectionLink } from "@/features/navigation/Navbar";
import ActionLabel from "@/shared/ui/ActionLabel";

/**
 * Attaches a restrained desktop-only magnetic pointer pull (±4px) via CSS vars.
 * Automatically disabled on touch devices and prefers-reduced-motion: reduce.
 */
function useMagneticRef(enabled = true) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof window === "undefined") return undefined;

    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let raf = 0;
    let dx = 0;
    let dy = 0;

    function flush() {
      raf = 0;
      el.style.setProperty("--mag-x", `${dx.toFixed(2)}px`);
      el.style.setProperty("--mag-y", `${dy.toFixed(2)}px`);
    }

    function onMove(event) {
      if (!fine.matches || event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      dx = Math.max(-1, Math.min(1, nx)) * 4;
      dy = Math.max(-1, Math.min(1, ny)) * 3;
      if (!raf) raf = requestAnimationFrame(flush);
    }

    function reset() {
      cancelAnimationFrame(raf);
      raf = 0;
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", reset);
    el.addEventListener("pointercancel", reset);
    fine.addEventListener("change", reset);

    return () => {
      reset();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
      el.removeEventListener("pointercancel", reset);
      fine.removeEventListener("change", reset);
    };
  }, [enabled]);

  return ref;
}

/**
 * Primary Signal Orange Copy Email CTA.
 * Displays success morph ONLY when real clipboard write succeeds (`copied === true`).
 */
export const CopyEmailButton = memo(function CopyEmailButton({
  copied,
  copyLabel,
  copiedLabel,
  onClick,
}) {
  const magRef = useMagneticRef(true);

  return (
    <button
      ref={magRef}
      type="button"
      onClick={onClick}
      className="contact-cta contact-cta-copy"
      data-copied={copied ? "true" : "false"}
    >
      <span className="contact-copy-icon" aria-hidden="true">
        {/* Two-layer mechanical copy sheets that separate cleanly on hover */}
        <svg className="copy-sheets-svg" viewBox="0 0 20 20" width="18" height="18" fill="none">
          <rect
            className="copy-sheet-back"
            x="7"
            y="3"
            width="10"
            height="12"
            rx="1.8"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            className="copy-sheet-front"
            x="3"
            y="6"
            width="10"
            height="11.5"
            rx="1.8"
            fill="var(--copy-fill, #ff6825)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <line className="copy-sheet-line" x1="5.5" y1="10.2" x2="10.5" y2="10.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <line className="copy-sheet-line" x1="5.5" y1="13.2" x2="9.2" y2="13.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <Check size={17} strokeWidth={2.5} className="copy-check-svg" />
      </span>

      <span className="contact-cta-text">
        {copied ? (
          <span className="contact-copied-label">{copiedLabel}</span>
        ) : (
          <ActionLabel>{copyLabel}</ActionLabel>
        )}
      </span>

      <span className="contact-copy-signal" aria-hidden="true" />
    </button>
  );
});

/**
 * Technical document-inspired CV Download anchor (`<a href={cvPath} download>`).
 * Native download without prefetching the PDF on initial load.
 */
export const DownloadCvButton = memo(function DownloadCvButton({ href, label }) {
  const magRef = useMagneticRef(true);

  return (
    <a ref={magRef} href={href} download className="contact-cta contact-cta-cv">
      <span className="contact-cv-icon" aria-hidden="true">
        <svg viewBox="0 0 22 22" width="19" height="19" fill="none">
          {/* Rear backing sheet */}
          <path
            className="cv-sheet-back"
            d="M7 2.5H14.5L18.5 6.5V16.5"
            stroke="currentColor"
            strokeOpacity="0.48"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Front technical document outline with folded corner */}
          <path
            className="cv-sheet-front"
            d="M4.5 4.5H12.2L16 8.3V18.5C16 19.1 15.5 19.5 14.9 19.5H5.6C5 19.5 4.5 19.1 4.5 18.5V4.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 4.5V8.5H16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Horizontal copper scan line across document on hover */}
          <line className="cv-scan-bar" x1="6.4" y1="10.2" x2="14.1" y2="10.2" stroke="#ff6825" strokeWidth="1.4" strokeLinecap="round" />
          {/* Precision downward download indicator */}
          <path
            className="cv-arrow"
            d="M10.25 11.4V16.6M10.25 16.6L8.2 14.55M10.25 16.6L12.3 14.55"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <ActionLabel>{label}</ActionLabel>
    </a>
  );
});

/**
 * "The Source Connection" — GitHub external anchor with animated minimal
 * Git branching circuit geometry and diagonal arrow launch.
 */
export const GithubSourceButton = memo(function GithubSourceButton({ href, label }) {
  const magRef = useMagneticRef(true);

  return (
    <a
      ref={magRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-cta contact-cta-github"
    >
      <span className="contact-git-icon" aria-hidden="true">
        <svg viewBox="0 0 22 22" width="19" height="19" fill="none">
          {/* Main trunk */}
          <line x1="6" y1="5.5" x2="6" y2="16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Branching circuit path drawing on hover */}
          <path
            className="git-branch-path"
            pathLength="1"
            d="M6 15.5 C6 11.5 15.5 12 15.5 7.5"
            stroke="#ff6825"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Commit nodes */}
          <circle cx="6" cy="5.5" r="2.2" fill="#0c0d0d" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="6" cy="16.5" r="2.2" fill="#0c0d0d" stroke="currentColor" strokeWidth="1.5" />
          <circle className="git-branch-node" cx="15.5" cy="7" r="2.3" fill="#0c0d0d" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>
      <ActionLabel>{label}</ActionLabel>
      <ArrowUpRight size={16} aria-hidden="true" className="contact-ext-arrow" />
    </a>
  );
});

/**
 * "Return to Origin" top registration strip link connecting Contact back to Hero (#hero).
 */
export const ReturnToOriginLink = memo(function ReturnToOriginLink({ label }) {
  return (
    <SectionLink href="#hero" className="contact-origin-btn">
      <span className="origin-brackets" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="origin-icon-box" aria-hidden="true">
        <span className="origin-code tabular-nums-mono">00</span>
        <ArrowUp size={14} strokeWidth={2.2} className="origin-arrow" />
      </span>
      <ActionLabel>{label}</ActionLabel>
    </SectionLink>
  );
});
