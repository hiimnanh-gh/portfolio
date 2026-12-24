import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(notify) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia(REDUCED_QUERY);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function getReducedSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_QUERY).matches;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Manages viewport reveal (once), live offscreen/hidden-tab suspension,
 * reactive prefers-reduced-motion state, and bidirectional scroll-driven
 * timeline progression (written directly to a CSS custom property — zero per-frame React setState).
 */
export function useEducationReveal(sectionRef, progressTargetRef) {
  const reducedMotion = useSyncExternalStore(subscribeReduced, getReducedSnapshot, () => false);
  const [revealed, setRevealed] = useState(() => getReducedSnapshot());
  const [inView, setInView] = useState(false);

  // Sync revealed immediately if user toggles prefers-reduced-motion on
  const isRevealed = revealed || reducedMotion;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === "undefined") return undefined;

    let visible = false;
    let raf = 0;

    function updateProgress() {
      raf = 0;
      const target = progressTargetRef?.current;
      if (!target) return;
      if (reducedMotion) {
        target.style.setProperty("--timeline-progress", "1");
        return;
      }
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, rect.height + window.innerHeight * 0.25);
      const raw = (window.innerHeight * 0.72 - rect.top) / span;
      const p = clamp(raw, 0.08, 1);
      target.style.setProperty("--timeline-progress", p.toFixed(4));
    }

    function schedule() {
      if (!raf && visible && !document.hidden) {
        raf = requestAnimationFrame(updateProgress);
      }
    }

    function syncVisibility() {
      const active = visible && !document.hidden;
      setInView(active);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      raf = 0;

      if (active) {
        setRevealed(true);
        updateProgress();
        if (!reducedMotion) {
          window.addEventListener("scroll", schedule, { passive: true });
          window.addEventListener("resize", schedule, { passive: true });
        }
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncVisibility();
      },
      { threshold: 0, rootMargin: "100px 0px 80px 0px" }
    );
    observer.observe(section);

    // Check synchronously on mount so anchor jumps / fast scrolling never miss reveal
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 100 && rect.bottom >= -80) {
      visible = true;
      syncVisibility();
    } else if (reducedMotion) {
      updateProgress();
    }

    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [sectionRef, progressTargetRef, reducedMotion]);

  return {
    revealed: isRevealed,
    inView,
    reducedMotion,
  };
}
