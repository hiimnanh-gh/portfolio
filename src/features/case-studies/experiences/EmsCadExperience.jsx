import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";

const ROUTE_POINTS = [
  [102, 266],
  [200, 266],
  [200, 174],
  [316, 174],
  [316, 102],
  [456, 102],
  [456, 170],
];
const ROUTE_D = ROUTE_POINTS.map(([x, y], idx) => `${idx === 0 ? "M" : "L"}${x} ${y}`).join(" ");
const SEG_LEN = ROUTE_POINTS.slice(1).map(([x2, y2], idx) => {
  const [x1, y1] = ROUTE_POINTS[idx];
  return Math.hypot(x2 - x1, y2 - y1);
});
const TOTAL_LEN = SEG_LEN.reduce((acc, v) => acc + v, 0);

function sampleRoute(t) {
  const clamped = Math.max(0, Math.min(1, t));
  let dist = clamped * TOTAL_LEN;
  for (let i = 0; i < SEG_LEN.length; i++) {
    if (dist <= SEG_LEN[i] || i === SEG_LEN.length - 1) {
      const ratio = SEG_LEN[i] > 0 ? dist / SEG_LEN[i] : 0;
      const [x1, y1] = ROUTE_POINTS[i];
      const [x2, y2] = ROUTE_POINTS[i + 1];
      return [x1 + (x2 - x1) * ratio, y1 + (y2 - y1) * ratio];
    }
    dist -= SEG_LEN[i];
  }
  return ROUTE_POINTS[ROUTE_POINTS.length - 1];
}

const ROLES = ["admin", "dispatcher", "provider"];

/**
 * Deep Interactive Command Center Experience for EMS-CAD Case Study.
 * - 3 verified web role consoles (Admin, Dispatcher, Provider)
 * - Start / Pause / Continue / Reset / Replay dispatch scenario preserving state across roles
 * - Strictly fictional data & illustrative interface simulation
 */
export default function EmsCadExperience({ copy, reducedMotion }) {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef(null);
  const { isActive } = useAnimationVisibility(rootRef, {
    threshold: 0,
    rootMargin: "100px 0px",
  });

  const [role, setRole] = useState("dispatcher");
  const [phase, setPhase] = useState("idle"); // idle | alert | routing | enroute | arrived
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const timerRef = useRef(null);
  const rafRef = useRef(0);
  const progressRef = useRef(0);
  const lastNowRef = useRef(0);

  const stopLoops = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    lastNowRef.current = 0;
  }, []);

  useEffect(() => stopLoops, [stopLoops]);

  // Suspend RAF/timers cleanly when offscreen, hidden tab, or explicitly paused
  useEffect(() => {
    if (!isActive || paused) {
      stopLoops();
    }
  }, [isActive, paused, stopLoops]);

  // Phase progression when active and unpaused
  useEffect(() => {
    if (!isActive || paused) return undefined;

    if (phase === "alert") {
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        if (reducedMotion) {
          progressRef.current = 1;
          setProgress(1);
          setPhase("arrived");
        } else {
          setPhase("routing");
        }
      }, reducedMotion ? 220 : 480);
      return stopLoops;
    }

    if (phase === "routing") {
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        setPhase("enroute");
      }, 520);
      return stopLoops;
    }

    if (phase === "enroute") {
      if (reducedMotion) {
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          progressRef.current = 1;
          setProgress(1);
          setPhase("arrived");
        }, 60);
        return stopLoops;
      }

      const durationMs = 2800;
      function tick(now) {
        rafRef.current = 0;
        const dt = lastNowRef.current ? Math.min(60, Math.max(4, now - lastNowRef.current)) : 16;
        lastNowRef.current = now;
        const next = Math.min(1, progressRef.current + dt / durationMs);
        progressRef.current = next;
        setProgress(next);

        if (next < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setPhase("arrived");
        }
      }
      lastNowRef.current = 0;
      rafRef.current = requestAnimationFrame(tick);
      return stopLoops;
    }

    return undefined;
  }, [phase, isActive, paused, reducedMotion, stopLoops]);

  const handleStartOrReplay = useCallback(() => {
    stopLoops();
    progressRef.current = 0;
    setProgress(0);
    setPaused(false);
    setPhase("alert");
  }, [stopLoops]);

  const handleTogglePause = useCallback(() => {
    setPaused((prev) => !prev);
  }, []);

  const handleReset = useCallback(() => {
    stopLoops();
    progressRef.current = 0;
    setProgress(0);
    setPaused(false);
    setPhase("idle");
  }, [stopLoops]);

  const [ambX, ambY] = sampleRoute(progress);
  const running = phase === "alert" || phase === "routing" || phase === "enroute";
  const routeShown = phase === "routing" || phase === "enroute" || phase === "arrived";
  const roleData = copy.roles[role];
  const pct = Math.round(progress * 100);

  return (
    <div
      ref={rootRef}
      className="cs-exp cs-exp--ems"
      data-phase={phase}
      data-paused={paused ? "true" : "false"}
      data-role={role}
      data-in-view={isActive ? "true" : "false"}
    >
      {/* Top Command Header */}
      <div className="cs-exp-bar">
        <span className="cs-exp-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBanner}
        </span>

        <div className="cs-role-switcher" role="tablist" aria-label={copy.roleSwitchAria}>
          {ROLES.map((key, idx) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={role === key}
              className="cs-role-btn tabular-nums-mono"
              onClick={() => setRole(key)}
            >
              <span>0{idx + 1}</span>
              <strong>{copy.roles[key].label}</strong>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Operational Role Console + Fictional Dispatch Map */}
      <div className="cs-ems-grid">
        <div className="cs-ems-console" role="tabpanel">
          <div className="cs-ems-console-head">
            <span className="cs-ems-console-code tabular-nums-mono">
              {roleData.moduleTag}
            </span>
            <h3 className="cs-ems-console-title">{roleData.heading}</h3>
            <p className="cs-ems-console-desc">{roleData.summary}</p>
          </div>

          <ul className="cs-ems-list">
            {roleData.items.map((item) => (
              <li key={item.title}>
                <span className="cs-ems-item-label tabular-nums-mono">{item.tag}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="cs-ems-live-card tabular-nums-mono" role="status" aria-live="polite">
            <div className="cs-ems-live-row">
              <span>{copy.scenarioStatusLabel}</span>
              <strong>{paused ? copy.pausedLabel : copy.phaseLabels[phase]}</strong>
            </div>
            <div className="cs-ems-progress-bar" aria-hidden="true">
              <i style={{ transform: `scaleX(${progress})` }} />
            </div>
            <p className="cs-ems-live-text">{copy.phaseDescriptions[phase]}</p>
          </div>
        </div>

        <div className="cs-ems-map-wrap">
          <svg
            viewBox="0 0 600 350"
            className="cs-ems-map"
            role="img"
            aria-label={copy.mapAria}
            fill="none"
          >
            <defs>
              <pattern id={`ems-exp-grid-${uid}`} width="60" height="48" patternUnits="userSpaceOnUse">
                <path
                  d="M4 4 H24 V24 H4 Z M30 4 H56 V18 H30 Z M30 24 H56 V44 H30 Z M4 30 H24 V44 H4 Z"
                  fill="#10212b"
                  stroke="#1d3847"
                  strokeWidth="0.9"
                />
              </pattern>
            </defs>

            <rect width="600" height="350" fill="#08131b" />
            <rect width="600" height="350" fill={`url(#ems-exp-grid-${uid})`} />

            {/* Arterial network */}
            <g stroke="#224557" strokeWidth="8" strokeLinecap="round">
              <path d="M24 102 H576 M24 174 H576 M24 266 H576" />
              <path d="M102 24 V326 M200 24 V326 M316 24 V326 M456 24 V326" />
            </g>

            {/* Admin coverage zone boundary */}
            <rect
              x="60"
              y="50"
              width="472"
              height="254"
              rx="14"
              stroke="#35e5f5"
              strokeOpacity={role === "admin" ? "0.78" : "0.22"}
              strokeWidth={role === "admin" ? "2" : "1.1"}
              strokeDasharray="6 6"
              fill={role === "admin" ? "#35e5f510" : "none"}
            />

            {/* Hospital Hub B */}
            <g transform="translate(508 266)">
              <circle r="13" fill="#0c202c" stroke="#4d8299" strokeWidth="1.5" />
              <path d="M0 -6 V6 M-6 0 H6" stroke="#8ec2d9" strokeWidth="2.4" />
              <text
                x="0"
                y="26"
                textAnchor="middle"
                fill="#76a8be"
                fontSize="8.5"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                HUB-B
              </text>
            </g>

            {/* Hospital Hub A */}
            <g transform="translate(102 266)">
              <circle r="19" fill="#35e5f518" stroke="#35e5f5" strokeWidth="1.4" />
              <circle r="11" fill="#0d2532" stroke="#35e5f5" strokeWidth="1.8" />
              <path d="M0 -5 V5 M-5 0 H5" stroke="#dffbff" strokeWidth="2.4" />
              <text
                x="0"
                y="31"
                textAnchor="middle"
                fill="#a3dde9"
                fontSize="9"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                HUB-A
              </text>
            </g>

            {/* Calculated route */}
            {routeShown && (
              <g>
                <path
                  d={ROUTE_D}
                  stroke="#35e5f5"
                  strokeOpacity="0.22"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  className="cs-ems-route"
                  pathLength="1"
                  d={ROUTE_D}
                  stroke="#ff7a3d"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* Fictional Incident CASE-04 */}
            <g transform="translate(456 170)">
              <circle
                className={phase !== "idle" && isActive && !paused && !reducedMotion ? "cs-ems-pulse" : undefined}
                r={phase !== "idle" ? "25" : "15"}
                stroke={phase === "arrived" ? "#5effbd" : "#ff6825"}
                strokeOpacity={phase !== "idle" ? "0.78" : "0.35"}
                strokeWidth="1.8"
              />
              <circle
                r="11"
                fill={phase === "arrived" ? "#113d32" : "#3b1b12"}
                stroke={phase === "arrived" ? "#5effbd" : "#ff6825"}
                strokeWidth="2"
              />
              <circle r="4" fill={phase === "arrived" ? "#5effbd" : "#fff4db"} />
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fill={phase === "arrived" ? "#9ffad5" : "#ffd0b8"}
                fontSize="9"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {phase === "arrived" ? "CASE-04 · ARRIVED" : "CASE-04"}
              </text>
            </g>

            {/* Moving Simulated Unit AMB-04 */}
            <g transform={`translate(${ambX.toFixed(1)} ${ambY.toFixed(1)})`}>
              <circle
                r={role === "provider" ? "18" : "14"}
                fill="#35e5f526"
                stroke="#35e5f5"
                strokeWidth={role === "provider" ? "2" : "1.4"}
              />
              <rect x="-11" y="-7" width="22" height="14" rx="4" fill="#0a1c27" stroke="#35e5f5" strokeWidth="1.8" />
              <path d="M0 -3.5 V3.5 M-3.5 0 H3.5" stroke="#ff7a3d" strokeWidth="2" />
              <text
                x="0"
                y="-14"
                textAnchor="middle"
                fill="#e4fbff"
                fontSize="8.5"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                AMB-04
              </text>
            </g>

            <text
              x="20"
              y="334"
              fill="#6d95aa"
              fontSize="8.8"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              FICTIONAL GRID // REACT LEAFLET · WS/STOMP
            </text>
            <text
              x="580"
              y="334"
              textAnchor="end"
              fill="#9bc3d6"
              fontSize="8.8"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              {pct}% ROUTE
            </text>
          </svg>

          {/* Controls: Start / Pause / Continue / Reset */}
          <div className="cs-exp-footer">
            <div className="cs-exp-controls">
              <button
                type="button"
                className="cs-ctrl-btn cs-ctrl-btn--primary"
                onClick={handleStartOrReplay}
              >
                <Play size={14} aria-hidden="true" />
                <span>{phase === "arrived" ? copy.replayBtn : copy.startBtn}</span>
              </button>

              {running && (
                <button
                  type="button"
                  className="cs-ctrl-btn"
                  aria-pressed={paused}
                  onClick={handleTogglePause}
                >
                  {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                  <span>{paused ? copy.continueBtn : copy.pauseBtn}</span>
                </button>
              )}

              {phase !== "idle" && (
                <button
                  type="button"
                  className="cs-ctrl-btn"
                  onClick={handleReset}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{copy.resetBtn}</span>
                </button>
              )}
            </div>

            <span className="cs-exp-footnote tabular-nums-mono">
              {copy.fictionalNote}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
