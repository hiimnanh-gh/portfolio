import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, Cpu, Fan, Lightbulb, Minus, Moon, Plus, Sun } from "lucide-react";
import { ROUTES } from "@/app/routes/routePaths";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";

const FLOW_LAYERS = ["ui", "api", "controller", "device"];

/**
 * Deep Interactive House & 4-Layer Signal Trace Experience for Smart Home Case Study.
 * - Room lighting, living brightness slider, animated fan, target temperature, local Day/Night scene
 * - Explicit conceptual 4-layer signal trace: Web Interface -> API/Backend -> ESP32 Controller -> Device
 * - Preserves accurate prototype status; never mutates the website global theme
 */
export default function SmartHomeExperience({ copy, reducedMotion }) {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef(null);
  const { isActive } = useAnimationVisibility(rootRef, {
    threshold: 0,
    rootMargin: "100px 0px",
  });

  const [livingLight, setLivingLight] = useState(true);
  const [brightness, setBrightness] = useState(80);
  const [bedroomLight, setBedroomLight] = useState(false);
  const [fanOn, setFanOn] = useState(true);
  const [scene, setScene] = useState("night"); // local to house SVG only
  const [temp, setTemp] = useState(24);
  const [traceIndex, setTraceIndex] = useState(-1);
  const [lastCommand, setLastCommand] = useState(copy.defaultCommand);

  const timerRef = useRef(null);
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const triggerTrace = useCallback(
    (commandLabel) => {
      clearTimer();
      setLastCommand(commandLabel);
      setTraceIndex(0);
      if (reducedMotion) {
        timerRef.current = setTimeout(() => setTraceIndex(3), 120);
        return;
      }
      let step = 0;
      function advance() {
        step += 1;
        if (step <= 3) {
          setTraceIndex(step);
          timerRef.current = setTimeout(advance, 190);
        }
      }
      timerRef.current = setTimeout(advance, 190);
    },
    [clearTimer, reducedMotion]
  );

  const isNight = scene === "night";
  const livingOpacity = ((brightness / 100) * (isNight ? 0.46 : 0.28)).toFixed(2);
  const fanSpinning = fanOn && isActive && !reducedMotion;

  return (
    <div
      ref={rootRef}
      className="cs-exp cs-exp--smarthome"
      data-scene={scene}
      data-in-view={isActive ? "true" : "false"}
    >
      <div className="cs-exp-bar">
        <span className="cs-exp-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBanner}
        </span>

        <Link to={ROUTES.embedded} className="cs-inline-ext tabular-nums-mono">
          <Cpu size={13} aria-hidden="true" />
          <span>{copy.embeddedLabLink}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>

      <div className="cs-home-layout">
        {/* Interactive House Floor Plan */}
        <div className="cs-home-canvas-wrap">
          <svg
            viewBox="0 0 600 330"
            className="cs-home-svg"
            role="img"
            aria-label={copy.floorplanAria}
            fill="none"
          >
            <defs>
              <radialGradient id={`sh-exp-living-${uid}`} cx="50%" cy="50%" r="62%">
                <stop offset="0%" stopColor="#ffd77a" stopOpacity={livingOpacity} />
                <stop offset="100%" stopColor="#ffd77a" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`sh-exp-bed-${uid}`} cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#7ff0cf" stopOpacity={isNight ? "0.38" : "0.22"} />
                <stop offset="100%" stopColor="#7ff0cf" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="600" height="330" fill={isNight ? "#071418" : "#1a3036"} />
            <rect
              x="50"
              y="36"
              width="500"
              height="256"
              rx="8"
              fill={isNight ? "#0c1d22" : "#213c43"}
              stroke="#3f807b"
              strokeWidth="2"
            />

            {livingLight && (
              <rect x="52" y="38" width="250" height="148" fill={`url(#sh-exp-living-${uid})`} />
            )}
            {bedroomLight && (
              <rect x="304" y="38" width="244" height="148" fill={`url(#sh-exp-bed-${uid})`} />
            )}

            <path
              d="M50 188 H302 V36 M302 188 H550 M302 188 V292"
              stroke="#5cb0a8"
              strokeOpacity="0.65"
              strokeWidth="2"
            />

            <g fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="9.5" fill="#9dd2cb">
              <text x="68" y="60">{copy.rooms.living}</text>
              <text x="320" y="60">{copy.rooms.bedroom}</text>
              <text x="68" y="210">{copy.rooms.kitchen}</text>
              <text x="346" y="210">{copy.rooms.entrance}</text>
            </g>

            {/* ESP32 Links */}
            <g strokeDasharray="5 5" strokeWidth="1.5">
              <line x1="302" y1="188" x2="148" y2="112" stroke={livingLight ? "#ffd77a" : "#447278"} />
              <line x1="302" y1="188" x2="236" y2="124" stroke={fanOn ? "#5effbd" : "#447278"} />
              <line x1="302" y1="188" x2="432" y2="112" stroke={bedroomLight ? "#7ff0cf" : "#447278"} />
              <line x1="302" y1="188" x2="176" y2="248" stroke="#58dfff" strokeOpacity="0.65" />
            </g>

            {/* Living Room Light */}
            <g transform="translate(148 112)">
              <circle
                r="14"
                fill={livingLight ? "#ffd77a32" : "#0e2228"}
                stroke={livingLight ? "#ffd77a" : "#4b7b80"}
                strokeWidth="1.6"
              />
              <circle r="4.5" fill={livingLight ? "#fff4cc" : "#5e8c91"} />
              <text
                x="0"
                y="28"
                textAnchor="middle"
                fill={livingLight ? "#ffe8a3" : "#7fa8a8"}
                fontSize="8.5"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {livingLight ? `LAMP · ${brightness}%` : "LAMP · OFF"}
              </text>
            </g>

            {/* Animated Ceiling Fan */}
            <g transform="translate(236 124)">
              <circle r="18" fill="#0d2228" stroke={fanOn ? "#5effbd" : "#456e73"} strokeWidth="1.4" />
              <g className={fanSpinning ? "cs-fan-blades cs-fan-blades--spin" : "cs-fan-blades"}>
                <path d="M0 -13 C4 -8 4 -2 0 0 C-4 -2 -4 -8 0 -13 Z" fill={fanOn ? "#5effbd" : "#5e878c"} />
                <path d="M0 -13 C4 -8 4 -2 0 0 C-4 -2 -4 -8 0 -13 Z" fill={fanOn ? "#5effbd" : "#5e878c"} transform="rotate(120)" />
                <path d="M0 -13 C4 -8 4 -2 0 0 C-4 -2 -4 -8 0 -13 Z" fill={fanOn ? "#5effbd" : "#5e878c"} transform="rotate(240)" />
              </g>
              <circle r="3" fill="#f5f3ee" />
              <text
                x="0"
                y="31"
                textAnchor="middle"
                fill={fanOn ? "#a8fae0" : "#7fa8a8"}
                fontSize="8.5"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {fanOn ? "FAN · ON" : "FAN · OFF"}
              </text>
            </g>

            {/* Bedroom Lamp */}
            <g transform="translate(432 112)">
              <circle
                r="14"
                fill={bedroomLight ? "#7ff0cf2e" : "#0e2228"}
                stroke={bedroomLight ? "#7ff0cf" : "#4b7b80"}
                strokeWidth="1.6"
              />
              <circle r="4.5" fill={bedroomLight ? "#dffef4" : "#5e8c91"} />
              <text
                x="0"
                y="28"
                textAnchor="middle"
                fill={bedroomLight ? "#c6fced" : "#7fa8a8"}
                fontSize="8.5"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {bedroomLight ? "BED · ON" : "BED · OFF"}
              </text>
            </g>

            {/* Sensor & Scene Readouts */}
            <g transform="translate(176 248)" fontFamily="JetBrains Mono, ui-monospace, monospace">
              <rect x="-56" y="-17" width="112" height="34" rx="5" fill="#0d252c" stroke="#459ca8" strokeWidth="1.3" />
              <text x="0" y="-2" textAnchor="middle" fill="#8ad8e4" fontSize="8">
                DHT22 SIM
              </text>
              <text x="0" y="12" textAnchor="middle" fill="#f5f3ee" fontSize="11" fontWeight="600">
                {temp}°C · 58% RH
              </text>
            </g>

            <g transform="translate(432 248)" fontFamily="JetBrains Mono, ui-monospace, monospace">
              <rect x="-58" y="-17" width="116" height="34" rx="5" fill="#0d252c" stroke="#3c7d78" strokeWidth="1.2" />
              <text x="0" y="-2" textAnchor="middle" fill="#8bbdb8" fontSize="8">
                LOCAL SCENE
              </text>
              <text x="0" y="12" textAnchor="middle" fill="#e6f7f5" fontSize="10" fontWeight="600">
                {isNight ? copy.sceneNight.toUpperCase() : copy.sceneDay.toUpperCase()}
              </text>
            </g>

            {/* ESP32 Controller Node */}
            <g transform="translate(302 188)">
              <rect
                x="-30"
                y="-19"
                width="60"
                height="38"
                rx="6"
                fill="#0d2c30"
                stroke={traceIndex >= 2 ? "#ffd77a" : "#5effbd"}
                strokeWidth="1.8"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#f5f3ee"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                ESP32
              </text>
            </g>
          </svg>

          {/* Device Control Row */}
          <div className="cs-home-controls">
            <div className="cs-home-toggles" role="group" aria-label={copy.controlsAria}>
              <button
                type="button"
                className="cs-ctrl-btn"
                aria-pressed={livingLight}
                onClick={() => {
                  const next = !livingLight;
                  setLivingLight(next);
                  triggerTrace(next ? copy.cmdLivingOn : copy.cmdLivingOff);
                }}
              >
                <Lightbulb size={14} aria-hidden="true" />
                <span>{copy.controls.livingLight}</span>
              </button>

              <button
                type="button"
                className="cs-ctrl-btn"
                aria-pressed={bedroomLight}
                onClick={() => {
                  const next = !bedroomLight;
                  setBedroomLight(next);
                  triggerTrace(next ? copy.cmdBedroomOn : copy.cmdBedroomOff);
                }}
              >
                <Lightbulb size={14} aria-hidden="true" />
                <span>{copy.controls.bedroomLight}</span>
              </button>

              <button
                type="button"
                className="cs-ctrl-btn"
                aria-pressed={fanOn}
                onClick={() => {
                  const next = !fanOn;
                  setFanOn(next);
                  triggerTrace(next ? copy.cmdFanOn : copy.cmdFanOff);
                }}
              >
                <Fan size={14} aria-hidden="true" />
                <span>{copy.controls.fan}</span>
              </button>

              <button
                type="button"
                className="cs-ctrl-btn"
                aria-pressed={isNight}
                onClick={() => {
                  const next = isNight ? "day" : "night";
                  setScene(next);
                  triggerTrace(next === "day" ? copy.cmdSceneDay : copy.cmdSceneNight);
                }}
              >
                {isNight ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
                <span>{isNight ? copy.sceneNight : copy.sceneDay}</span>
              </button>
            </div>

            <div className="cs-home-sliders">
              <label className="cs-slider-label tabular-nums-mono">
                <span>{copy.controls.brightness} ({brightness}%)</span>
                <input
                  type="range"
                  min={20}
                  max={100}
                  step={10}
                  value={brightness}
                  disabled={!livingLight}
                  onChange={(e) => {
                    setBrightness(Number(e.target.value));
                    triggerTrace(`${copy.controls.brightness} → ${e.target.value}%`);
                  }}
                />
              </label>

              <div className="cs-temp-stepper tabular-nums-mono" role="group" aria-label={copy.controls.tempAria}>
                <button
                  type="button"
                  aria-label={copy.controls.tempDown}
                  disabled={temp <= 20}
                  onClick={() => {
                    const next = Math.max(20, temp - 1);
                    setTemp(next);
                    triggerTrace(`Target → ${next}°C`);
                  }}
                >
                  <Minus size={13} aria-hidden="true" />
                </button>
                <span>{temp}°C</span>
                <button
                  type="button"
                  aria-label={copy.controls.tempUp}
                  disabled={temp >= 28}
                  onClick={() => {
                    const next = Math.min(28, temp + 1);
                    setTemp(next);
                    triggerTrace(`Target → ${next}°C`);
                  }}
                >
                  <Plus size={13} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Conceptual 4-Layer Signal Flow Panel */}
        <div className="cs-home-flow">
          <div className="cs-home-flow-head">
            <span className="cs-panel-label tabular-nums-mono">{copy.flowHeading}</span>
            <p className="cs-home-last-cmd tabular-nums-mono" role="status" aria-live="polite">
              {lastCommand}
            </p>
          </div>

          <ol className="cs-home-flow-steps">
            {FLOW_LAYERS.map((layerKey, idx) => {
              const info = copy.flowLayers[layerKey];
              const isHot = traceIndex >= idx && traceIndex !== -1;
              const isCurrent = traceIndex === idx;
              return (
                <li
                  key={layerKey}
                  className="cs-home-flow-step"
                  data-hot={isHot ? "true" : "false"}
                  data-current={isCurrent ? "true" : "false"}
                >
                  <span className="cs-home-flow-num tabular-nums-mono">0{idx + 1}</span>
                  <div>
                    <div className="cs-home-flow-title">
                      <strong>{info.title}</strong>
                      <span className="tabular-nums-mono">{info.status}</span>
                    </div>
                    <p>{info.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
