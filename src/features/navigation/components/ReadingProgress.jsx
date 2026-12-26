import { useEffect, useRef } from "react";
import { useNavigation } from "react-router";

/**
 * Lightweight 2px reading progress indicator anchored to the bottom hairline
 * of the sticky header. Uses passive scroll + ResizeObserver (recalculates
 * after lazy-loaded sections expand document height) and never competes with
 * the route-loading bar during navigation transitions.
 */
export default function ReadingProgress({ pathname }) {
  const barRef = useRef(null);
  const navigation = useNavigation();
  const isRouteLoading = navigation.state === "loading";

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || typeof window === "undefined") return undefined;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = null;

    function paint() {
      frame = null;
      if (!barRef.current || document.hidden) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const ratio =
        scrollable > 8
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      barRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      barRef.current.dataset.active = ratio > 0.002 ? "true" : "false";
    }

    function schedule() {
      if (document.hidden || reducedMq.matches) return;
      if (frame === null) {
        frame = requestAnimationFrame(paint);
      }
    }

    let ro = null;

    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
      ro = null;
      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    }

    function sync() {
      stop();
      if (reducedMq.matches || isRouteLoading) {
        if (barRef.current) {
          barRef.current.style.transform = "scaleX(0)";
          barRef.current.dataset.active = "false";
        }
        return;
      }

      if (!document.hidden) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule, { passive: true });
        if (typeof ResizeObserver === "function" && document.body) {
          ro = new ResizeObserver(schedule);
          ro.observe(document.body);
        }
        schedule();
      }
    }

    // Clear previous route ratio immediately before painting the incoming route
    bar.style.transform = "scaleX(0)";
    bar.dataset.active = "false";

    sync();
    document.addEventListener("visibilitychange", sync);
    reducedMq.addEventListener("change", sync);

    return () => {
      document.removeEventListener("visibilitychange", sync);
      reducedMq.removeEventListener("change", sync);
      stop();
    };
  }, [pathname, isRouteLoading]);

  return (
    <div
      className="nav-progress-track"
      aria-hidden="true"
      data-hidden={isRouteLoading ? "true" : "false"}
    >
      <div
        ref={barRef}
        className="nav-progress-bar"
        data-active="false"
      />
    </div>
  );
}
