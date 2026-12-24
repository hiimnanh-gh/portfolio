import { useEffect, useRef, useState } from "react";

export function useRevealOnce({
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px",
} = {}) {
  const ref = useRef(null);
  const [reducedMotion] = useState(() =>
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
  const [isVisible, setIsVisible] = useState(() =>
    typeof window === "undefined" ||
    reducedMotion ||
    typeof window.IntersectionObserver !== "function"
  );

  useEffect(() => {
    if (isVisible || !ref.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold, rootMargin });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return { ref, isVisible, reducedMotion };
}
