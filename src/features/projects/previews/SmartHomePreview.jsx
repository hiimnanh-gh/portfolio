import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Fan, Lightbulb, Minus, Moon, Plus, Sun } from "lucide-react";

const FLOW_NODES = ["Web UI", "API", "ESP32", "Device"];

/**
 * Interactive architectural floor-plan simulation for Smart Home (ongoing prototype).
 * - Localized room illumination, animated ceiling fan, local Day/Night scene toggle
 * - Conceptual data flow strip (Web UI -> API -> ESP32 -> Device)
 * - Strictly labeled as a simulation; never mutates the website global theme
 */
export default function SmartHomePreview({ copy, isActive, reducedMotion }) {
  const uid = useId().replace(/:/g, "");
  const [livingLight, setLivingLight] = useState(true);
  const [bedroomLight, setBedroomLight] = useState(false);
  const [fanOn, setFanOn] = useState(true);
  const [scene, setScene] = useState("night"); // day | night (local to house illustration only)
  const [targetTemp, setTargetTemp] = useState(24);
  const [signalStep, setSignalStep] = useState(-1);

  const signalTimerRef = useRef(null);

  const clearSignal = useCallback(() => {
    if (signalTimerRef.current) {
      clearTimeout(signalTimerRef.current);
      signalTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearSignal, [clearSignal]);

  const pulseSignal = useCallback(() => {
    clearSignal();
    setSignalStep(0);
    if (reducedMotion) {
      signalTimerRef.current = setTimeout(() => setSignalStep(3), 120);
      return;
    }
    let step = 0;
    function next() {
      step += 1;
      if (step <= 3) {
        setSignalStep(step);
        signalTimerRef.current = setTimeout(next, 140);
      } else {
        signalTimerRef.current = setTimeout(() => setSignalStep(-1), 600);
      }
    }
    signalTimerRef.current = setTimeout(next, 140);
  }, [clearSignal, reducedMotion]);

  const toggleLiving = () => {
    setLivingLight((v) => !v);
    pulseSignal();
  };
  const toggleBedroom = () => {
    setBedroomLight((v) => !v);
    pulseSignal();
  };
  const toggleFan = () => {
    setFanOn((v) => !v);
    pulseSignal();
  };
  const toggleScene = () => {
    setScene((s) => (s === "night" ? "day" : "night"));
    pulseSignal();
  };
  const adjustTemp = (delta) => {
    setTargetTemp((t) => Math.max(20, Math.min(28, t + delta)));
    pulseSignal();
  };

  const isNight = scene === "night";
  const fanSpinning = fanOn && isActive && !reducedMotion;

  return (
    <div
      className="sc-demo sc-demo--smarthome"
      data-scene={scene}
      data-in-view={isActive ? "true" : "false"}
    >
      <div className="sc-demo-bar">
        <span className="sc-demo-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBadge}
        </span>

        {/* Conceptual chain: Web UI -> API -> ESP32 -> Device */}
        <ol className="sc-iot-chain tabular-nums-mono" aria-label={copy.chainAria}>
          {FLOW_NODES.map((node, idx) => (
            <li key={node} data-hot={signalStep >= idx && signalStep !== -1 ? "true" : "false"}>
              <span>{node}</span>
              {idx < FLOW_NODES.length - 1 && <i aria-hidden="true">→</i>}
            </li>
          ))}
        </ol>
      </div>

      {/* Architectural House Floor Plan SVG */}
      <div className="sc-demo-canvas">
        <svg
          viewBox="0 0 600 330"
          className="sc-home-svg"
          role="img"
          aria-label={copy.floorplanAria}
          fill="none"
        >
          <defs>
            <radialGradient id={`living-glow-${uid}`} cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#ffd77a" stopOpacity={isNight ? "0.42" : "0.24"} />
              <stop offset="100%" stopColor="#ffd77a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`bed-glow-${uid}`} cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#7ff0cf" stopOpacity={isNight ? "0.34" : "0.2"} />
              <stop offset="100%" stopColor="#7ff0cf" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Local Day / Night ambient exterior backdrop */}
          <rect
            width="600"
            height="330"
            fill={isNight ? "#071317" : "#182d33"}
          />

          {/* Outer house envelope */}
          <rect
            x="54"
            y="38"
            width="492"
            height="252"
            rx="8"
            fill={isNight ? "#0b1c20" : "#1f3940"}
            stroke="#3d7b77"
            strokeWidth="2"
          />

          {/* Localized room light zones */}
          {livingLight && (
            <rect x="56" y="40" width="246" height="146" fill={`url(#living-glow-${uid})`} />
          )}
          {bedroomLight && (
            <rect x="304" y="40" width="240" height="146" fill={`url(#bed-glow-${uid})`} />
          )}

          {/* Interior architectural walls */}
          <path
            d="M54 188 H302 V38 M302 188 H546 M302 188 V290"
            stroke="#59aba3"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          {/* Door swing arcs */}
          <path d="M254 188 A28 28 0 0 0 282 160" stroke="#5effbd" strokeOpacity="0.45" strokeDasharray="3 3" />
          <path d="M302 214 A26 26 0 0 1 328 240" stroke="#5effbd" strokeOpacity="0.45" strokeDasharray="3 3" />

          {/* Room labels */}
          <g fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="9.5" fill="#9dd2cb">
            <text x="72" y="62">{copy.rooms.living}</text>
            <text x="320" y="62">{copy.rooms.bedroom}</text>
            <text x="72" y="210">{copy.rooms.kitchen}</text>
            <text x="346" y="210">{copy.rooms.entrance}</text>
          </g>

          {/* Dashed control links from ESP32 hub */}
          <g strokeDasharray="5 5" strokeWidth="1.5">
            <line x1="302" y1="188" x2="152" y2="112" stroke={livingLight ? "#ffd77a" : "#447278"} />
            <line x1="302" y1="188" x2="238" y2="124" stroke={fanOn ? "#5effbd" : "#447278"} />
            <line x1="302" y1="188" x2="432" y2="112" stroke={bedroomLight ? "#7ff0cf" : "#447278"} />
            <line x1="302" y1="188" x2="176" y2="246" stroke="#58dfff" strokeOpacity="0.65" />
          </g>

          {/* Living room lamp node */}
          <g transform="translate(152 112)">
            <circle
              r="14"
              fill={livingLight ? "#ffd77a30" : "#0e2228"}
              stroke={livingLight ? "#ffd77a" : "#4b7b80"}
              strokeWidth="1.6"
            />
            <circle r="4.5" fill={livingLight ? "#fff3cc" : "#5e8c91"} />
            <text
              x="0"
              y="28"
              textAnchor="middle"
              fill={livingLight ? "#ffe8a3" : "#7fa8a8"}
              fontSize="8.5"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              {livingLight ? "LAMP · ON" : "LAMP · OFF"}
            </text>
          </g>

          {/* Living room animated ceiling fan */}
          <g transform="translate(238 124)">
            <circle
              r="18"
              fill="#0d2228"
              stroke={fanOn ? "#5effbd" : "#456e73"}
              strokeWidth="1.4"
            />
            <g className={fanSpinning ? "sc-fan-blades sc-fan-blades--spin" : "sc-fan-blades"}>
              <path
                d="M0 -13 C4 -8 4 -2 0 0 C-4 -2 -4 -8 0 -13 Z"
                fill={fanOn ? "#5effbd" : "#5e878c"}
              />
              <path
                d="M0 -13 C4 -8 4 -2 0 0 C-4 -2 -4 -8 0 -13 Z"
                fill={fanOn ? "#5effbd" : "#5e878c"}
                transform="rotate(120)"
              />
              <path
                d="M0 -13 C4 -8 4 -2 0 0 C-4 -2 -4 -8 0 -13 Z"
                fill={fanOn ? "#5effbd" : "#5e878c"}
                transform="rotate(240)"
              />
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

          {/* Bedroom light node */}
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

          {/* Kitchen DHT22 temperature sensor readout */}
          <g transform="translate(176 246)" fontFamily="JetBrains Mono, ui-monospace, monospace">
            <rect x="-56" y="-17" width="112" height="34" rx="5" fill="#0d252c" stroke="#459ca8" strokeWidth="1.3" />
            <text x="0" y="-2" textAnchor="middle" fill="#8ad8e4" fontSize="8">
              DHT22 TARGET
            </text>
            <text x="0" y="12" textAnchor="middle" fill="#f5f3ee" fontSize="11" fontWeight="600">
              {targetTemp}°C · 58% RH
            </text>
          </g>

          {/* Entrance status indicator */}
          <g transform="translate(432 246)" fontFamily="JetBrains Mono, ui-monospace, monospace">
            <rect x="-58" y="-17" width="116" height="34" rx="5" fill="#0d252c" stroke="#3c7d78" strokeWidth="1.2" />
            <text x="0" y="-2" textAnchor="middle" fill="#8bbdb8" fontSize="8">
              SCENE MODE
            </text>
            <text x="0" y="12" textAnchor="middle" fill="#e6f7f5" fontSize="10" fontWeight="600">
              {isNight ? copy.sceneNight.toUpperCase() : copy.sceneDay.toUpperCase()}
            </text>
          </g>

          {/* Central ESP32 Controller Board */}
          <g transform="translate(302 188)">
            <rect
              x="-30"
              y="-19"
              width="60"
              height="38"
              rx="6"
              fill="#0d2c30"
              stroke={signalStep >= 2 ? "#ffd77a" : "#5effbd"}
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
      </div>

      {/* Compact Device Controls */}
      <div className="sc-demo-footer sc-demo-footer--wrap">
        <div className="sc-iot-controls" role="group" aria-label={copy.controlsAria}>
          <button
            type="button"
            className="sc-iot-toggle"
            aria-pressed={livingLight}
            onClick={toggleLiving}
          >
            <Lightbulb size={14} aria-hidden="true" />
            <span>{copy.controls.livingLight}</span>
          </button>

          <button
            type="button"
            className="sc-iot-toggle"
            aria-pressed={bedroomLight}
            onClick={toggleBedroom}
          >
            <Lightbulb size={14} aria-hidden="true" />
            <span>{copy.controls.bedroomLight}</span>
          </button>

          <button
            type="button"
            className="sc-iot-toggle"
            aria-pressed={fanOn}
            onClick={toggleFan}
          >
            <Fan size={14} aria-hidden="true" />
            <span>{copy.controls.fan}</span>
          </button>

          <button
            type="button"
            className="sc-iot-toggle"
            aria-pressed={isNight}
            onClick={toggleScene}
          >
            {isNight ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
            <span>{isNight ? copy.sceneNight : copy.sceneDay}</span>
          </button>
        </div>

        <div className="sc-temp-control tabular-nums-mono" role="group" aria-label={copy.controls.tempAria}>
          <button
            type="button"
            className="sc-temp-btn"
            aria-label={copy.controls.tempDown}
            onClick={() => adjustTemp(-1)}
            disabled={targetTemp <= 20}
          >
            <Minus size={13} aria-hidden="true" />
          </button>
          <span aria-live="polite">{targetTemp}°C</span>
          <button
            type="button"
            className="sc-temp-btn"
            aria-label={copy.controls.tempUp}
            onClick={() => adjustTemp(1)}
            disabled={targetTemp >= 28}
          >
            <Plus size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
