import { useEffect, useState } from "react";

/**
 * Tracks whether a DOM element is actively visible (in viewport AND browser tab visible).
 * Keeps offscreen and hidden-tab animation work at zero.
 */
export function useAnimationVisibility(
  ref,
  { threshold = 0, rootMargin = "0px" } = {}
) {
  const [inViewport, setInViewport] = useState(() => typeof IntersectionObserver !== "function");
  const [tabVisible, setTabVisible] = useState(
    () => typeof document === "undefined" || !document.hidden
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const io = typeof IntersectionObserver === "function" && new IntersectionObserver(
      ([entry]) => {
        setInViewport(Boolean(entry?.isIntersecting));
      },
      { threshold, rootMargin }
    );

    const onVisibility = () => {
      setTabVisible(!document.hidden);
    };

    if (io) io.observe(node);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ref, threshold, rootMargin]);

  return {
    inViewport,
    tabVisible,
    isActive: inViewport && tabVisible,
  };
}
