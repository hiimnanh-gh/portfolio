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

      {/* Background city grid with subtle parallax */}
      <g className="ems-parallax-bg">
        <g transform="rotate(-23 300 160) skewX(12)">
          <path fill="url(#avenue)" d="M-400-300H990V680H-400z" />
          <path fill="none" stroke="#0c2127" strokeWidth="44" d="M-150 4Q314-104 354 141T760 240" />
          <path d="M375 128H475M350 193H435" stroke="#557377" strokeWidth="7" />
        </g>
      </g>

      {/* Midground dispatch route, travelling signal packet & pulsing waypoints */}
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

      {/* Foreground location beacon pin */}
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

function Security() {
  const tiers = [
    { n: 2, shift: "24px", depth: -1, delay: "0ms" },
    { n: 1, shift: "0px", depth: 0, delay: "45ms" },
    { n: 0, shift: "-24px", depth: 1, delay: "90ms" },
  ];
  return (
    <>
      {/* Vertical security bus connectors revealed when layers separate */}
      <g className="sec-bus-line" stroke="#ff8a4c" strokeWidth="1.6" fill="none">
        <path d="M180 120V250M420 120V250M300 180V295" />
      </g>

      {tiers.map(({ n, shift, depth, delay }) => (
        <g
          key={n}
          className="sec-layer"
          style={{ "--shift": shift, "--depth": depth, "--layer-delay": delay }}
        >
          <g transform={`translate(300 ${106 + n * 52}) scale(1 .52) rotate(45)`}>
            <rect
              x="-105"
              y="-105"
              width="210"
              height="210"
              rx="18"
              fill={n === 0 ? "var(--metal)" : "#2c2d32"}
              stroke="#111"
              strokeWidth="9"
            />
            <rect
              x="-105"
              y="-105"
              width="210"
              height="210"
              rx="18"
              fill={n === 1 ? "#ff6825" : "none"}
              stroke="#faf7ea"
              strokeWidth="2"
            />

            {/* Layer 2: API gate grid */}
            {n === 2 && (
              <g stroke="#ffffff33" strokeWidth="2" fill="none">
                <rect x="-72" y="-72" width="144" height="144" rx="8" strokeDasharray="6 6" />
                <path d="M-72 0H72M0 -72V72" />
              </g>
            )}

            {/* Layer 1: JWT token circuit traces */}
            {n === 1 && (
              <g stroke="#4b1905" strokeWidth="3" fill="none" opacity="0.65">
                <path d="M-70 -40H-22L0 -18H68M-68 38H-14L12 12H70M-40 -70V-24M42 22V70" />
                <circle cx="-22" cy="-40" r="5" fill="#fff4db" stroke="none" />
                <circle cx="12" cy="12" r="5" fill="#fff4db" stroke="none" />
              </g>
            )}

            {/* Layer 0: Metallic core plate with active engaging padlock */}
            {n === 0 && (
              <g>
                <circle
                  className="sec-verify-ring"
                  pathLength="1"
                  cx="0"
                  cy="6"
                  r="76"
                  fill="none"
                  stroke="#ff6825"
                  strokeWidth="3.5"
                />
                <g fill="#151618">
                  <path
                    className="sec-shackle"
                    d="M-30-16V-36A30 30 0 0 1 30-36V-16"
                    fill="none"
                    stroke="#151618"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <rect x="-45" y="-20" width="90" height="71" rx="10" />
                  <circle className="sec-keyhole" r="10" cy="7" fill="#ff6825" />
                  <path className="sec-keyhole" stroke="#ff6825" strokeWidth="9" strokeLinecap="round" d="M0 8V32" />
                </g>
              </g>
            )}

            {[-85, 85].flatMap((x) =>
              [-85, 85].map((y) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#141516" stroke="#fff4db" strokeWidth="1.5" />
              ))
            )}
          </g>
        </g>
      ))}
    </>
  );
}

function Controller() {
  const signalIndices = [2, 6, 9, 13, 16];
  return (
    <g transform="translate(300 164) scale(1 .8) rotate(-30)">
      <defs>
        <clipPath id="stm32-pkg-clip">
          <rect x="-103" y="-106" width="206" height="206" rx="7" />
        </clipPath>
      </defs>

      {/* PCB traces + animated electrical pulses + sequential pins */}
      {[0, 90, 180, 270].map((a, sideIdx) => (
        <g key={a} transform={`rotate(${a})`}>
          {Array.from({ length: 19 }, (_, i) => {
            const xOff = (i - 9) * 10;
            const traceD = `M0-118v-27l${(i - 9) * 5}-46V-320`;
            const isSignalTrace = signalIndices.includes(i);
            const pinDelay = `${((sideIdx * 19 + i) % 16) * 55}ms`;
            const sigDelay = `${(sideIdx * 320 + i * 95) % 1800}ms`;
            return (
              <g key={i} transform={`translate(${xOff} 0)`}>
                <path stroke="#542310" opacity=".55" strokeWidth="1.35" d={traceD} fill="none" />
                {isSignalTrace && (
                  <path
                    className="pcb-signal"
                    pathLength="1"
                    stroke="#fff4db"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    style={{ "--sig-delay": sigDelay }}
                    d={traceD}
                    fill="none"
                  />
                )}
                <path fill="var(--metal)" stroke="#30180e" d="M-3-90V-131H3V-90Z" />
                <path
                  className="chip-pin-glow"
                  fill="#fff4db"
                  style={{ "--pin-delay": pinDelay }}
                  d="M-2.2-96V-129H2.2V-96Z"
                />
              </g>
            );
          })}
        </g>
      ))}

      {/* Separated cast shadow & elevating chip body */}
      <rect className="chip-shadow" x="-103" y="-100" width="206" height="212" rx="8" fill="#050505" />

      <g className="chip-body">
        <rect x="-103" y="-106" width="206" height="206" rx="7" stroke="#6b6864" strokeWidth="1.5" fill="var(--chip)" />
        {/* Controlled metallic highlight sweep clipped to chip package */}
        <g clipPath="url(#stm32-pkg-clip)">
          <polygon
            className="chip-sheen"
            points="-40,-120 26,-120 -34,120 -100,120"
            fill="#ffffff"
          />
        </g>
        <circle cx="-83" cy="-85" r="7" fill="#151515" stroke="#ff762e" strokeWidth="1.4" />
        <text x="-76" y="-13" fontSize="33" letterSpacing="-2" fontWeight="600" fill="#fff">
          STM32F4
        </text>
        <text x="-74" y="15" fontSize="13" fill="#ddd">
          C11  /  PID  /  CAN
        </text>
        {Array.from({ length: 34 }, (_, i) => (
          <path key={i} stroke="#bbb" strokeWidth={1 + ((i * 7) % 3)} d={`M${i * 4 - 74} 36v25`} />
        ))}
      </g>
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
      {/* Base code editor window */}
      <g className="dt-editor-base">
        <rect width="425" height="255" rx="10" stroke="#91bafc" strokeWidth="1.5" fill="#0b1425" />
        <path stroke="#536381" d="M0 34H425M52 34V255" />
        {["#ff722c", "#ffe2a1", "#99dddb"].map((c, i) => (
          <circle key={c} cx={19 + i * 15} cy="17" r="4" fill={c} />
        ))}
        {/* Active line band */}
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
        {/* Subtle stepping code cursor */}
        <rect className="dt-cursor" x="158" y="98" width="3" height="13" rx="1" fill="#ff6825" />
      </g>

      {/* Split-view utility preview card */}
      <g className="dt-preview-card">
        <rect x="219" y="108" width="248" height="160" rx="9" fill="#f6f1e6" stroke="#1d2131" strokeWidth="4" />
        <path stroke="#1d213128" strokeWidth="1.5" d="M221 134H465" />
        <circle cx="236" cy="121" r="3.5" fill="#ff6825" />
        <rect x="248" y="118" width="64" height="6" rx="3" fill="#142137" opacity="0.22" />
        <rect x="412" y="117" width="38" height="8" rx="4" fill="#ff6825" opacity="0.28" />

        {/* </> code mark */}
        <path
          d="M352 162L318 192L352 222M404 162L438 192L404 222"
          fill="none"
          stroke="#142137"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M390 155L366 229" stroke="#ff6825" strokeWidth="11" strokeLinecap="round" />

        {/* Mini Web Audio API equalizer preview bars */}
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

const plates = {
  "ems-cad": { Component: Dispatch, className: "print-ems" },
  qlkhlt: { Component: Security, className: "print-qlkhlt" },
  "stm32-embedded": { Component: Controller, className: "print-stm32" },
  "devtools-suite": { Component: Editor, className: "print-devtools" },
};

export default memo(function ProjectPrint({ id }) {
  const entry = plates[id];
  if (!entry) return null;
  const { Component: Plate, className } = entry;

  return (
    <svg
      className={`print ${className}`}
      style={{ "--metal": `url(#metal-${id})`, "--chip": `url(#black-${id})` }}
      viewBox="0 0 600 320"
    >
      <defs>
        <linearGradient id={`metal-${id}`} x2="1" y2=".6">
          {["#787f89", "#fff", "#828b99", "#fff", "#adb5bb"].map((color, i) => (
            <stop key={i} offset={i / 4} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id={`black-${id}`} x2=".8" y2="1">
          <stop stopColor="#48494a" />
          <stop offset="1" stopColor="#101112" />
        </linearGradient>
      </defs>
      <Plate />
    </svg>
  );
});
