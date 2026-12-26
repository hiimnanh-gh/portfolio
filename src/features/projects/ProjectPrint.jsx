import { memo } from "react";

const EMS_WAYPOINTS = [
  [85, 192, "0ms"],
  [260, 128, "550ms"],
  [435, 128, "1100ms"],
  [489, 193, "1650ms"],
];

function Dispatch() {
  const routePath = "M85 192H174V128H260V64H347V128H435V193H489";
  return (
    <>
      <defs>
        <pattern id="avenue" width="87" height="64" patternUnits="userSpaceOnUse">
          <path
            fill="#29454a"
            stroke="#507073"
            strokeWidth=".7"
            d="M2 2H22V42H2ZM26 2H83V21H26ZM26 25H54V42H26ZM58 25H83V42H58ZM2 46H52V60H2ZM56 46H83V60H56Z"
          />
          <path stroke="#193237" strokeWidth="1" d="M13 2V42M26 12H83M71 25V42M35 46V60" />
        </pattern>
      </defs>

      <g className="ems-parallax-bg">
        <g transform="rotate(-23 300 160) skewX(12)">
          <path fill="url(#avenue)" d="M-400-300H990V680H-400z" />
          <path fill="none" stroke="#0c2127" strokeWidth="44" d="M-150 4Q314-104 354 141T760 240" />
          <path d="M375 128H475M350 193H435" stroke="#557377" strokeWidth="7" />
        </g>
      </g>

      <g className="ems-parallax-mid">
        <g transform="rotate(-23 300 160) skewX(12)">
          <path fill="none" stroke="#ff682545" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" d={routePath} />
          <path
            className="ems-route-base"
            pathLength="1"
            fill="none"
            stroke="#ff7738"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d={routePath}
          />
          <path
            className="ems-signal-packet"
            pathLength="1"
            fill="none"
            stroke="#fff4db"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d={routePath}
          />
          {EMS_WAYPOINTS.map(([x, y, delay]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle
                className="ems-node-pulse"
                r="16"
                fill="none"
                stroke="#ff8a4c"
                strokeWidth="2"
                style={{ "--pulse-delay": delay }}
              />
              <circle r="15" fill="#ff672838" stroke="#ff7738" strokeWidth="1.1" />
              <circle r="5.5" fill="#fff4db" stroke="#ff6825" strokeWidth="2.8" />
            </g>
          ))}
        </g>
      </g>

      <g className="ems-parallax-fg">
        <g transform="translate(26 -3)">
          <ellipse className="ems-pin-ring" cx="246" cy="142" rx="22" ry="9" fill="none" stroke="#ff8a4c" strokeWidth="2" />
          <ellipse cx="246" cy="142" rx="11" ry="4.5" fill="#0b1d22" opacity="0.55" />
          <g className="ems-pin-head">
            <path fill="#ff6825" stroke="#fff4db" strokeWidth="1.5" d="M246 140Q210 101 210 81A36 36 0 0 1 282 81Q282 101 246 140Z" />
            <path stroke="#10262b" strokeWidth="9.5" strokeLinecap="square" d="M246 64V98M229 81H263" />
          </g>
        </g>
      </g>
    </>
  );
}

function CinemaGrid() {
  const rows = [0, 1, 2, 3, 4];
  const cols = [0, 1, 2, 3, 4, 5, 6, 7];
  const reserved = new Set(["1-2", "1-3", "2-4", "2-5", "3-1", "3-2", "3-6"]);
  const selected = new Set(["2-3", "2-2"]);

  return (
    <g>
      {/* Projection Screen Arc */}
      <path
        d="M110 66 Q300 32 490 66"
        fill="none"
        stroke="#fff4db"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M126 76 Q300 48 474 76 L450 112 Q300 94 150 112 Z"
        fill="#ff6825"
        opacity="0.09"
      />
      <text
        x="300"
        y="84"
        textAnchor="middle"
        fill="#9cb8c9"
        fontSize="10"
        letterSpacing="0.18em"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
      >
        SCREEN // SEAT MATRIX
      </text>

      {/* Auditorium Seat Matrix */}
      <g className="cinema-seat-matrix">
        {rows.map((r) =>
          cols.map((c) => {
            const key = `${r}-${c}`;
            const gap = c >= 4 ? 26 : 0;
            const x = 138 + c * 39 + gap;
            const y = 114 + r * 32;
            const isSelected = selected.has(key);
            const isReserved = reserved.has(key);
            return (
              <g key={key} transform={`translate(${x} ${y})`}>
                <rect
                  width="26"
                  height="20"
                  rx="4"
                  fill={isSelected ? "#ff6825" : isReserved ? "#2a4659" : "#0e2230"}
                  stroke={isSelected ? "#fff4db" : isReserved ? "#7ba3bc" : "#3a5c72"}
                  strokeWidth={isSelected ? "1.8" : "1.2"}
                />
                <line
                  x1="5"
                  y1="15"
                  x2="21"
                  y2="15"
                  stroke={isSelected ? "#142f40" : "#8ecae6"}
                  strokeOpacity={isSelected ? "0.8" : "0.35"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            );
          })
        )}
      </g>

      {/* Legend Strip */}
      <g fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="9.5" fill="#9cb8c9">
        <rect x="148" y="284" width="10" height="10" rx="2" fill="#0e2230" stroke="#3a5c72" />
        <text x="164" y="292">OPEN</text>
        <rect x="242" y="284" width="10" height="10" rx="2" fill="#2a4659" stroke="#7ba3bc" />
        <text x="258" y="292">BOOKED</text>
        <rect x="352" y="284" width="10" height="10" rx="2" fill="#ff6825" stroke="#fff4db" />
        <text x="368" y="292" fill="#fff4db">SELECTED</text>
      </g>
    </g>
  );
}

function SmartHomePlan() {
  const nodes = [
    { x: 170, y: 122, label: "DHT22", active: true },
    { x: 356, y: 108, label: "RELAY", active: true },
    { x: 430, y: 212, label: "GPIO", active: false },
    { x: 196, y: 224, label: "LED", active: false },
  ];

  return (
    <g>
      {/* Architectural Floor Plan Shell */}
      <g fill="none" stroke="#8ecae6" strokeOpacity="0.6" strokeWidth="2">
        <rect x="92" y="54" width="416" height="214" rx="4" fill="#0c1f2c" />
        <path d="M92 162 H286 V54 M286 162 H396 V268 M396 154 H508" />
        <path d="M236 162 A24 24 0 0 0 260 138" strokeDasharray="3 3" stroke="#ff8a4c" />
        <path d="M396 196 A22 22 0 0 1 418 218" strokeDasharray="3 3" stroke="#ff8a4c" />
      </g>

      {/* ESP32 Central Hub */}
      <g transform="translate(298 162)">
        <circle className="sh-hub-ring" r="34" fill="none" stroke="#ff6825" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
        <rect x="-24" y="-18" width="48" height="36" rx="5" fill="#142f40" stroke="#ff6825" strokeWidth="2" />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fill="#fff4db"
          fontSize="10"
          fontWeight="600"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          ESP32
        </text>
      </g>

      {/* Signal Links & Device Nodes */}
      {nodes.map((node) => (
        <g key={node.label}>
          <line
            x1="298"
            y1="162"
            x2={node.x}
            y2={node.y}
            stroke={node.active ? "#ff7738" : "#8ecae6"}
            strokeOpacity={node.active ? "0.7" : "0.35"}
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <circle
            cx={node.x}
            cy={node.y}
            r="9"
            fill={node.active ? "#ff682538" : "#142f40"}
            stroke={node.active ? "#ff6825" : "#8ecae6"}
            strokeWidth="1.6"
          />
          <circle cx={node.x} cy={node.y} r="3" fill="#fff4db" />
          <text
            x={node.x}
            y={node.y + 22}
            textAnchor="middle"
            fill="#c9dfeb"
            fontSize="9.5"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
          >
            {node.label}
          </text>
        </g>
      ))}
    </g>
  );
}

function Editor() {
  const eqBars = [
    { x: 244, h: 22, delay: "0ms" },
    { x: 256, h: 36, delay: "120ms" },
    { x: 268, h: 18, delay: "240ms" },
    { x: 280, h: 30, delay: "360ms" },
    { x: 292, h: 24, delay: "480ms" },
  ];

  return (
    <g transform="translate(85 58) skewY(-7)">
      <g className="dt-editor-base">
        <rect width="425" height="255" rx="10" stroke="#91bafc" strokeWidth="1.5" fill="#0b1425" />
        <path stroke="#536381" d="M0 34H425M52 34V255" />
        {["#ff722c", "#ffe2a1", "#99dddb"].map((c, i) => (
          <circle key={c} cx={19 + i * 15} cy="17" r="4" fill={c} />
        ))}
        <rect x="53" y="96" width="371" height="17" fill="#1a2f52" opacity="0.85" />
        {Array.from({ length: 11 }, (_, i) => {
          const x1 = 50 + (i % 3) * 14;
          const w1 = 36 + ((i * 13) % 60);
          const x2 = x1 + w1 + 10;
          const w2 = 40 + ((i * 22) % 85);
          return (
            <g key={i} transform={`translate(21 ${55 + 17 * i})`}>
              <text fill="#7491b9" fontSize="10">{i + 1}</text>
              <path
                className="dt-code-line"
                style={{ "--line-delay": `${i * 35}ms` }}
                stroke={i % 3 ? "#80aee7" : "#ff8254"}
                strokeWidth="6"
                strokeLinecap="round"
                d={`M${x1} -3h${w1}`}
              />
              <path
                className="dt-code-line"
                style={{ "--line-delay": `${i * 35 + 40}ms` }}
                stroke="#cfdeec"
                strokeWidth="6"
                strokeLinecap="round"
                d={`M${x2} -3h${w2}`}
              />
            </g>
          );
        })}
        <rect className="dt-cursor" x="158" y="98" width="3" height="13" rx="1" fill="#ff6825" />
      </g>

      <g className="dt-preview-card">
        <rect x="219" y="108" width="248" height="160" rx="9" fill="#f6f1e6" stroke="#1d2131" strokeWidth="4" />
        <path stroke="#1d213128" strokeWidth="1.5" d="M221 134H465" />
        <circle cx="236" cy="121" r="3.5" fill="#ff6825" />
        <rect x="248" y="118" width="64" height="6" rx="3" fill="#142137" opacity="0.22" />
        <rect x="412" y="117" width="38" height="8" rx="4" fill="#ff6825" opacity="0.28" />
        <path
          d="M352 162L318 192L352 222M404 162L438 192L404 222"
          fill="none"
          stroke="#142137"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M390 155L366 229" stroke="#ff6825" strokeWidth="11" strokeLinecap="round" />
        <g>
          {eqBars.map((bar) => (
            <rect
              key={bar.x}
              className="dt-eq-bar"
              x={bar.x}
              y={224 - bar.h}
              width="7"
              height={bar.h}
              rx="2"
              fill={bar.x === 256 || bar.x === 280 ? "#ff6825" : "#142137"}
              style={{ "--bar-delay": bar.delay }}
            />
          ))}
        </g>
      </g>
    </g>
  );
}

function ArchiveSchematic({ variant }) {
  const labels = {
    "archive-api": ["REST", "AUTH", "EF CORE", "SQL"],
    "archive-mvc": ["AUTH", "MVC", "RAZOR", "SQL"],
    "archive-web": ["UI", "ROUTER", "STATE", "API"],
    "archive-devops": ["BUILD", "TEST", "DOCKER", "DEPLOY"],
  };
  const steps = labels[variant] ?? labels["archive-web"];

  return (
    <g>
      <path
        d="M92 160 H508"
        stroke="#35e5f5"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      {steps.map((step, i) => {
        const x = 90 + i * 116;
        const isAccent = i === 1 || i === 2;
        return (
          <g key={step} transform={`translate(${x} 116)`}>
            <rect
              width="86"
              height="88"
              rx="8"
              fill={isAccent ? "#102838" : "#0c1b26"}
              stroke={isAccent ? "#35e5f5" : "#4b6f86"}
              strokeWidth="1.8"
            />
            <circle cx="43" cy="30" r="8.5" fill={i === 1 ? "#ff3564" : isAccent ? "#35e5f5" : "#254a61"} />
            <text
              x="43"
              y="66"
              textAnchor="middle"
              fill="#f1f5fa"
              fontSize="11"
              fontWeight="600"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              {step}
            </text>
          </g>
        );
      })}
    </g>
  );
}

const plates = {
  "ems-cad": { Component: Dispatch, className: "print-ems" },
  "cinema-management": { Component: CinemaGrid, className: "print-cinema" },
  "smart-home": { Component: SmartHomePlan, className: "print-smarthome" },
  "devtools-suite": { Component: Editor, className: "print-devtools" },
};

export default memo(function ProjectPrint({ id, variant }) {
  const key = variant || id;
  const entry = plates[key];

  return (
    <svg
      className={`print ${entry ? entry.className : "print-archive"}`}
      viewBox="0 0 600 320"
    >
      {entry ? <entry.Component /> : <ArchiveSchematic variant={key} />}
    </svg>
  );
});
