import { memo, useEffect, useRef } from "react";
import { formatHanoiClockLine } from "@/shared/utils/hanoiTime";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";

/**
 * Isolated Hanoi (Asia/Ho_Chi_Minh, UTC+7) live clock.
 * - Updates DOM text directly via ref (zero React tree rerenders).
 * - Refreshes every 30s ONLY while visible & document is not hidden.
 * - Immediately resyncs on tab restore / viewport return.
 */
const HanoiClock = memo(function HanoiClock({ lang = "vi", className = "" }) {
  const timeRef = useRef(null);
  const { isActive } = useAnimationVisibility(timeRef, { rootMargin: "40px 0px" });

  useEffect(() => {
    const node = timeRef.current;
    if (!node) return undefined;

    const writeNow = () => {
      if (timeRef.current) {
        timeRef.current.textContent = formatHanoiClockLine(new Date(), lang);
      }
    };

    writeNow();
    if (!isActive) return undefined;

    let timer = window.setInterval(() => {
      if (!document.hidden) writeNow();
    }, 30000);

    const onVisibility = () => {
      if (document.hidden) {
        window.clearInterval(timer);
        timer = null;
      } else {
        writeNow();
        if (timer === null) {
          timer = window.setInterval(writeNow, 30000);
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [lang, isActive]);

  return (
    <time
      ref={timeRef}
      className={`hanoi-clock tabular-nums-mono ${className}`.trim()}
    >
      {formatHanoiClockLine(new Date(), lang)}
    </time>
  );
});

export default HanoiClock;
