import { useEffect, useRef } from "react";
import { damp } from "@/shared/utils/motion";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const MOBILE_QUERY = "(max-width: 899px)";

// Module-level lifecycle latch so the cinematic entrance plays at most ONCE
// per initial page load — never replaying on language switch, resize, StrictMode
// double-mount, logo return-to-top, dialog close, or tab refocus.
let heroEntranceState = "unstarted"; // "unstarted" | "playing" | "settled"
let heroEntranceStartedAt = 0;

function getDurationMs() {
  if (typeof window === "undefined") return 0;
  return window.matchMedia(MOBILE_QUERY).matches ? 980 : 1780;
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia(REDUCED_QUERY).matches;
}

export function getInitialHeroPhase() {
  if (typeof window === "undefined") return "ready";
  if (prefersReducedMotion() || heroEntranceState === "settled" || window.scrollY > 40) {
    return "ready";
  }
  return "entering";
}

/**
 * Coordinates the one-shot "The Machine Awakens" Hero entrance and
 * self-stopping damped pointer spatial parallax without React re-renders.
 */
export function useHeroEntrance({ coverRef }) {
  const settledRef = useRef(false);

  // 1. One-shot Hero entrance lifecycle with immediate scroll/reduced-motion resolution
  useEffect(() => {
    const cover = coverRef.current;
    if (!cover || typeof window === "undefined") return undefined;
    const pin = cover.closest(".drive-pin");
    const story = cover.closest(".drive-story");

    function applyPhase(phase) {
      cover.dataset.heroPhase = phase;
      if (pin) pin.dataset.heroPhase = phase;
    }

    function settleNow() {
      heroEntranceState = "settled";
      settledRef.current = true;
      applyPhase("ready");
    }

    // Immediate final state for reduced motion, restored non-top scroll, or already settled
    if (
      prefersReducedMotion() ||
      heroEntranceState === "settled" ||
      window.scrollY > 40
    ) {
      settleNow();
      return undefined;
    }

    const durationMs = getDurationMs();
    if (heroEntranceState === "unstarted") {
      heroEntranceState = "playing";
      heroEntranceStartedAt = performance.now();
    }

    const elapsed = performance.now() - heroEntranceStartedAt;
    const remaining = Math.max(0, durationMs - elapsed);

    if (remaining <= 16) {
      settleNow();
      return undefined;
    }

    applyPhase("entering");

    let timer = window.setTimeout(settleNow, remaining);

    // Cancel decorative entrance immediately if the visitor scrolls away or enables reduced motion
    function onEarlyScroll() {
      if (window.scrollY > 36) {
        window.clearTimeout(timer);
        settleNow();
        cleanup();
      }
    }

    const reducedMq = window.matchMedia(REDUCED_QUERY);
    function onReducedChange() {
      if (reducedMq.matches) {
        window.clearTimeout(timer);
        settleNow();
        cleanup();
      }
    }

    // If the user switches browser tabs mid-entrance, settle cleanly so returning shows no stutter
    function onVisibility() {
      if (document.hidden && heroEntranceState === "playing") {
        window.clearTimeout(timer);
        settleNow();
        cleanup();
      }
    }

    // If DriveSequence begins running immediately, resolve entrance state without jumps
    let runObserver = null;
    if (story) {
      runObserver = new MutationObserver(() => {
        if (story.hasAttribute("data-running")) {
          window.clearTimeout(timer);
          settleNow();
          cleanup();
        }
      });
      runObserver.observe(story, { attributes: true, attributeFilter: ["data-running"] });
    }

    function cleanup() {
      window.removeEventListener("scroll", onEarlyScroll);
      reducedMq.removeEventListener("change", onReducedChange);
      document.removeEventListener("visibilitychange", onVisibility);
      runObserver?.disconnect();
      runObserver = null;
    }

    window.addEventListener("scroll", onEarlyScroll, { passive: true });
    reducedMq.addEventListener("change", onReducedChange);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearTimeout(timer);
      cleanup();
    };
  }, [coverRef]);

  // 2. Desktop fine-pointer damped spatial parallax (self-stopping rAF, zero React setState)
  useEffect(() => {
    const cover = coverRef.current;
    if (!cover || typeof window === "undefined") return undefined;
    const pin = cover.closest(".drive-pin");
    const story = cover.closest(".drive-story");

    const fineMq = window.matchMedia(FINE_POINTER_QUERY);
    const reducedMq = window.matchMedia(REDUCED_QUERY);
    const mobileMq = window.matchMedia(MOBILE_QUERY);

    let inViewport = true;
    let cachedRect = null;
    let rafId = 0;
    let lastNow = 0;

    // Normalized pointer targets [-1, 1] and smoothed currents
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    function isEnabled() {
      return (
        inViewport &&
        !document.hidden &&
        fineMq.matches &&
        !reducedMq.matches &&
        !mobileMq.matches &&
        !cover.inert &&
        !story?.hasAttribute("data-running")
      );
    }

    function writeVars(nx, ny) {
      const gridX = (nx * -3.2).toFixed(2);
      const gridY = (ny * -2.6).toFixed(2);
      const lightX = (nx * 8.5).toFixed(2);
      const lightY = (ny * 7.0).toFixed(2);
      const rigX = (nx * 5.2).toFixed(2);
      const rigY = (ny * 4.2).toFixed(2);

      cover.style.setProperty("--grid-x", `${gridX}px`);
      cover.style.setProperty("--grid-y", `${gridY}px`);
      cover.style.setProperty("--light-x", `${lightX}px`);
      cover.style.setProperty("--light-y", `${lightY}px`);
      cover.style.setProperty("--hero-rig-x", `${rigX}px`);
      cover.style.setProperty("--hero-rig-y", `${rigY}px`);
      if (pin) {
        pin.style.setProperty("--hero-rig-x", `${rigX}px`);
        pin.style.setProperty("--hero-rig-y", `${rigY}px`);
      }
    }

    function resetImmediate() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastNow = 0;
      tx = 0;
      ty = 0;
      cx = 0;
      cy = 0;
      writeVars(0, 0);
    }

    function tick(now) {
      rafId = 0;
      if (!isEnabled()) {
        resetImmediate();
        return;
      }

      const dt = lastNow ? Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000)) : 1 / 60;
      lastNow = now;

      cx = damp(cx, tx, 7.5, dt);
      cy = damp(cy, ty, 7.5, dt);

      const settled = Math.abs(tx - cx) < 0.004 && Math.abs(ty - cy) < 0.004;
      if (settled) {
        cx = tx;
        cy = ty;
        lastNow = 0;
      }

      writeVars(cx, cy);

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function kick() {
      if (!rafId && isEnabled()) {
        lastNow = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    function cacheRect() {
      cachedRect = cover.getBoundingClientRect();
    }

    function onPointerMove(event) {
      if (event.pointerType === "touch" || !isEnabled()) return;
      const rect = cachedRect ?? cover.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      tx = nx;
      ty = ny;
      kick();
    }

    function onPointerLeave() {
      tx = 0;
      ty = 0;
      if (Math.abs(cx) > 0.004 || Math.abs(cy) > 0.004) {
        kick();
      } else {
        resetImmediate();
      }
    }

    function syncState() {
      if (!isEnabled()) {
        resetImmediate();
      } else {
        cacheRect();
      }
    }

    cacheRect();
    writeVars(0, 0);

    const ro = new ResizeObserver(cacheRect);
    ro.observe(cover);

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewport = Boolean(entry?.isIntersecting);
        syncState();
      },
      { threshold: 0 }
    );
    io.observe(cover);

    let attrObs = null;
    if (story) {
      attrObs = new MutationObserver(syncState);
      attrObs.observe(story, { attributes: true, attributeFilter: ["data-running"] });
    }

    cover.addEventListener("pointermove", onPointerMove, { passive: true });
    cover.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", syncState);
    fineMq.addEventListener("change", syncState);
    reducedMq.addEventListener("change", syncState);
    mobileMq.addEventListener("change", syncState);

    return () => {
      resetImmediate();
      ro.disconnect();
      io.disconnect();
      attrObs?.disconnect();
      cover.removeEventListener("pointermove", onPointerMove);
      cover.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", syncState);
      fineMq.removeEventListener("change", syncState);
      reducedMq.removeEventListener("change", syncState);
      mobileMq.removeEventListener("change", syncState);
    };
  }, [coverRef]);
}
