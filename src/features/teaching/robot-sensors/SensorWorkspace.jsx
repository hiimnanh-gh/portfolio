import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { formatTemplate } from "@/content";
import {
  LANE_LENGTH_CM,
  MAX_OBSTACLE_CM,
  MAX_THRESHOLD_CM,
  MIN_OBSTACLE_CM,
  MIN_THRESHOLD_CM,
  SENSOR_SCENARIOS,
  advanceSensorState,
  createSensorState,
  updateSensorObstacle,
  updateSensorThreshold,
} from "./sensorLogic";

const CODE_LINES = [
  { line: 1, text: "if distance < threshold:" },
  { line: 2, text: "    stop()" },
  { line: 3, text: "    turn_right()" },
  { line: 4, text: "else:" },
  { line: 5, text: "    move_forward()" },
];

export default function SensorWorkspace({ copy, persisted, onPersist }) {
  const uid = useId();
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const draggingRef = useRef(false);
  const { isActive } = useAnimationVisibility(rootRef);
  const { reducedMotion } = useAdaptiveMotion();

  const [sim, setSim] = useState(() => persisted ?? createSensorState(SENSOR_SCENARIOS[0]));
  const [scenarioId, setScenarioId] = useState("standard");
  const simRef = useRef(sim);
  useEffect(() => {
    simRef.current = sim;
    // Persist only on stable non-running transitions to avoid per-frame parent state churn
    if (sim.status !== "running" && sim.status !== "avoiding") {
      onPersist?.(sim);
    }
  }, [sim, onPersist]);

  useEffect(() => {
    return () => {
      const latest = simRef.current;
      if (latest.status === "running" || latest.status === "avoiding") {
        onPersist?.({ ...latest, status: "paused" });
      } else {
        onPersist?.(latest);
      }
    };
  }, [onPersist]);

  // Ref-managed RAF loop — suspends automatically offscreen, hidden tab, paused or finished
  useEffect(() => {
    const activeRun = sim.status === "running" || sim.status === "avoiding";
    if (!activeRun || !isActive || reducedMotion) return undefined;

    let raf = 0;
    let lastNow = 0;

    function tick(now) {
      raf = 0;
      if (document.hidden) {
        lastNow = 0;
        return;
      }
      const dt = lastNow ? Math.min(0.05, Math.max(0.01, (now - lastNow) / 1000)) : 1 / 60;
      lastNow = now;
      const next = advanceSensorState(simRef.current, dt);
      setSim(next);
      if (next.status === "running" || next.status === "avoiding") {
        raf = requestAnimationFrame(tick);
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sim.status, isActive, reducedMotion]);

  function handleStartOrPause() {
    if (sim.status === "running" || sim.status === "avoiding") {
      setSim((prev) => ({ ...prev, status: "paused" }));
      return;
    }
    if (sim.status === "paused") {
      setSim((prev) => ({ ...prev, status: prev.obstacleDetected ? "avoiding" : "running" }));
      return;
    }
    const base =
      sim.status === "turned" || sim.status === "clear_end"
        ? createSensorState({
            thresholdCm: sim.thresholdCm,
            obstacleCm: sim.obstacleCm,
            speedCmS: sim.speedCmS,
          })
        : sim;

    if (reducedMotion) {
      let cur = base;
      for (let i = 0; i < 60 && cur.status !== "turned" && cur.status !== "clear_end"; i += 1) {
        cur = advanceSensorState(cur, 0.16);
      }
      setSim(cur);
      return;
    }
    setSim({ ...base, status: "running" });
  }

  function handleStep() {
    const base =
      sim.status === "turned" || sim.status === "clear_end"
        ? createSensorState({
            thresholdCm: sim.thresholdCm,
            obstacleCm: sim.obstacleCm,
            speedCmS: sim.speedCmS,
          })
        : sim;
    const stepped = advanceSensorState({ ...base, status: base.obstacleDetected ? "avoiding" : "running" }, 0.22);
    setSim({
      ...stepped,
      status: stepped.status === "running" ? "paused" : stepped.status,
    });
  }

  function handleReset() {
    const scenario = SENSOR_SCENARIOS.find((s) => s.id === scenarioId) ?? SENSOR_SCENARIOS[0];
    setSim(createSensorState(scenario));
  }

  function handleSelectScenario(id) {
    setScenarioId(id);
    const sc = SENSOR_SCENARIOS.find((s) => s.id === id) ?? SENSOR_SCENARIOS[0];
    setSim(createSensorState(sc));
  }

  function handlePointerObstacle(event) {
    if (!svgRef.current || sim.obstacleCm === null) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = (event.clientX - rect.left) / rect.width;
    const laneCm = ratio * LANE_LENGTH_CM;
    setSim((prev) => updateSensorObstacle(prev, laneCm));
  }

  const primaryLabel =
    sim.status === "running" || sim.status === "avoiding"
      ? copy.actions.pause
      : sim.status === "paused"
        ? copy.actions.resume
        : copy.actions.start;

  // SVG coordinate projection (viewBox 0 0 600 220 — clean top-down technical arena)
  const cmToX = (cm) => 24 + (cm / LANE_LENGTH_CM) * 552;
  const robotFrontX = cmToX(sim.robotFrontCm);
  const robotBackX = cmToX(sim.robotFrontCm - 18);
  const robotCenterX = (robotFrontX + robotBackX) * 0.5;
  const robotY = 104;
  const obstacleX = sim.obstacleCm !== null ? cmToX(sim.obstacleCm) : 576;
  const thresholdX = sim.obstacleCm !== null ? cmToX(Math.max(18, sim.obstacleCm - sim.thresholdCm)) : null;
  const beamEndX = Math.min(obstacleX, cmToX(Math.min(LANE_LENGTH_CM, sim.robotFrontCm + sim.thresholdCm + 18)));
  const treadShift = (sim.robotFrontCm * 2.5) % 8;

  const feedbackText = formatTemplate(copy.feedback[sim.feedbackKey] ?? copy.feedback.ready, {
    distance: Math.round(sim.distanceCm),
    threshold: sim.thresholdCm,
  });

  return (
    <div ref={rootRef} className="rs-workspace">
      {/* Scenario selector */}
      <div className="rs-scenario-row" role="group" aria-label={copy.scenarioLabel}>
        {SENSOR_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className="cc-mini-chip"
            aria-pressed={scenarioId === sc.id}
            onClick={() => handleSelectScenario(sc.id)}
          >
            {copy.scenarios[sc.id]}
          </button>
        ))}
      </div>

      <div className="rs-layout">
        {/* Left: Live conditional rule + telemetry */}
        <div className="rs-code-col">
          <div className="cc-panel-bar">
            <span className="cc-panel-kicker tabular-nums-mono">{copy.codeHeading}</span>
            <span className="rs-status-pill tabular-nums-mono" data-status={sim.status}>
              {copy.status[sim.status]}
            </span>
          </div>

          <pre className="cc-code-pre tabular-nums-mono" aria-label={copy.codeHeading}>
            <code>
              {CODE_LINES.map(({ line, text }) => {
                const isActiveLine =
                  sim.activeLine === line ||
                  (line === 1 && sim.status !== "idle");
                const isBranchHit =
                  (line === 2 && sim.activeBranch === "if_stop") ||
                  (line === 3 && sim.activeBranch === "if_turn") ||
                  (line === 5 && sim.activeBranch === "else");
                return (
                  <span
                    key={line}
                    className="cc-code-line"
                    data-active={isBranchHit ? "true" : isActiveLine ? "cond" : "false"}
                  >
                    <span className="cc-code-ln" aria-hidden="true">
                      {String(line).padStart(2, "0")}
                    </span>
                    <span className="cc-code-text">{text}</span>
                  </span>
                );
              })}
            </code>
          </pre>

          <dl className="rs-telemetry tabular-nums-mono">
            <div>
              <dt>{copy.distanceLabel}</dt>
              <dd data-alert={sim.obstacleDetected ? "true" : "false"}>
                {Math.round(sim.distanceCm)} {copy.unitCm}
              </dd>
            </div>
            <div>
              <dt>{copy.thresholdLabel}</dt>
              <dd>{sim.thresholdCm} cm</dd>
            </div>
          </dl>
        </div>

        {/* Right: Interactive Educational Robot Viewport */}
        <div className="rs-stage-col">
          <svg
            ref={svgRef}
            className="rs-svg"
            viewBox="0 0 600 220"
            role="img"
            aria-label={formatTemplate(copy.stageAria, {
              distance: Math.round(sim.distanceCm),
              threshold: sim.thresholdCm,
            })}
            onPointerMove={(e) => {
              if (draggingRef.current) handlePointerObstacle(e);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
          >
            {/* Top-down technical guide lanes & distance ruler */}
            <line x1="24" y1={robotY} x2="576" y2={robotY} className="rs-lane-center" strokeWidth="1.2" strokeDasharray="6 6" />
            <line x1="24" y1="178" x2="576" y2="178" className="rs-floor-line" strokeWidth="1.8" />
            {[0, 20, 40, 60, 80, 100, 120].map((mark) => {
              const mx = cmToX(mark);
              return (
                <g key={mark}>
                  <line x1={mx} y1="178" x2={mx} y2="186" className="rs-tick-line" strokeWidth="1.5" />
                  <text x={mx} y="202" textAnchor="middle" className="rs-ruler-label">
                    {mark}
                  </text>
                </g>
              );
            })}

            {/* Threshold detection line */}
            {thresholdX !== null && (
              <g>
                <line
                  x1={thresholdX}
                  y1="32"
                  x2={thresholdX}
                  y2="176"
                  className="rs-threshold-line"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <text x={thresholdX} y="22" textAnchor="middle" className="rs-threshold-tag">
                  d = {sim.thresholdCm} cm
                </text>
              </g>
            )}

            {/* Ultrasonic sensor detection cone */}
            {sim.headingDeg < 45 && (
              <polygon
                points={`${robotFrontX},${robotY} ${beamEndX},${robotY - 28} ${beamEndX},${robotY + 28}`}
                className="rs-beam"
                data-alert={sim.obstacleDetected ? "true" : "false"}
              />
            )}

            {/* Original top-down 2-wheel educational mobile robot with NA emblem */}
            <g transform={`translate(${robotCenterX.toFixed(1)}, ${robotY}) rotate(${sim.headingDeg})`}>
              {/* Left & right side drive wheels (top-down view with moving tread ticks) */}
              {[-24, 24].map((wy) => (
                <g key={wy} transform={`translate(-4, ${wy})`}>
                  <rect x="-15" y="-5" width="30" height="10" rx="3" className="rs-wheel" />
                  <line x1={-10 + treadShift} y1="-4" x2={-10 + treadShift} y2="4" className="rs-wheel-spoke" strokeWidth="1.6" />
                  <line x1={-2 + treadShift} y1="-4" x2={-2 + treadShift} y2="4" className="rs-wheel-spoke" strokeWidth="1.6" />
                  <line x1={6 + treadShift} y1="-4" x2={6 + treadShift} y2="4" className="rs-wheel-spoke" strokeWidth="1.6" />
                </g>
              ))}
              {/* Main compact chassis */}
              <rect x="-34" y="-19" width="68" height="38" rx="9" className="rs-bot-chassis" />
              {/* NA identity mark */}
              <text x="-6" y="4" textAnchor="middle" className="rs-bot-badge">
                NA
              </text>
              {/* Front ultrasonic twin sensor module */}
              <rect x="30" y="-12" width="10" height="24" rx="3" className="rs-bot-sensor" />
              <circle cx="36" cy="-5" r="2.6" className="rs-bot-lens" />
              <circle cx="36" cy="5" r="2.6" className="rs-bot-lens" />
              {/* Heading direction arrow */}
              <polygon points="48,0 41,-5 41,5" className="rs-bot-arrow" />
            </g>

            {/* Draggable obstacle block */}
            {sim.obstacleCm !== null && (
              <g
                transform={`translate(${obstacleX}, 54)`}
                className="rs-obstacle"
                tabIndex={0}
                role="slider"
                aria-label={copy.obstacleLabel}
                aria-valuemin={MIN_OBSTACLE_CM}
                aria-valuemax={MAX_OBSTACLE_CM}
                aria-valuenow={sim.obstacleCm}
                aria-valuetext={`${sim.obstacleCm} cm`}
                onPointerDown={(e) => {
                  draggingRef.current = true;
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                  handlePointerObstacle(e);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    setSim((prev) => updateSensorObstacle(prev, prev.obstacleCm - 4));
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    setSim((prev) => updateSensorObstacle(prev, prev.obstacleCm + 4));
                  }
                }}
              >
                <rect x="0" y="0" width="22" height="100" rx="4" className="rs-obstacle-box" />
                <line x1="6" y1="16" x2="16" y2="26" className="rs-obstacle-stripe" strokeWidth="2.5" />
                <line x1="6" y1="45" x2="16" y2="55" className="rs-obstacle-stripe" strokeWidth="2.5" />
                <line x1="6" y1="74" x2="16" y2="84" className="rs-obstacle-stripe" strokeWidth="2.5" />
              </g>
            )}
          </svg>

          <p className="rs-drag-hint">{copy.dragHint}</p>

          {/* Controls */}
          <div className="rs-sliders-grid">
            <div className="cc-slider-field">
              <div className="cc-slider-head">
                <label htmlFor={`${uid}-thresh`} className="cc-slider-label">
                  {copy.thresholdLabel}
                </label>
                <output htmlFor={`${uid}-thresh`} className="cc-slider-value tabular-nums-mono">
                  {sim.thresholdCm} cm
                </output>
              </div>
              <input
                id={`${uid}-thresh`}
                type="range"
                min={MIN_THRESHOLD_CM}
                max={MAX_THRESHOLD_CM}
                step={2}
                value={sim.thresholdCm}
                aria-valuetext={`${sim.thresholdCm} cm`}
                onChange={(e) => setSim((prev) => updateSensorThreshold(prev, Number(e.target.value)))}
                className="teach-range"
              />
            </div>

            <div className="cc-slider-field" data-disabled={sim.obstacleCm === null ? "true" : "false"}>
              <div className="cc-slider-head">
                <label htmlFor={`${uid}-obs`} className="cc-slider-label">
                  {copy.obstacleLabel}
                </label>
                <output htmlFor={`${uid}-obs`} className="cc-slider-value tabular-nums-mono">
                  {sim.obstacleCm === null ? copy.obstacleClear : `${sim.obstacleCm} cm`}
                </output>
              </div>
              <input
                id={`${uid}-obs`}
                type="range"
                min={MIN_OBSTACLE_CM}
                max={MAX_OBSTACLE_CM}
                step={2}
                value={sim.obstacleCm ?? MAX_OBSTACLE_CM}
                disabled={sim.obstacleCm === null}
                aria-valuetext={sim.obstacleCm === null ? copy.obstacleClear : `${sim.obstacleCm} cm`}
                onChange={(e) => setSim((prev) => updateSensorObstacle(prev, Number(e.target.value)))}
                className="teach-range"
              />
            </div>
          </div>

          <div className="vp-action-bar">
            <button type="button" className="teach-btn teach-btn--primary" onClick={handleStartOrPause}>
              {sim.status === "running" || sim.status === "avoiding" ? (
                <Pause size={16} aria-hidden="true" />
              ) : (
                <Play size={16} aria-hidden="true" />
              )}
              <span>{primaryLabel}</span>
            </button>
            <button type="button" className="teach-btn teach-btn--secondary" onClick={handleStep}>
              <StepForward size={16} aria-hidden="true" />
              <span>{copy.actions.step}</span>
            </button>
            <button type="button" className="teach-btn teach-btn--ghost" onClick={handleReset}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{copy.actions.reset}</span>
            </button>
          </div>
        </div>
      </div>

      <div
        className="lab-feedback-bar"
        data-tone={sim.status === "turned" || sim.status === "clear_end" ? "success" : sim.obstacleDetected ? "warning" : "info"}
        role="status"
        aria-live="polite"
      >
        {feedbackText}
      </div>
    </div>
  );
}
