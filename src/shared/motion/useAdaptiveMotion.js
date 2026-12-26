import { useSyncExternalStore } from "react";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";

const COARSE_POINTER_QUERY = "(pointer: coarse)";

function subscribeCoarse(notify) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia(COARSE_POINTER_QUERY);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
}

function getCoarseSnapshot() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(COARSE_POINTER_QUERY).matches;
}

function getSaveData() {
  if (typeof navigator === "undefined") return false;
  return Boolean(navigator.connection?.saveData);
}

/**
 * Lightweight adaptive motion tier without device-detection libraries or
 * hardware fingerprinting.
 *
 * Tiers:
 * - "reduced":    explicit prefers-reduced-motion: reduce
 * - "simplified": coarse touch pointer or Save-Data mode (shorter transitions, no pointer-followers)
 * - "full":       fine-pointer capable desktop environment
 */
export function useAdaptiveMotion() {
  const reducedMotion = useMotionPreference();
  const isTouch = useSyncExternalStore(subscribeCoarse, getCoarseSnapshot, () => false);
  const saveData = getSaveData();

  const tier = reducedMotion
    ? "reduced"
    : isTouch || saveData
      ? "simplified"
      : "full";

  return {
    reducedMotion,
    isTouch,
    saveData,
    simplified: tier === "simplified",
    tier,
  };
}
