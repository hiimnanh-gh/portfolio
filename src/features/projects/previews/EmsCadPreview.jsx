import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";

const WAYPOINTS = [
  [104, 268],
  [196, 268],
  [196, 174],
  [304, 174],
  [304, 108],
  [444, 108],
  [444, 168],
];

const ROUTE_D = WAYPOINTS.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");

const SEGMENT_LENGTHS = WAYPOINTS.slice(1).map(([x2, y2], i) => {
  const [x1, y1] = WAYPOINTS[i];
  return Math.hypot(x2 - x1, y2 - y1);
});
const TOTAL_LEN = SEGMENT_LENGTHS.reduce((sum, len) => sum + len, 0);

function interpolateRoute(t) {
  const clamped = Math.max(0, Math.min(1, t));
  let target = clamped * TOTAL_LEN;
  for (let i = 0; i < SEGMENT_LENGTHS.length; i++) {
    const segLen = SEGMENT_LENGTHS[i];
    if (target <= segLen || i === SEGMENT_LENGTHS.length - 1) {
      const local = segLen > 0 ? target / segLen : 0;
      const [x1, y1] = WAYPOINTS[i];
      const [x2, y2] = WAYPOINTS[i + 1];
      return [x1 + (x2 - x1) * local, y1 + (y2 - y1) * local];
    }
    target -= segLen;
  }
  return WAYPOINTS[WAYPOINTS.length - 1];
}

const ROLES = ["admin", "dispatcher", "provider"];

/**
 * Interactive illustrative dispatch map for EMS-CAD.
 * Strictly fictional city network & interface simulation — zero external map tiles.
 */
export default function EmsCadPreview({ copy, isActive, reducedMotion }) {
  const uid = useId().replace(/:/g, "");
  const [role, setRole] = useState("dispatcher");
  const [phase, setPhase] = useState("idle"); // idle | alert | routing | enroute | arrived
  const [progress, setProgress] = useState(0);

  const timerRef = useRef(null);
  const rafRef = useRef(0);
  const startTimeRef = useRef(0);
  const progressRef = useRef(0);

  const stopAll = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  useEffect(() => stopAll, [stopAll]);

  // Pause autonomous route motion when scrolled offscreen or hidden tab
  useEffect(() => {
    if (!isActive) {
      stopAll();
    }
  }, [isActive, stopAll]);

  // Drive ambulance movement smoothly via RAF during enroute phase
  useEffect(() => {
    if (!isActive || phase !== "enroute") return undefined;

    if (reducedMotion) {
      progressRef.current = 1;
      timerRef.current = setTimeout(() => {
        setProgress(1);
        setPhase("arrived");
      }, 280);
      return stopAll;
    }

    const durationMs = 2400;
    const baseProgress = progressRef.current;
    startTimeRef.current = performance.now();

    function step(now) {
      rafRef.current = 0;
      const elapsed = now - startTimeRef.current;
      const next = Math.min(1, baseProgress + elapsed / durationMs);
      progressRef.current = next;
      setProgress(next);

      if (next < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setPhase("arrived");
      }
    }

    rafRef.current = requestAnimationFrame(step);
    return stopAll;
  }, [phase, isActive, reducedMotion, stopAll]);

  const startDispatch = useCallback(() => {
    stopAll();
    progressRef.current = 0;
    setProgress(0);
    setPhase("alert");

    if (reducedMotion) {
      timerRef.current = setTimeout(() => {
        progressRef.current = 1;
        setProgress(1);
        setPhase("arrived");
      }, 260);
      return;
    }

    timerRef.current = setTimeout(() => {
      setPhase("routing");
      timerRef.current = setTimeout(() => {
        setPhase("enroute");
      }, 480);
    }, 360);
  }, [reducedMotion, stopAll]);

  const resetDispatch = useCallback(() => {
    stopAll();
    progressRef.current = 0;
    setProgress(0);
    setPhase("idle");
  }, [stopAll]);

  const [ambX, ambY] = interpolateRoute(progress);
  const routeVisible = phase === "routing" || phase === "enroute" || phase === "arrived";
  const incidentHot = phase !== "idle";
  const running = phase === "alert" || phase === "routing" || phase === "enroute";

  const statusText = copy.statuses[phase] ?? copy.statuses.idle;
  const roleNote = copy.roles[role]?.note ?? "";

  return (
    <div className="sc-demo sc-demo--ems" data-phase={phase} data-role={role}>
      {/* Top chrome: fictional simulation badge + 3 lightweight role tabs */}
      <div className="sc-demo-bar">
        <span className="sc-demo-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBadge}
        </span>

        <div className="sc-role-tabs" role="group" aria-label={copy.roleGroupAria}>
          {ROLES.map((key) => (
            <button
              key={key}
              type="button"
              className="sc-role-tab tabular-nums-mono"
              aria-pressed={role === key}
              onClick={() => setRole(key)}
            >
              {copy.roles[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Original SVG City Dispatch Map */}
      <div className="sc-demo-canvas">
        <svg
          viewBox="0 0 600 350"
          className="sc-ems-svg"
          role="img"
          aria-label={copy.mapAria}
          fill="none"
        >
          <defs>
            <pattern id={`ems-blocks-${uid}`} width="60" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M4 4 H24 V24 H4 Z M30 4 H56 V18 H30 Z M30 24 H56 V44 H30 Z M4 30 H24 V44 H4 Z"
                fill="#11222c"
                stroke="#1f3b4a"
                strokeWidth="0.9"
              />
            </pattern>
          </defs>

          <rect width="600" height="350" fill="#09141c" />
          <rect width="600" height="350" fill={`url(#ems-blocks-${uid})`} />

          {/* Main arterial roads */}
          <g stroke="#244656" strokeWidth="8" strokeLinecap="round">
            <path d="M24 108 H576 M24 174 H576 M24 268 H576" />
            <path d="M104 28 V324 M196 28 V324 M304 28 V324 M444 28 V324" />
          </g>
          <g stroke="#142935" strokeWidth="1.2" strokeDasharray="6 6">
            <path d="M24 108 H576 M24 174 H576 M24 268 H576" />
            <path d="M196 28 V324 M304 28 V324 M444 28 V324" />
          </g>

          {/* Service zone boundary (emphasized when Admin role selected) */}
          <rect
            x="64"
            y="54"
            width="456"
            height="252"
            rx="14"
            stroke="#35e5f5"
            strokeOpacity={role === "admin" ? "0.65" : "0.2"}
            strokeWidth={role === "admin" ? "1.8" : "1"}
            strokeDasharray="6 6"
            fill={role === "admin" ? "#35e5f50c" : "none"}
          />

          {/* Secondary hospital station (Hub B) */}
          <g transform="translate(506 268)">
            <circle r="13" fill="#0d222e" stroke="#4f839c" strokeWidth="1.5" />
            <path d="M0 -6 V6 M-6 0 H6" stroke="#85bcd6" strokeWidth="2.4" />
          </g>

          {/* Primary Hospital Hub A (Dispatch Origin) */}
          <g transform="translate(104 268)">
            <circle
              r={role === "provider" || incidentHot ? "20" : "15"}
              fill="#35e5f518"
              stroke="#35e5f5"
              strokeWidth="1.4"
            />
            <circle r="11" fill="#0d2532" stroke="#35e5f5" strokeWidth="1.8" />
            <path d="M0 -5 V5 M-5 0 H5" stroke="#d9fbff" strokeWidth="2.4" />
            <text
              x="0"
              y="32"
              textAnchor="middle"
              fill="#9ed8e6"
              fontSize="9"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              HUB-A
            </text>
          </g>

          {/* Calculated Dispatch Route */}
          {routeVisible && (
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
                className="sc-ems-route"
                pathLength="1"
                d={ROUTE_D}
                stroke="#ff4b6e"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Emergency Incident Target */}
          <g transform="translate(444 168)">
            <circle
              className={incidentHot && isActive && !reducedMotion ? "sc-ems-pulse" : undefined}
              r={incidentHot ? "24" : "15"}
              stroke={phase === "arrived" ? "#5effbd" : "#ff4b6e"}
              strokeOpacity={incidentHot ? "0.75" : "0.35"}
              strokeWidth="1.8"
            />
            <circle
              r="11"
              fill={phase === "arrived" ? "#103b31" : "#3a1220"}
              stroke={phase === "arrived" ? "#5effbd" : "#ff4b6e"}
              strokeWidth="2"
            />
            <circle r="4" fill={phase === "arrived" ? "#5effbd" : "#fff4db"} />
            <text
              x="0"
              y="34"
              textAnchor="middle"
              fill={phase === "arrived" ? "#9cfad4" : "#ffc5d2"}
              fontSize="9"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              {phase === "arrived" ? "CASE-04 · OK" : "CASE-04"}
            </text>
          </g>

          {/* Simulated Ambulance Vehicle Marker */}
          <g transform={`translate(${ambX.toFixed(1)} ${ambY.toFixed(1)})`}>
            <circle
              r="14"
              fill="#35e5f526"
              stroke="#35e5f5"
              strokeWidth="1.4"
            />
            <rect
              x="-11"
              y="-7"
              width="22"
              height="14"
              rx="4"
              fill="#0b1d28"
              stroke="#35e5f5"
              strokeWidth="1.8"
            />
            <path d="M0 -3.5 V3.5 M-3.5 0 H3.5" stroke="#ff4b6e" strokeWidth="2" />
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

          {/* Minimal fictional telemetry coordinate stamp */}
          <text
            x="22"
            y="334"
            fill="#6c93a8"
            fontSize="9"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            GRID 21.02°N · 105.84°E // WS STOMP
          </text>
          <text
            x="578"
            y="334"
            textAnchor="end"
            fill="#8eb8cc"
            fontSize="9"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            {Math.round(progress * 100)}% ROUTE
          </text>
        </svg>
      </div>

      {/* Bottom control & status bar */}
      <div className="sc-demo-footer">
        <div className="sc-demo-status" role="status" aria-live="polite">
          <span className="sc-status-main tabular-nums-mono">{statusText}</span>
          <span className="sc-status-sub">{roleNote}</span>
        </div>

        <div className="sc-demo-controls">
          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--primary"
            aria-pressed={running}
            onClick={startDispatch}
          >
            <Play size={14} aria-hidden="true" />
            <span>{phase === "arrived" ? copy.replayBtn : copy.startBtn}</span>
          </button>

          {phase !== "idle" && (
            <button
              type="button"
              className="sc-demo-btn sc-demo-btn--ghost"
              aria-label={copy.resetBtn}
              onClick={resetDispatch}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>{copy.resetBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
