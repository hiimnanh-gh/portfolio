import { useSyncExternalStore } from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(notify) {
  if (typeof window === "undefined") return () => {};
  const m = window.matchMedia(REDUCED_QUERY);
  m.addEventListener("change", notify);
  return () => m.removeEventListener("change", notify);
}

export function getReducedSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_QUERY).matches;
}

export function useLessonMotion() {
  return useSyncExternalStore(subscribeReduced, getReducedSnapshot, () => false);
}
