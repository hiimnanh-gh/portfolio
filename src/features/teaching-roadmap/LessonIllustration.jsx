import { memo, useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import RoboticsRover from "@/features/robot-simulation/RoboticsRover";
import { ROVER_VIEWBOX_WIDTH, ROVER_WHEEL_RADIUS } from "@/features/robot-simulation/useRobotSimulation";

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeInOut(t) {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/* ============================================================================
 * L03 MAZE DEFINITION & REAL BREADTH-FIRST SEARCH (BFS) PATHFINDER
 * Visual walls and BFS solver read the exact same wall set -> zero wall crossings.
 * ============================================================================ */
const MAZE_COLS = 7;
const MAZE_ROWS = 5;
const MAZE_START = [0, 2];
const MAZE_GOAL = [6, 2];

// Wall keys normalized as "c1,r1|c2,r2" between adjacent cells
function wallKey(c1, r1, c2, r2) {
  return c1 < c2 || (c1 === c2 && r1 < r2)
    ? `${c1},${r1}|${c2},${r2}`
    : `${c2},${r2}|${c1},${r1}`;
}

const MAZE_WALL_PAIRS = [
  // Block direct straight corridor along row 2 and craft authentic winding micromouse maze
  [1, 2, 2, 2],
  [1, 1, 2, 1],
  [0, 1, 0, 2],
  [0, 2, 0, 3],
  [1, 2, 1, 3],
  [2, 0, 2, 1],
  [3, 0, 4, 0],
  [2, 2, 3, 2],
  [2, 3, 3, 3],
  [3, 1, 4, 1],
  [3, 2, 4, 2],
  [4, 2, 4, 3],
  [4, 1, 5, 1],
  [4, 2, 5, 2],
  [5, 0, 5, 1],
  [5, 2, 6, 2],
  [5, 3, 5, 4],
  [5, 3, 6, 3],
  [4, 3, 4, 4],
  [2, 3, 2, 4],
  [6, 0, 6, 1],
];

const MAZE_WALL_SET = new Set(MAZE_WALL_PAIRS.map(([a, b, c, d]) => wallKey(a, b, c, d)));

function solveMazeBFS() {
  const startId = `${MAZE_START[0]},${MAZE_START[1]}`;
  const goalId = `${MAZE_GOAL[0]},${MAZE_GOAL[1]}`;
  const queue = [MAZE_START];
  const parent = new Map([[startId, null]]);
  const dirs = [
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, 0],
  ];

  while (queue.length > 0) {
    const [c, r] = queue.shift();
    const id = `${c},${r}`;
    if (id === goalId) break;
    for (const [dc, dr] of dirs) {
      const nc = c + dc;
      const nr = r + dr;
      if (nc < 0 || nc >= MAZE_COLS || nr < 0 || nr >= MAZE_ROWS) continue;
      if (MAZE_WALL_SET.has(wallKey(c, r, nc, nr))) continue;
      const nid = `${nc},${nr}`;
      if (!parent.has(nid)) {
        parent.set(nid, [c, r]);
        queue.push([nc, nr]);
      }
    }
  }

  const path = [];
  let cur = MAZE_GOAL;
  while (cur) {
    path.push(cur);
    cur = parent.get(`${cur[0]},${cur[1]}`);
  }
  path.reverse();
  return path;
}

const MAZE_BFS_PATH = solveMazeBFS();

/* ============================================================================
 * L01 — LOGIC & VISUAL BLOCKS (Repeat 4x: Move forward + Turn right 90 deg)
 * ============================================================================ */
function StageLogicDemo({ vi, active, inView, reducedMotion }) {
  const [replayKey, setReplayKey] = useState(0);
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const cursorRef = useRef(null);
  const iterRef = useRef(null);
  const lockRef = useRef(null);
  const finishedRef = useRef(false);

  const sqX = 278;
  const sqY = 26;
  const sqS = 84;
  // Square vertices starting at bottom-left, tracing clockwise: UP -> RIGHT -> DOWN -> LEFT
  const corners = [
    [sqX, sqY + sqS],
    [sqX, sqY],
    [sqX + sqS, sqY],
    [sqX + sqS, sqY + sqS],
    [sqX, sqY + sqS],
  ];
  const headings = [-90, 0, 90, 180];

  const paintProgress = useCallback(
    (progress) => {
      const root = rootRef.current;
      const p = clamp(progress, 0, 1);

      // 4 equal sides: each side has 72% linear move + 28% 90-degree turn
      const sideFloat = p * 4;
      const sideIdx = Math.min(3, Math.floor(sideFloat));
      const localT = p >= 1 ? 1 : sideFloat - sideIdx;

      let cmd;
      let edgeProgress;
      let angleDeg;
      let cx;
      let cy;

      if (p >= 1) {
        cmd = "done";
        edgeProgress = 1;
        cx = corners[0][0];
        cy = corners[0][1];
        angleDeg = -90;
      } else if (localT < 0.72) {
        cmd = "move";
        const moveT = easeInOut(localT / 0.72);
        edgeProgress = (sideIdx + moveT) / 4;
        const [x0, y0] = corners[sideIdx];
        const [x1, y1] = corners[sideIdx + 1];
        cx = x0 + (x1 - x0) * moveT;
        cy = y0 + (y1 - y0) * moveT;
        angleDeg = headings[sideIdx];
      } else {
        cmd = "turn";
        const turnT = easeInOut((localT - 0.72) / 0.28);
        edgeProgress = (sideIdx + 1) / 4;
        [cx, cy] = corners[sideIdx + 1];
        angleDeg = headings[sideIdx] + 90 * turnT;
      }

      if (root) root.dataset.cmd = cmd;
      if (pathRef.current) {
        pathRef.current.style.strokeDashoffset = String((1 - edgeProgress).toFixed(4));
      }
      if (cursorRef.current) {
        cursorRef.current.setAttribute(
          "transform",
          `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`
        );
      }
      if (iterRef.current) {
        const txt = p >= 1 ? "4/4" : `${sideIdx + 1}/4`;
        if (iterRef.current.textContent !== txt) iterRef.current.textContent = txt;
      }
      if (lockRef.current) {
        lockRef.current.style.opacity = p >= 1 ? "1" : "0";
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (reducedMotion) {
      finishedRef.current = true;
      paintProgress(1);
      return undefined;
    }
    if (!inView || !active) {
      paintProgress(finishedRef.current ? 1 : 0);
      return undefined;
    }

    let raf = 0;
    let lastNow = 0;
    let elapsed = 0;
    const duration = 4.2;
    finishedRef.current = false;

    function tick(now) {
      raf = 0;
      if (document.hidden) {
        lastNow = 0;
        return;
      }
      const dt = lastNow ? clamp((now - lastNow) / 1000, 0.004, 0.05) : 1 / 60;
      lastNow = now;
      elapsed = Math.min(duration, elapsed + dt);
      paintProgress(elapsed / duration);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        finishedRef.current = true;
      }
    }

    function onVis() {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
        lastNow = 0;
      } else if (!finishedRef.current && !raf) {
        raf = requestAnimationFrame(tick);
      }
    }

    paintProgress(0);
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [active, inView, reducedMotion, replayKey, paintProgress]);

  return (
    <div
      ref={rootRef}
      className="lesson-demo lesson-demo-l01"
      data-cmd="done"
      onPointerEnter={() => {
        if (!reducedMotion && finishedRef.current && inView) setReplayKey((k) => k + 1);
      }}
    >
      <svg
        viewBox="0 0 420 138"
        className="lesson-demo-svg"
        role="img"
        aria-label={
          vi
            ? "Minh họa vòng lặp 4 lần vẽ hình vuông kín"
            : "Loop demonstration drawing a closed square in 4 iterations"
        }
      >
        {/* Connected visual command blocks */}
        <g>
          {/* Outer Repeat 4x C-block */}
          <path
            className="l01-block-loop"
            d="M12 16 H204 V42 H46 V100 H204 V122 H12 Z"
            fill="#142F40"
            stroke="#0C1924"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <text x="24" y="33" fill="#FFF4DB" fontSize="11.5" fontWeight="600" fontFamily="JetBrains Mono, ui-monospace, monospace">
            {vi ? "Lặp lại 4 lần" : "Repeat 4×"}
          </text>
          <rect x="158" y="21" width="36" height="16" rx="3" fill="#FF6825" />
          <text
            ref={iterRef}
            x="176"
            y="32.5"
            textAnchor="middle"
            fill="#111"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            4/4
          </text>

          {/* Block 1: Move forward */}
          <g className="l01-cmd-move">
            <rect x="52" y="47" width="146" height="23" rx="4" fill="#FAF8F4" stroke="#161614" strokeWidth="1.4" />
            <circle cx="64" cy="58.5" r="3" fill="#1B4965" />
            <text x="74" y="62.5" fill="#161614" fontSize="11" fontWeight="600" fontFamily="Be Vietnam Pro, sans-serif">
              {vi ? "Tiến thẳng" : "Move forward"}
            </text>
          </g>

          {/* Block 2: Turn right 90 deg */}
          <g className="l01-cmd-turn">
            <rect x="52" y="74" width="146" height="23" rx="4" fill="#FAF8F4" stroke="#161614" strokeWidth="1.4" />
            <circle cx="64" cy="85.5" r="3" fill="#FF6825" />
            <text x="74" y="89.5" fill="#161614" fontSize="11" fontWeight="600" fontFamily="Be Vietnam Pro, sans-serif">
              {vi ? "Rẽ phải 90°" : "Turn right 90°"}
            </text>
          </g>
        </g>

        {/* Connector arrow */}
        <path d="M214 69 H252 M244 62 L252 69 L244 76" stroke="#142F40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Square drawing board */}
        <g>
          <rect x="260" y="10" width="120" height="118" rx="6" fill="#0E2433" stroke="#142F40" strokeWidth="1.4" />
          {/* Blueprint guide */}
          <path
            d={`M${sqX} ${sqY + sqS} V${sqY} H${sqX + sqS} V${sqY + sqS} Z`}
            fill="none"
            stroke="rgba(255, 244, 219, 0.2)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          {/* Live traced square path */}
          <path
            ref={pathRef}
            pathLength="1"
            d={`M${sqX} ${sqY + sqS} V${sqY} H${sqX + sqS} V${sqY + sqS} Z`}
            fill="none"
            stroke="#FF6825"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: 1, strokeDashoffset: 0 }}
          />
          {/* Corner vertices */}
          {corners.slice(0, 4).map(([vx, vy], i) => (
            <circle key={i} cx={vx} cy={vy} r="2.8" fill="#FFF4DB" />
          ))}
          {/* Closed square lock indicator */}
          <circle
            ref={lockRef}
            cx={sqX}
            cy={sqY + sqS}
            r="7.5"
            fill="none"
            stroke="#4EE39E"
            strokeWidth="1.6"
            style={{ opacity: 1 }}
          />
          {/* Directional drawing cursor */}
          <g ref={cursorRef} transform={`translate(${sqX} ${sqY + sqS}) rotate(-90)`}>
            <polygon points="8,0 -5,-5 -2,0 -5,5" fill="#FFF4DB" stroke="#FF6825" strokeWidth="1.3" strokeLinejoin="round" />
          </g>
        </g>
      </svg>

      {!reducedMotion && (
        <button
          type="button"
          className="lesson-replay-btn"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label={vi ? "Phát lại minh họa L01" : "Replay L01 demonstration"}
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>{vi ? "Phát lại" : "Replay"}</span>
        </button>
      )}
    </div>
  );
}

/* ============================================================================
 * L02 — ROBOTICS & SENSORS (Miniature 6-wheel rover stopping at 25 cm rule)
 * ============================================================================ */
function StageSensorDemo({ vi, active, inView, reducedMotion }) {
  const [replayKey, setReplayKey] = useState(0);
  const trackRef = useRef(null);
  const roverRef = useRef(null);
  const thresholdRef = useRef(null);
  const wheelRefs = useRef([]);
  const beamRef = useRef(null);
  const distTextRef = useRef(null);
  const ruleBadgeRef = useRef(null);
  const metricsRef = useRef({ trackW: 320, roverW: 108 });
  const progressRef = useRef(1);
  const finishedRef = useRef(false);

  const paintProgress = useCallback((progress) => {
    const p = clamp(progress, 0, 1);
    progressRef.current = p;
    const eased = easeInOut(p);
    const { trackW, roverW } = metricsRef.current;
    const barrierW = 14;
    const wallX = Math.max(roverW + 36, trackW - barrierW);
    const gapTotal = wallX - roverW;
    // Stop cleanly at 25/80 of remaining span in front of barrier (zero overlap at any width)
    const stopGap = gapTotal * (25 / 80);
    const thresholdX = wallX - stopGap;
    const maxTravelPx = Math.max(0, thresholdX - roverW);
    const xPx = eased * maxTravelPx;
    const distCm = Math.round(80 - eased * 55); // 80 cm -> 25 cm exact stop

    if (thresholdRef.current) {
      thresholdRef.current.style.transform = `translate3d(${thresholdX.toFixed(1)}px, 0, 0)`;
    }
    if (roverRef.current) {
      roverRef.current.style.transform = `translate3d(${xPx.toFixed(1)}px, 0, 0)`;
    }
    const renderedWheelRadius = roverW * (ROVER_WHEEL_RADIUS / ROVER_VIEWBOX_WIDTH);
    const angle = renderedWheelRadius > 0 ? xPx / renderedWheelRadius : 0;
    for (let i = 0; i < wheelRefs.current.length; i += 1) {
      const node = wheelRefs.current[i];
      if (node) node.style.transform = `rotate(${angle.toFixed(3)}rad)`;
    }
    if (beamRef.current) {
      const noseX = xPx + roverW * 0.94;
      beamRef.current.style.transform = `translate3d(${noseX.toFixed(1)}px, 0, 0)`;
      beamRef.current.style.width = `${Math.max(8, wallX - noseX).toFixed(1)}px`;
    }
    if (distTextRef.current) {
      const label = `${distCm} cm`;
      if (distTextRef.current.textContent !== label) distTextRef.current.textContent = label;
    }
    if (ruleBadgeRef.current) {
      ruleBadgeRef.current.dataset.triggered = distCm <= 25 ? "true" : "false";
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const rover = roverRef.current;
    if (!track || !rover) return undefined;

    function measure() {
      metricsRef.current = {
        trackW: Math.max(180, track.clientWidth),
        roverW: Math.max(76, rover.offsetWidth),
      };
      paintProgress(progressRef.current);
    }
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(rover);
    return () => ro.disconnect();
  }, [paintProgress]);

  useEffect(() => {
    if (reducedMotion) {
      finishedRef.current = true;
      paintProgress(1);
      return undefined;
    }
    if (!inView || !active) {
      paintProgress(finishedRef.current ? 1 : 0);
      return undefined;
    }

    let raf = 0;
    let lastNow = 0;
    let elapsed = 0;
    const duration = 3.0;
    finishedRef.current = false;

    function tick(now) {
      raf = 0;
      if (document.hidden) {
        lastNow = 0;
        return;
      }
      const dt = lastNow ? clamp((now - lastNow) / 1000, 0.004, 0.05) : 1 / 60;
      lastNow = now;
      elapsed = Math.min(duration, elapsed + dt);
      paintProgress(elapsed / duration);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        finishedRef.current = true;
      }
    }

    function onVis() {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
        lastNow = 0;
      } else if (!finishedRef.current && !raf) {
        raf = requestAnimationFrame(tick);
      }
    }

    paintProgress(0);
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [active, inView, reducedMotion, replayKey, paintProgress]);

  return (
    <div
      className="lesson-demo lesson-demo-l02"
      data-in-view={inView && active ? "true" : "false"}
      onPointerEnter={() => {
        if (!reducedMotion && finishedRef.current && inView) setReplayKey((k) => k + 1);
      }}
    >
      <div className="l02-stage" aria-hidden="true">
        <div className="l02-top-hud tabular-nums-mono">
          <span ref={ruleBadgeRef} className="l02-rule-chip" data-triggered="false">
            d ≤ 25 → STOP
          </span>
          <span ref={distTextRef} className="l02-dist-readout">80 cm</span>
        </div>

        <div ref={trackRef} className="l02-track">
          {/* Threshold dashed line */}
          <span ref={thresholdRef} className="l02-threshold" />
          {/* Ultrasonic cone */}
          <div ref={beamRef} className="l02-beam">
            <span className="l02-beam-pulse" />
          </div>
          {/* Reused 6-wheel miniature rover */}
          <div ref={roverRef} className="l02-rover-wrap">
            <RoboticsRover wheelRefs={wheelRefs} status={active ? "running" : "idle"} />
          </div>
          {/* Miniature industrial barrier */}
          <span className="l02-barrier" />
        </div>
      </div>

      {!reducedMotion && (
        <button
          type="button"
          className="lesson-replay-btn"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label={vi ? "Phát lại minh họa L02" : "Replay L02 demonstration"}
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>{vi ? "Phát lại" : "Replay"}</span>
        </button>
      )}
    </div>
  );
}

/* ============================================================================
 * L03 — ALGORITHMS & MINI PROJECTS (Real BFS Maze-Solving Rover)
 * ============================================================================ */
function StageMazeDemo({ vi, active, inView, reducedMotion }) {
  const [replayKey, setReplayKey] = useState(0);
  const trailRef = useRef(null);
  const roverRef = useRef(null);
  const stepTextRef = useRef(null);
  const goalRingRef = useRef(null);
  const finishedRef = useRef(false);

  const cellW = 46;
  const cellH = 22;
  const ox = 48;
  const oy = 16;
  const gridW = MAZE_COLS * cellW;
  const gridH = MAZE_ROWS * cellH;

  const cellCenter = (c, r) => [ox + c * cellW + cellW * 0.5, oy + r * cellH + cellH * 0.5];
  const pathPoints = MAZE_BFS_PATH.map(([c, r]) => cellCenter(c, r));
  const pathD = pathPoints
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");

  const totalSegments = Math.max(1, pathPoints.length - 1);

  const paintProgress = useCallback(
    (progress) => {
      const p = clamp(progress, 0, 1);
      const segFloat = p * totalSegments;
      const segIdx = Math.min(totalSegments - 1, Math.floor(segFloat));
      const localT = p >= 1 ? 1 : segFloat - segIdx;

      const [x0, y0] = pathPoints[segIdx];
      const [x1, y1] = pathPoints[segIdx + 1];
      const cx = x0 + (x1 - x0) * localT;
      const cy = y0 + (y1 - y0) * localT;
      const deg = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;

      if (trailRef.current) {
        trailRef.current.style.strokeDashoffset = String((1 - p).toFixed(4));
      }
      if (roverRef.current) {
        roverRef.current.setAttribute(
          "transform",
          `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${deg.toFixed(1)})`
        );
      }
      if (stepTextRef.current) {
        const curStep = Math.min(totalSegments, Math.round(p * totalSegments));
        const txt = `BFS ${String(curStep).padStart(2, "0")}/${String(totalSegments).padStart(2, "0")}`;
        if (stepTextRef.current.textContent !== txt) stepTextRef.current.textContent = txt;
      }
      if (goalRingRef.current) {
        goalRingRef.current.style.opacity = p >= 0.98 ? "1" : "0";
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (reducedMotion) {
      finishedRef.current = true;
      paintProgress(1);
      return undefined;
    }
    if (!inView || !active) {
      paintProgress(finishedRef.current ? 1 : 0);
      return undefined;
    }

    let raf = 0;
    let lastNow = 0;
    let elapsed = 0;
    const duration = 4.4;
    finishedRef.current = false;

    function tick(now) {
      raf = 0;
      if (document.hidden) {
        lastNow = 0;
        return;
      }
      const dt = lastNow ? clamp((now - lastNow) / 1000, 0.004, 0.05) : 1 / 60;
      lastNow = now;
      elapsed = Math.min(duration, elapsed + dt);
      paintProgress(elapsed / duration);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        finishedRef.current = true;
      }
    }

    function onVis() {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
        lastNow = 0;
      } else if (!finishedRef.current && !raf) {
        raf = requestAnimationFrame(tick);
      }
    }

    paintProgress(0);
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [active, inView, reducedMotion, replayKey, paintProgress]);

  const [sx, sy] = cellCenter(MAZE_START[0], MAZE_START[1]);
  const [gx, gy] = cellCenter(MAZE_GOAL[0], MAZE_GOAL[1]);

  return (
    <div
      className="lesson-demo lesson-demo-l03"
      onPointerEnter={() => {
        if (!reducedMotion && finishedRef.current && inView) setReplayKey((k) => k + 1);
      }}
    >
      <svg
        viewBox="0 0 420 144"
        className="lesson-demo-svg"
        role="img"
        aria-label={
          vi
            ? "Minh họa thuật toán BFS tìm đường vượt mê cung không chạm tường"
            : "BFS maze navigation demonstration with valid obstacle-free route"
        }
      >
        <rect x={ox - 6} y={oy - 6} width={gridW + 12} height={gridH + 12} rx="6" fill="#0E2433" stroke="#161614" strokeWidth="1.5" />

        {/* Subtle cell coordinate grid */}
        {Array.from({ length: MAZE_COLS - 1 }, (_, i) => (
          <line
            key={`vc-${i}`}
            x1={ox + (i + 1) * cellW}
            y1={oy}
            x2={ox + (i + 1) * cellW}
            y2={oy + gridH}
            stroke="rgba(255, 244, 219, 0.08)"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: MAZE_ROWS - 1 }, (_, i) => (
          <line
            key={`hc-${i}`}
            x1={ox}
            y1={oy + (i + 1) * cellH}
            x2={ox + gridW}
            y2={oy + (i + 1) * cellH}
            stroke="rgba(255, 244, 219, 0.08)"
            strokeWidth="1"
          />
        ))}

        {/* Outer maze perimeter */}
        <rect x={ox} y={oy} width={gridW} height={gridH} fill="none" stroke="#85A7BA" strokeWidth="2.5" />

        {/* Internal walls rendered from the exact BFS wall dataset */}
        <g stroke="#85A7BA" strokeWidth="2.5" strokeLinecap="round">
          {MAZE_WALL_PAIRS.map(([c1, r1, c2, r2], idx) => {
            if (c1 !== c2) {
              const x = ox + Math.max(c1, c2) * cellW;
              return <line key={idx} x1={x} y1={oy + r1 * cellH} x2={x} y2={oy + (r1 + 1) * cellH} />;
            }
            const y = oy + Math.max(r1, r2) * cellH;
            return <line key={idx} x1={ox + c1 * cellW} y1={y} x2={ox + (c1 + 1) * cellW} y2={y} />;
          })}
        </g>

        {/* Faint reference BFS path + animated highlighted trail */}
        <path d={pathD} fill="none" stroke="rgba(255, 104, 37, 0.2)" strokeWidth="2" strokeDasharray="3 4" />
        <path
          ref={trailRef}
          pathLength="1"
          d={pathD}
          fill="none"
          stroke="#FF7736"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ strokeDasharray: 1, strokeDashoffset: 0 }}
        />

        {/* Start & Goal markers */}
        <circle cx={sx} cy={sy} r="5" fill="#142F40" stroke="#FFF4DB" strokeWidth="1.6" />
        <text x={ox - 12} y={sy + 3} textAnchor="end" fill="#161614" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
          S
        </text>

        <circle ref={goalRingRef} cx={gx} cy={gy} r="9" fill="none" stroke="#4EE39E" strokeWidth="1.8" style={{ opacity: 1 }} />
        <circle cx={gx} cy={gy} r="4.5" fill="#4EE39E" />
        <text x={ox + gridW + 12} y={gy + 3} textAnchor="start" fill="#161614" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
          G
        </text>

        {/* Top-down rover marker */}
        <g ref={roverRef} transform={`translate(${sx} ${sy})`}>
          <rect x="-7" y="-5" width="14" height="10" rx="2.5" fill="#FFF4DB" stroke="#161614" strokeWidth="1.4" />
          <polygon points="7,0 2,-3 2,3" fill="#FF6825" />
        </g>

        {/* Step counter readout */}
        <text
          ref={stepTextRef}
          x={ox + gridW}
          y={oy + gridH + 17}
          textAnchor="end"
          fill="#161614"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          {`BFS ${String(totalSegments).padStart(2, "0")}/${String(totalSegments).padStart(2, "0")}`}
        </text>
      </svg>

      {!reducedMotion && (
        <button
          type="button"
          className="lesson-replay-btn"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label={vi ? "Phát lại minh họa mê cung L03" : "Replay L03 maze demonstration"}
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>{vi ? "Phát lại" : "Replay"}</span>
        </button>
      )}
    </div>
  );
}

export default memo(function LessonIllustration({ index, vi, active, inView, reducedMotion }) {
  if (index === 0) {
    return <StageLogicDemo vi={vi} active={active} inView={inView} reducedMotion={reducedMotion} />;
  }
  if (index === 1) {
    return <StageSensorDemo vi={vi} active={active} inView={inView} reducedMotion={reducedMotion} />;
  }
  return <StageMazeDemo vi={vi} active={active} inView={inView} reducedMotion={reducedMotion} />;
});
