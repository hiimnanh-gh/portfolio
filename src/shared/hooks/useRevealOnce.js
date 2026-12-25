import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "./useMotionPreference";

export function useRevealOnce({
  threshold = 0.08,
  rootMargin = "160px 0px",
} = {}) {
  const ref = useRef(null);
  const reducedMotion = useMotionPreference();
  const [revealed, setRevealed] = useState(
    () => typeof window === "undefined" || typeof window.IntersectionObserver !== "function"
  );

  const isVisible = reducedMotion || revealed;

  useEffect(() => {
    const node = ref.current;
    if (isVisible || !node) return undefined;

    // Immediate reveal if already at/above viewport (e.g., fast anchor jumps or reload mid-page)
    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 180) {
      queueMicrotask(() => setRevealed(true));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 160)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return { ref, isVisible, reducedMotion };
}
