import { memo, useId } from "react";

const EMS_NODES = [
  [84, 214, "0ms"],
  [248, 146, "550ms"],
  [414, 146, "1100ms"],
  [494, 212, "1650ms"],
];

function EmsCadPreview({ uid }) {
  const patId = `ems-grid-${uid}`;
  const route = "M84 214 H168 V146 H248 V86 H336 V146 H414 V212 H494";

  return (
    <svg
      viewBox="0 0 600 375"
      className="fp-svg fp-svg--ems"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <pattern id={patId} width="84" height="62" patternUnits="userSpaceOnUse">
          <path
            fill="#172d36"
            stroke="#2b4f5c"
            strokeWidth="0.75"
            d="M3 3H24V40H3ZM29 3H80V21H29ZM29 25H54V40H29ZM58 25H80V40H58ZM3 44H50V58H3ZM55 44H80V58H55Z"
          />
        </pattern>
      </defs>

      <rect width="600" height="375" fill="#0b1820" />

      {/* Background city grid layer */}
      <g className="fp-layer-bg">
        <g transform="rotate(-18 300 185) skewX(10)">
          <rect x="-240" y="-180" width="1080" height="740" fill={`url(#${patId})`} />
          <path
            stroke="#08131a"
            strokeWidth="36"
            d="M-120 20 Q290 -70 340 160 T720 265"
          />
          <path stroke="#355e6c" strokeWidth="5" d="M350 146 H475 M340 212 H430" />
        </g>
      </g>

      {/* Dispatch route & moving signal packet */}
      <g className="fp-layer-mid">
        <g transform="rotate(-18 300 185) skewX(10)">
          <path
            d={route}
            stroke="#35e5f5"
            strokeOpacity="0.22"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="fp-ems-route"
            pathLength="1"
            d={route}
            stroke="#ff5c39"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="fp-ems-packet"
            pathLength="1"
            d={route}
            stroke="#fff4db"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {EMS_NODES.map(([x, y, delay]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle
                className="fp-pulse-ring"
                r="15"
                stroke="#35e5f5"
                strokeWidth="1.6"
                style={{ "--pulse-delay": delay }}
              />
              <circle r="11" fill="#ff5c3930" stroke="#ff7a52" strokeWidth="1.2" />
              <circle r="4.5" fill="#fff4db" stroke="#ff5c39" strokeWidth="2.4" />
            </g>
          ))}
        </g>
      </g>

      {/* Foreground operational beacon & role bar */}
      <g className="fp-layer-fg">
        <g transform="translate(268 134)">
          <ellipse className="fp-ems-beacon" cx="0" cy="46" rx="22" ry="8" stroke="#ff7a52" strokeWidth="1.8" />
          <ellipse cx="0" cy="46" rx="10" ry="4" fill="#061016" opacity="0.65" />
          <path
            fill="#ff5c39"
            stroke="#fff4db"
            strokeWidth="1.4"
            d="M0 44 Q-30 11 -30 -7 A30 30 0 0 1 30 -7 Q30 11 0 44Z"
          />
          <path stroke="#0b1820" strokeWidth="7.5" strokeLinecap="square" d="M0 -21 V7 M-14 -7 H14" />
        </g>

        {/* Role status overlay bar (strictly factual: Admin / Dispatcher / Provider web roles) */}
        <g transform="translate(26 24)" fontFamily="JetBrains Mono, ui-monospace, monospace">
          <rect width="268" height="28" rx="4" fill="#08131acc" stroke="#2c4e5c" strokeWidth="1" />
          <circle cx="14" cy="14" r="3.5" fill="#35e5f5" />
          <text x="26" y="17.5" fill="#d8edf5" fontSize="9.5" letterSpacing="0.08em">
            ADMIN · DISPATCH · PROVIDER
          </text>
        </g>

        <g transform="translate(466 322)" fontFamily="JetBrains Mono, ui-monospace, monospace">
          <rect width="108" height="26" rx="4" fill="#08131acc" stroke="#ff5c3966" strokeWidth="1" />
          <text x="54" y="16.5" textAnchor="middle" fill="#ffd9cc" fontSize="9.5" letterSpacing="0.08em">
            WS // STOMP
          </text>
        </g>
      </g>
    </svg>
  );
}

function CinemaPreview() {
  const rows = [0, 1, 2, 3, 4];
  const cols = [0, 1, 2, 3, 4, 5, 6, 7];
  const booked = new Set(["0-3", "0-4", "1-1", "1-2", "1-5", "2-5", "2-6", "3-0", "3-1", "3-7"]);
  const selected = new Set(["2-2", "2-3"]);
  const lockSeat = "2-4";

  return (
    <svg
      viewBox="0 0 600 375"
      className="fp-svg fp-svg--cinema"
      aria-hidden="true"
      fill="none"
    >
      <rect width="600" height="375" fill="#0d111a" />

      {/* Subtle architectural auditorium grid */}
      <g className="fp-layer-bg" opacity="0.32" stroke="#31415c" strokeWidth="0.8">
        <path d="M56 320 L118 74 M544 320 L482 74 M300 62 V330" strokeDasharray="3 6" />
        <path d="M126 78 Q300 44 474 78 L442 132 Q300 108 158 132 Z" fill="#ff3564" opacity="0.16" stroke="none" />
      </g>

      {/* Curved cinema screen & perspective seat matrix */}
      <g className="fp-layer-mid">
        <path
          d="M112 68 Q300 34 488 68"
          stroke="#f5f3ee"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <text
          x="300"
          y="90"
          textAnchor="middle"
          fill="#9ab0cc"
          fontSize="9.5"
          letterSpacing="0.18em"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          SCREEN // SEAT LOCK MATRIX
        </text>

        {rows.map((r) =>
          cols.map((c) => {
            const key = `${r}-${c}`;
            const aisle = c >= 4 ? 26 : 0;
            const spread = 1 + r * 0.025;
            const rawX = 128 + c * 40 + aisle;
            const x = 300 + (rawX - 300) * spread;
            const y = 124 + r * 35;
            const isSelected = selected.has(key);
            const isBooked = booked.has(key);
            const isLock = key === lockSeat;

            return (
              <g key={key} transform={`translate(${x.toFixed(1)} ${y})`}>
                <rect
                  width="27"
                  height="21"
                  rx="4"
                  fill={
                    isSelected
                      ? "#ff3564"
                      : isLock
                        ? "#183344"
                        : isBooked
                          ? "#26354d"
                          : "#121a28"
                  }
                  stroke={
                    isSelected
                      ? "#fff4db"
                      : isLock
                        ? "#35e5f5"
                        : isBooked
                          ? "#6882a8"
                          : "#2f415e"
                  }
                  strokeWidth={isSelected || isLock ? "1.6" : "1.1"}
                />
                <line
                  x1="6"
                  y1="15.5"
                  x2="21"
                  y2="15.5"
                  stroke={isSelected ? "#0d111a" : "#9ab0cc"}
                  strokeOpacity={isSelected ? "0.75" : "0.35"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {isLock && (
                  <rect
                    className="fp-seat-lock"
                    x="-3"
                    y="-3"
                    width="33"
                    height="27"
                    rx="6"
                    stroke="#35e5f5"
                    strokeWidth="1.4"
                    strokeDasharray="5 3"
                  />
                )}
              </g>
            );
          })
        )}
      </g>

      {/* Legend & reservation telemetry */}
      <g className="fp-layer-fg">
        <g
          transform="translate(96 326)"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
          fontSize="9.5"
          fill="#a4b6cc"
        >
          <rect x="0" y="0" width="11" height="11" rx="2" fill="#121a28" stroke="#2f415e" />
          <text x="17" y="9">OPEN</text>

          <rect x="92" y="0" width="11" height="11" rx="2" fill="#26354d" stroke="#6882a8" />
          <text x="109" y="9">BOOKED</text>

          <rect x="196" y="0" width="11" height="11" rx="2" fill="#ff3564" stroke="#fff4db" />
          <text x="213" y="9" fill="#f5f3ee">SELECTED</text>

          <rect x="314" y="0" width="11" height="11" rx="2" fill="#183344" stroke="#35e5f5" />
          <text x="331" y="9" fill="#9bf2fa">LOCKED</text>
        </g>
      </g>
    </svg>
  );
}

function SmartHomePreview() {
  const nodes = [
    { x: 158, y: 128, label: "DHT22 · 24°C", active: true },
    { x: 382, y: 112, label: "RELAY · ON", active: true },
    { x: 454, y: 244, label: "GPIO · BUZZER", active: false },
    { x: 176, y: 256, label: "LED · 70%", active: true },
  ];

  return (
    <svg
      viewBox="0 0 600 375"
      className="fp-svg fp-svg--smarthome"
      aria-hidden="true"
      fill="none"
    >
      <rect width="600" height="375" fill="#091618" />

      {/* Architectural room plan & warm simulated lighting zone */}
      <g className="fp-layer-bg">
        <rect x="74" y="62" width="452" height="248" rx="6" fill="#0d2124" stroke="#2c6060" strokeWidth="1.8" />
        {/* Warm simulated ceiling glow in living room */}
        <rect className="fp-room-glow" x="76" y="64" width="210" height="122" fill="#2ee0a8" opacity="0.09" />
        <path
          d="M74 186 H286 V62 M286 186 H408 V310 M408 176 H526"
          stroke="#4ea89e"
          strokeOpacity="0.62"
          strokeWidth="1.8"
        />
        {/* Door swing arcs */}
        <path d="M236 186 A26 26 0 0 0 262 160" stroke="#5effbd" strokeOpacity="0.5" strokeDasharray="3 3" />
        <path d="M408 214 A24 24 0 0 1 432 238" stroke="#5effbd" strokeOpacity="0.5" strokeDasharray="3 3" />
      </g>

      {/* ESP32 Central Hub + WebSocket signal links */}
      <g className="fp-layer-mid">
        {nodes.map((node) => (
          <g key={node.label}>
            <line
              className={node.active ? "fp-iot-trace" : undefined}
              x1="300"
              y1="186"
              x2={node.x}
              y2={node.y}
              stroke={node.active ? "#3ee6a8" : "#5e9ba8"}
              strokeOpacity={node.active ? "0.8" : "0.35"}
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="10"
              fill={node.active ? "#2ee0a828" : "#112b30"}
              stroke={node.active ? "#5effbd" : "#5e9ba8"}
              strokeWidth="1.5"
            />
            <circle cx={node.x} cy={node.y} r="3.2" fill="#f5f3ee" />
            <text
              x={node.x}
              y={node.y + 24}
              textAnchor="middle"
              fill="#c4e6df"
              fontSize="9.5"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              {node.label}
            </text>
          </g>
        ))}

        <g transform="translate(300 186)">
          <circle className="fp-hub-orbit" r="36" stroke="#3ee6a8" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
          <rect x="-28" y="-20" width="56" height="40" rx="5" fill="#102c30" stroke="#5effbd" strokeWidth="1.8" />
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
      </g>

      {/* Transparent Prototype & Simulation Status Strip */}
      <g className="fp-layer-fg" fontFamily="JetBrains Mono, ui-monospace, monospace">
        <g transform="translate(74 22)">
          <rect width="176" height="24" rx="4" fill="#0d2124" stroke="#3ee6a855" />
          <circle cx="12" cy="12" r="3" fill="#5effbd" />
          <text x="23" y="15.5" fill="#c9f5e6" fontSize="9" letterSpacing="0.08em">
            PROTOTYPE · SIMULATION
          </text>
        </g>
        <text x="526" y="344" textAnchor="end" fill="#89bbb5" fontSize="9.5" letterSpacing="0.06em">
          WI-FI / WEBSOCKET / JSON
        </text>
      </g>
    </svg>
  );
}

function DevToolsPreview({ uid }) {
  const gradId = `dt-swatch-${uid}`;

  return (
    <svg
      viewBox="0 0 600 375"
      className="fp-svg fp-svg--devtools"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#35e5f5" />
          <stop offset="52%" stopColor="#4f7cff" />
          <stop offset="100%" stopColor="#ff3564" />
        </linearGradient>
      </defs>

      <rect width="600" height="375" fill="#0b1019" />

      {/* Split Client-Side Utility Frame */}
      <g className="fp-layer-bg">
        <rect x="34" y="34" width="532" height="306" rx="8" fill="#0f1624" stroke="#2a3a54" strokeWidth="1.5" />
        <path d="M34 68 H566 M304 68 V340" stroke="#24324a" strokeWidth="1.2" />
      </g>

      {/* Left Pane: JSON Formatter & Validator */}
      <g className="fp-layer-mid" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
        <text x="52" y="55" fill="#8ea4c4" fontSize="9.5" letterSpacing="0.08em">
          JSON FORMATTER
        </text>
        <text x="322" y="55" fill="#8ea4c4" fontSize="9.5" letterSpacing="0.08em">
          LIVE PREVIEW · LOCAL
        </text>

        <rect x="35" y="132" width="268" height="22" fill="#18263d" opacity="0.7" />
        <text x="52" y="98" fill="#6b80a1">01</text>
        <text x="78" y="98" fill="#cbd7ea">{"{"}</text>

        <text x="52" y="122" fill="#6b80a1">02</text>
        <text x="92" y="122" fill="#35e5f5">{'"mode"'}</text>
        <text x="138" y="122" fill="#9fb2cc">: </text>
        <text x="150" y="122" fill="#ffd49c">{'"client-side"'}</text>

        <text x="52" y="147" fill="#6b80a1">03</text>
        <text x="92" y="147" fill="#35e5f5">{'"network"'}</text>
        <text x="158" y="147" fill="#9fb2cc">: </text>
        <text x="170" y="147" fill="#5effbd">{'"0 requests"'}</text>
        <rect className="fp-dt-cursor" x="256" y="136" width="2.5" height="14" rx="1" fill="#ff3564" />

        <text x="52" y="172" fill="#6b80a1">04</text>
        <text x="92" y="172" fill="#35e5f5">{'"tools"'}</text>
        <text x="145" y="172" fill="#9fb2cc">: [</text>

        <text x="52" y="196" fill="#6b80a1">05</text>
        <text x="108" y="196" fill="#ffd49c">{'"JSON"'}</text>
        <text x="152" y="196" fill="#9fb2cc">, </text>
        <text x="164" y="196" fill="#ffd49c">{'"SVG"'}</text>
        <text x="200" y="196" fill="#9fb2cc">,</text>

        <text x="52" y="220" fill="#6b80a1">06</text>
        <text x="108" y="220" fill="#ffd49c">{'"Gradient"'}</text>
        <text x="178" y="220" fill="#9fb2cc">, </text>
        <text x="190" y="220" fill="#ffd49c">{'"Badge"'}</text>

        <text x="52" y="244" fill="#6b80a1">07</text>
        <text x="92" y="244" fill="#9fb2cc">],</text>

        <text x="52" y="268" fill="#6b80a1">08</text>
        <text x="92" y="268" fill="#35e5f5">{'"valid"'}</text>
        <text x="145" y="268" fill="#9fb2cc">: </text>
        <text x="157" y="268" fill="#ff6c8e">true</text>

        <text x="52" y="292" fill="#6b80a1">09</text>
        <text x="78" y="292" fill="#cbd7ea">{"}"}</text>
      </g>

      {/* Right Pane: Gradient & SVG Output Card */}
      <g className="fp-layer-fg">
        <g transform="translate(324 88)">
          <rect width="222" height="104" rx="6" fill={`url(#${gradId})`} />
          <rect x="12" y="70" width="108" height="22" rx="4" fill="#090b10bf" />
          <text
            x="22"
            y="84.5"
            fill="#f5f3ee"
            fontSize="9.5"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            135° · #35E5F5
          </text>

          {/* Formatted badge / SVG preview output */}
          <g transform="translate(0 120)">
            <rect width="222" height="108" rx="6" fill="#131c2e" stroke="#2c3e5e" strokeWidth="1.2" />
            <path
              d="M36 36 L20 54 L36 72 M70 36 L86 54 L70 72"
              stroke="#35e5f5"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M58 32 L48 76" stroke="#ff3564" strokeWidth="4.5" strokeLinecap="round" />

            <g transform="translate(110 30)" fontFamily="JetBrains Mono, ui-monospace, monospace">
              <rect width="92" height="18" rx="3" fill="#1c2a44" />
              <text x="8" y="12.5" fill="#9bf2fa" fontSize="8.5">SVG MINIFIED</text>
              <rect y="28" width="92" height="20" rx="3" fill="#ff356422" stroke="#ff356488" />
              <text x="8" y="41.5" fill="#ffd0dc" fontSize="8.5">VALID · 0ms</text>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

const ARTWORK_MAP = {
  "ems-cad": EmsCadPreview,
  "cinema-management": CinemaPreview,
  "smart-home": SmartHomePreview,
  "devtools-suite": DevToolsPreview,
};

/**
 * Reusable project-specific preview renderer.
 * Supports an optional approved screenshot (`imageSrc`) slot so future batches
 * can swap in real captures without modifying the showcase container.
 */
export default memo(function FeaturedArtwork({
  variant,
  imageSrc = null,
  imageAlt = "",
  active = false,
}) {
  const rawUid = useId();
  const uid = rawUid.replace(/:/g, "");
  const Illustration = ARTWORK_MAP[variant] ?? EmsCadPreview;

  return (
    <div
      className="fp-artwork"
      data-variant={variant}
      data-active={active ? "true" : "false"}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="fp-artwork-img"
        />
      ) : (
        <Illustration uid={uid} />
      )}
    </div>
  );
});
