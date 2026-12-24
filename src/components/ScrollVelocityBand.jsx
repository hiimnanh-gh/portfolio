import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const ROVER_WIDTH = 108;
const WHEEL_RADIUS = 8.5;
const WHEEL_CIRCUMFERENCE = 2 * Math.PI * WHEEL_RADIUS;
const RAIL_INSET = 16;

function subscribeReducedMotion(notify) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const BAND_COPY = {
  vi: {
    ariaLabel: "Dải động học tốc độ cuộn trang",
    datumLabel: "TRỤC 01 → 02 · ĐỘNG HỌC",
    segments: [
      { text: "PHẦN MỀM", accent: false },
      { text: "HỆ NHÚNG", accent: false },
      { text: "MÔ PHỎNG 3D", accent: true },
      { text: "ROBOTICS", accent: false },
    ],
    staticHeadline: "PHẦN MỀM · HỆ NHÚNG · MÔ PHỎNG 3D · ROBOTICS",
  },
  en: {
    ariaLabel: "Scroll velocity kinetic divider",
    datumLabel: "SEC 01 → 02 · KINEMATIC DATUM",
    segments: [
      { text: "SOFTWARE", accent: false },
      { text: "EMBEDDED", accent: false },
      { text: "3D CAD", accent: true },
      { text: "ROBOTICS", accent: false },
    ],
    staticHeadline: "SOFTWARE · EMBEDDED · 3D CAD · ROBOTICS",
  },
};

function RoverSvg({ wheelRefs }) {
  const wheelPositions = [22, 54, 86];

  return (
    <svg
      aria-hidden="true"
      width={ROVER_WIDTH}
      height={46}
      viewBox="0 0 108 46"
      fill="none"
      className="block shrink-0"
    >
      {/* Top sensor mast & ultrasonic module */}
      <line x1="78" y1="7" x2="78" y2="17" stroke="#161614" strokeWidth="1.5" />
      <rect
        x="71"
        y="3"
        width="14"
        height="7"
        rx="1.5"
        fill="#FAF8F4"
        stroke="#1B4965"
        strokeWidth="1.5"
      />
      <circle cx="81.5" cy="6.5" r="1.5" fill="#B54624" />
      <path
        d="M88 4.5 A4.5 4.5 0 0 1 88 8.5 M91.5 2.5 A7 7 0 0 1 91.5 10.5"
        stroke="#B54624"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Controller deck (STM32 / Stick'Em block) */}
      <rect
        x="22"
        y="12"
        width="36"
        height="10"
        rx="2"
        fill="#1B4965"
        stroke="#161614"
        strokeWidth="1.5"
      />
      <line x1="27" y1="17" x2="43" y2="17" stroke="#FAF8F4" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="51" cy="17" r="1.75" fill="#B54624" />

      {/* Main perforated Stick'Em mechanical beam chassis */}
      <rect
        x="8"
        y="21"
        width="92"
        height="12"
        rx="2.5"
        fill="#FAF8F4"
        stroke="#161614"
        strokeWidth="1.5"
      />
      {/* Chassis modular pin holes */}
      <circle cx="16" cy="27" r="1.6" fill="#D6D0C4" stroke="#161614" strokeWidth="1" />
      <circle cx="38" cy="27" r="1.6" fill="#D6D0C4" stroke="#161614" strokeWidth="1" />
      <circle cx="70" cy="27" r="1.6" fill="#D6D0C4" stroke="#161614" strokeWidth="1" />
      <circle cx="92" cy="27" r="1.6" fill="#B54624" />

      {/* Axle suspension struts */}
      {wheelPositions.map((cx) => (
        <line
          key={`strut-${cx}`}
          x1={cx}
          y1="33"
          x2={cx}
          y2="36.5"
          stroke="#161614"
          strokeWidth="1.5"
        />
      ))}

      {/* 3 Rotating spoked mechanical wheels */}
      {wheelPositions.map((cx, index) => (
        <g key={`wheel-${cx}`} transform={`translate(${cx} 36.5)`}>
          <g
            ref={(node) => {
              if (wheelRefs) wheelRefs.current[index] = node;
            }}
          >
            <circle
              cx="0"
              cy="0"
              r={WHEEL_RADIUS}
              fill="#FAF8F4"
              stroke="#161614"
              strokeWidth="1.6"
            />
            <circle
              cx="0"
              cy="0"
              r="5.2"
              stroke="#1B4965"
              strokeWidth="1.15"
              strokeDasharray="2 1.8"
            />
            {/* Crosshair spokes make rotation unmistakably legible */}
            <line x1="-6.8" y1="0" x2="6.8" y2="0" stroke="#161614" strokeWidth="1.3" />
            <line x1="0" y1="-6.8" x2="0" y2="6.8" stroke="#161614" strokeWidth="1.3" />
            <circle cx="0" cy="-5.2" r="1.3" fill="#B54624" />
            <circle cx="0" cy="0" r="2.2" fill="#1B4965" />
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function ScrollVelocityBand({ lang = "vi" }) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const anchorRef = useRef(null);
  const bandRef = useRef(null);
  const velocityRef = useRef(null);
  const trackRef = useRef(null);
  const roverRef = useRef(null);
  const wheelRefs = useRef([]);

  const copy = BAND_COPY[lang] ?? BAND_COPY.vi;

  // Compute exact viewport-wide full-bleed geometry without 100vw scrollbar overflow.
  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const band = bandRef.current;
    if (!anchor || !band) return undefined;

    let prevVw = -1;
    let prevLeft = NaN;

    function syncBleed() {
      const docEl = document.documentElement;
      const vw = Math.min(
        docEl.clientWidth,
        Math.floor(docEl.getBoundingClientRect().width)
      );
      const anchorLeft = Math.ceil(anchor.getBoundingClientRect().left + window.scrollX);

      if (vw === prevVw && anchorLeft === prevLeft) return;
      prevVw = vw;
      prevLeft = anchorLeft;

      band.style.width = `${vw}px`;
      band.style.marginLeft = `${-anchorLeft}px`;
    }

    syncBleed();

    let resizeObserver = null;
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(syncBleed);
      resizeObserver.observe(document.documentElement);
      resizeObserver.observe(anchor);
    }
    window.addEventListener("resize", syncBleed, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncBleed);
      band.style.width = "";
      band.style.marginLeft = "";
    };
  }, []);

  // Viewport-gated passive scroll + single-rAF kinetic telemetry & rover loop.
  useEffect(() => {
    const band = bandRef.current;
    const velocityEl = velocityRef.current;
    const trackEl = trackRef.current;
    const roverEl = roverRef.current;

    if (!band || !velocityEl) return undefined;

    if (reducedMotion) {
      velocityEl.textContent = "00 PX/S // SCROLL VELOCITY";
      if (trackEl) trackEl.style.transform = "";
      if (roverEl) roverEl.style.transform = "";
      for (const wheel of wheelRefs.current) {
        if (wheel) wheel.style.transform = "";
      }
      return undefined;
    }

    let isNearViewport = false;
    let listening = false;
    let rafId = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let smoothedSpeed = 0;
    let lastDisplayedSpeed = -1;
    let cachedTrackWidth = trackEl ? trackEl.scrollWidth : 0;

    function writeVelocity(speed) {
      if (speed === lastDisplayedSpeed) return;
      lastDisplayedSpeed = speed;
      velocityEl.textContent = `${String(speed).padStart(2, "0")} PX/S // SCROLL VELOCITY`;
    }

    function updateFrame(now) {
      rafId = 0;

      // Batch DOM reads first to prevent layout thrashing
      const scrollY = window.scrollY;
      const rect = band.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const bandWidth = band.clientWidth;
      const trackWidth = cachedTrackWidth || (trackEl ? trackEl.scrollWidth : bandWidth);

      const dt = Math.max(8, now - lastTime);
      const dy = Math.abs(scrollY - lastScrollY);
      lastScrollY = scrollY;
      lastTime = now;

      if (dy > 0) {
        const instantPxPerSec = (dy / dt) * 1000;
        smoothedSpeed = smoothedSpeed * 0.62 + instantPxPerSec * 0.38;
      } else {
        smoothedSpeed *= 0.78;
        if (smoothedSpeed < 1.5) smoothedSpeed = 0;
      }

      const totalSpan = Math.max(1, vh + rect.height);
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / totalSpan));

      // Batch DOM writes second (compositor-only transforms + direct textContent)
      const displaySpeed = smoothedSpeed < 2 ? 0 : Math.min(9999, Math.round(smoothedSpeed));
      writeVelocity(displaySpeed);

      if (trackEl) {
        const maxTextTravel = Math.max(220, trackWidth - bandWidth * 0.85);
        const textX = -(progress * maxTextTravel);
        trackEl.style.transform = `translate3d(${textX.toFixed(2)}px, 0, 0)`;
      }

      if (roverEl) {
        const usableTravel = Math.max(0, bandWidth - ROVER_WIDTH - RAIL_INSET * 2);
        const travelPx = progress * usableTravel;
        const roverX = RAIL_INSET + travelPx;
        roverEl.style.transform = `translate3d(${roverX.toFixed(2)}px, 0, 0)`;

        const wheelDeg = (travelPx / WHEEL_CIRCUMFERENCE) * 360;
        const rotateCss = `rotate(${wheelDeg.toFixed(1)}deg)`;
        for (const wheel of wheelRefs.current) {
          if (wheel) wheel.style.transform = rotateCss;
        }
      }

      // Keep decaying smoothly back to 00 PX/S after scrolling stops, then halt rAF.
      if (isNearViewport && smoothedSpeed >= 2) {
        rafId = requestAnimationFrame(updateFrame);
      }
    }

    function scheduleFrame() {
      if (!rafId && isNearViewport) {
        rafId = requestAnimationFrame(updateFrame);
      }
    }

    function onScroll() {
      scheduleFrame();
    }

    function onResize() {
      if (trackEl) cachedTrackWidth = trackEl.scrollWidth;
      scheduleFrame();
    }

    function startListening() {
      if (listening) return;
      listening = true;
      lastScrollY = window.scrollY;
      lastTime = performance.now();
      if (trackEl) {
        trackEl.style.willChange = "transform";
        cachedTrackWidth = trackEl.scrollWidth;
      }
      if (roverEl) roverEl.style.willChange = "transform";
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      scheduleFrame();
    }

    function stopListening() {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (trackEl) trackEl.style.willChange = "";
      if (roverEl) roverEl.style.willChange = "";
      smoothedSpeed = 0;
      writeVelocity(0);
    }

    let trackResizeObserver = null;
    if (trackEl && typeof ResizeObserver === "function") {
      trackResizeObserver = new ResizeObserver(() => {
        cachedTrackWidth = trackEl.scrollWidth;
        if (isNearViewport) scheduleFrame();
      });
      trackResizeObserver.observe(trackEl);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isNearViewport = entry.isIntersecting;
        if (isNearViewport) {
          startListening();
        } else {
          stopListening();
        }
      },
      { rootMargin: "180px 0px 180px 0px", threshold: 0 }
    );

    observer.observe(band);

    return () => {
      observer.disconnect();
      trackResizeObserver?.disconnect();
      stopListening();
    };
  }, [reducedMotion, lang]);

  return (
    <div ref={anchorRef} className="w-full py-4 sm:py-6">
      <section
        ref={bandRef}
        aria-label={copy.ariaLabel}
        className="surface-drafting-grid relative overflow-hidden border-y border-hairline bg-recessed/55"
      >
        <span className="sr-only">{copy.staticHeadline}</span>

        {/* Top Telemetry Bar aligned with page content grid */}
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pt-5 sm:px-8 sm:pt-6 lg:px-12">
          <div className="tabular-nums-mono inline-flex items-center gap-2 rounded-studio-sm bg-ink-primary px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] text-sheet">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
            />
            <span ref={velocityRef}>00 PX/S // SCROLL VELOCITY</span>
          </div>

          <span
            aria-hidden="true"
            className="tabular-nums-mono text-[11px] font-medium tracking-[0.06em] text-ink-muted"
          >
            {copy.datumLabel}
          </span>
        </div>

        {/* Giant Kinetic Display Typography */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden py-6 sm:py-8 lg:py-10"
        >
          {reducedMotion ? (
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-8 lg:px-12">
              <p className="font-sans text-[clamp(2.5rem,7vw,5.5rem)] font-bold uppercase leading-[1.04] tracking-[-0.035em] text-ink-primary whitespace-nowrap overflow-hidden text-ellipsis">
                {copy.segments[0].text}
                <span className="mx-3 font-serif font-medium italic text-blueprint">/</span>
                <span className="text-blueprint">{copy.segments[2].text}</span>
                <span className="mx-3 font-serif font-medium italic text-signal">/</span>
                {copy.segments[3].text}
              </p>
            </div>
          ) : (
            <div
              ref={trackRef}
              className="flex w-max items-baseline whitespace-nowrap select-none"
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-baseline">
                  {copy.segments.map((seg, idx) => (
                    <span
                      key={`${dup}-${seg.text}`}
                      className="inline-flex items-baseline font-sans text-[clamp(2.5rem,7vw,5.5rem)] font-bold uppercase leading-[1.02] tracking-[-0.035em]"
                    >
                      <span
                        className={
                          seg.accent
                            ? "font-serif font-medium italic tracking-[-0.02em] text-blueprint"
                            : "text-ink-primary"
                        }
                      >
                        {seg.text}
                      </span>
                      <span
                        className={`mx-5 text-[0.72em] font-light sm:mx-7 ${
                          idx === copy.segments.length - 1
                            ? "text-signal"
                            : "text-hairline"
                        }`}
                      >
                        {idx === copy.segments.length - 1 ? "//" : "·"}
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Hairline Track & Stick'Em Mini Rover */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden pb-3 pt-1"
        >
          {/* Rover riding right above the datum rail */}
          <div className="relative h-[46px] w-full">
            <div
              ref={roverRef}
              className={
                reducedMotion
                  ? "mx-auto flex w-fit justify-center"
                  : "absolute left-0 top-0"
              }
            >
              <RoverSvg wheelRefs={reducedMotion ? null : wheelRefs} />
            </div>
          </div>

          {/* Bottom calibrated drafting hairline rail */}
          <div className="relative h-[7px] w-full border-t border-ink-primary/35">
            <div
              className="h-full w-full opacity-55"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, var(--ink-muted) 0 1px, transparent 1px 16px)",
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
