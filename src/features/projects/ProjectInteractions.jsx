import { useEffect, useRef, useState } from "react";
import ScanText from "@/shared/motion/ScanText";

const FINE_MOTION_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function splitHeadingGroups(heading) {
  const words = String(heading || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [words[0] ?? "", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export function ProjectHeading({ id, kicker, heading, subtitle, as = "h2" }) {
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
          <span>{kicker}</span>
        </p>
        {as === "h1" ? (
          <h1
            id={id}
            aria-label={heading}
            className="works-title font-sans font-semibold text-ink-primary"
          >
            <ScanText text={firstGroup} />
            {secondGroup && <ScanText text={secondGroup} />}
          </h1>
        ) : (
          <h2
            id={id}
            aria-label={heading}
            className="works-title font-sans font-semibold text-ink-primary"
          >
            <ScanText text={firstGroup} />
            {secondGroup && <ScanText text={secondGroup} />}
          </h2>
        )}
      </div>

      <p className="works-subtitle text-base leading-relaxed text-ink-secondary sm:text-lg">
        {subtitle}
      </p>
    </div>
  );
}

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

export function ResetRewindIcon() {
  return (
    <svg className="mech-icon mech-reset" viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 7.5A6 6 0 1 1 5 13.4" />
      <path d="M3.5 3.8v3.7h3.7" />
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
