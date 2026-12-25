import { useEffect, useRef, useState } from "react";
import ScanText from "@/shared/motion/ScanText";

const FINE_MOTION_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Splits a section heading into two meaningful semantic word groups
 * without altering the underlying copy:
 * - "Dự án kỹ thuật" -> ["Dự án", "kỹ thuật"]
 * - "Engineering projects" -> ["Engineering", "projects"]
 */
function splitHeadingGroups(heading) {
  const words = String(heading || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [words[0] ?? "", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export function ProjectHeading({ id, heading, subtitle, vi }) {
  const headerRef = useRef(null);
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === "undefined") return true;
    return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  });

  useEffect(() => {
    if (revealed) return undefined;
    const node = headerRef.current;
    if (!node) return undefined;

    function triggerIfNearViewport() {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120 && rect.bottom >= -120) {
        setRevealed(true);
        return true;
      }
      return false;
    }

    if (triggerIfNearViewport()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );
    observer.observe(node);

    // Ensure fast scrolls / anchor jumps reveal the title immediately.
    function onScroll() {
      if (triggerIfNearViewport()) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [revealed]);

  const [firstGroup, secondGroup] = splitHeadingGroups(heading);

  return (
    <div
      ref={headerRef}
      className="works-heading"
      data-revealed={revealed ? "true" : "false"}
    >
      <div className="works-heading-main">
        <p className="works-kicker" aria-hidden="true">
          <span className="works-kicker-code">01</span>
          <span className="works-kicker-rule" />
          <span>{vi ? "Hồ sơ kỹ thuật · 3D & Hệ thống" : "Engineering Archive · 3D & Systems"}</span>
        </p>
        <h2
          id={id}
          aria-label={heading}
          className="works-title font-sans font-semibold text-ink-primary"
        >
          <ScanText text={firstGroup} />
          {secondGroup && <ScanText text={secondGroup} />}
        </h2>
      </div>

      <p className="works-subtitle text-base leading-relaxed text-ink-secondary sm:text-lg">
        {subtitle}
      </p>
    </div>
  );
}

/**
 * Subtle GPU-only magnetic attraction button for primary technical controls.
 * Mirrors HeroSection magnetic CTA behavior; disabled on touch or reduced motion.
 */
export function MagneticButton({ strength = 9, className = "", children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return undefined;

    const media = window.matchMedia(FINE_MOTION_QUERY);
    let frame = 0;
    let tx = 0;
    let ty = 0;

    function apply() {
      frame = 0;
      node.style.setProperty("--mag-x", `${tx.toFixed(2)}px`);
      node.style.setProperty("--mag-y", `${ty.toFixed(2)}px`);
    }

    function onMove(event) {
      if (!media.matches || event.pointerType === "touch") return;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      tx = nx * strength;
      ty = ny * strength;
      if (!frame) frame = requestAnimationFrame(apply);
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      node.style.setProperty("--mag-x", "0px");
      node.style.setProperty("--mag-y", "0px");
    }

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);

    return () => {
      reset();
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
    };
  }, [strength]);

  return (
    <button
      ref={ref}
      type="button"
      className={`tech-magnetic ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

/* --------------------------------------------------------------------------
 * Mechanical function-linked icons (16x16 / 18x18 stroke-matched SVG)
 * -------------------------------------------------------------------------- */

export function SolidCubeIcon() {
  return (
    <svg className="mech-icon mech-solid" viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
      <polygon className="cube-top" points="9,2 15.5,5.5 9,9 2.5,5.5" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon className="cube-left" points="2.5,5.5 9,9 9,16 2.5,12.5" fill="currentColor" fillOpacity="0.58" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <polygon className="cube-right" points="9,9 15.5,5.5 15.5,12.5 9,16" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function WireframeCubeIcon() {
  return (
    <svg className="mech-icon mech-wire" viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
      <polygon className="wire-fill" points="9,2 15.5,5.5 15.5,12.5 9,16 2.5,12.5 2.5,5.5" fill="currentColor" />
      <path className="wire-back" d="M9 2v7m0 0-6.5 3.5M9 9l6.5 3.5" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 1.8" strokeOpacity="0.55" />
      <path className="wire-front" d="M9 2 15.5 5.5v7L9 16l-6.5-3.5v-7L9 2ZM2.5 5.5 9 9l6.5-3.5M9 9v7" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <g className="wire-nodes" fill="currentColor">
        <circle cx="9" cy="2" r="1.2" />
        <circle cx="15.5" cy="5.5" r="1.2" />
        <circle cx="2.5" cy="5.5" r="1.2" />
        <circle cx="9" cy="16" r="1.2" />
      </g>
    </svg>
  );
}

export function ObbBoundsIcon() {
  return (
    <svg className="mech-icon mech-obb" viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
      <g className="obb-corners" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="obb-tl" d="M2 5.5V2.5h3" />
        <path className="obb-tr" d="M13 2.5h3v3" />
        <path className="obb-bl" d="M2 12.5v3h3" />
        <path className="obb-br" d="M13 15.5h3v-3" />
      </g>
      <rect className="obb-core" x="5.6" y="5.6" width="6.8" height="6.8" rx="1.2" stroke="currentColor" strokeWidth="1.35" fill="currentColor" fillOpacity="0.16" />
    </svg>
  );
}

export function ResetRewindIcon() {
  return (
    <svg className="mech-icon mech-reset" viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 7.5A6 6 0 1 1 5 13.4" />
      <path d="M3.5 3.8v3.7h3.7" />
    </svg>
  );
}

export function StageMechIcon({ index }) {
  if (index === 0) {
    // Assembly: 3 layered plates separating & reassembling
    return (
      <svg className="stage-mech-svg stage-mech-assembly" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path className="layer-top" d="M10 3 17 6.5 10 10 3 6.5Z" />
        <path className="layer-mid" d="M3 10.2 10 13.7 17 10.2" />
        <path className="layer-bot" d="M3 13.8 10 17.3 17 13.8" />
      </svg>
    );
  }
  if (index === 1) {
    // Bounds: oriented bounding brackets locking around an inclined body
    return (
      <svg className="stage-mech-svg stage-mech-bounds" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <path className="bounds-frame" d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" />
        <rect className="bounds-core" x="7" y="5.5" width="6" height="9" rx="1" transform="rotate(-16 10 10)" />
      </svg>
    );
  }
  // Collision / SAT: two separated bodies with separating axis plane between them
  return (
    <svg className="stage-mech-svg stage-mech-sat" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <rect className="sat-a" x="2.5" y="5.5" width="4.8" height="9" rx="1" />
      <rect className="sat-b" x="12.7" y="5.5" width="4.8" height="9" rx="1" />
      <path className="sat-plane" d="M10 2.5v15" strokeDasharray="2.2 2" />
    </svg>
  );
}

export function GridViewIcon() {
  return (
    <svg className="mech-icon mech-grid" viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <rect className="g-tl" x="2.5" y="2.5" width="5.2" height="5.2" rx="1" />
      <rect className="g-tr" x="10.3" y="2.5" width="5.2" height="5.2" rx="1" />
      <rect className="g-bl" x="2.5" y="10.3" width="5.2" height="5.2" rx="1" />
      <rect className="g-br" x="10.3" y="10.3" width="5.2" height="5.2" rx="1" />
    </svg>
  );
}

export function ListViewIcon() {
  return (
    <svg className="mech-icon mech-list" viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path className="l-row-1" d="M3 4.5h12" />
      <path className="l-row-2" d="M3 9h12" />
      <path className="l-row-3" d="M3 13.5h12" />
    </svg>
  );
}
