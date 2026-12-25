import { memo, useId } from "react";
import {
  ROVER_VIEWBOX_HEIGHT,
  ROVER_VIEWBOX_WIDTH,
  ROVER_WHEEL_RADIUS,
} from "../hooks/useRobotSimulation";

const WHEEL_CENTERS = [37, 92, 147];
const TREAD_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);
const SPOKE_ANGLES = [0, 72, 144, 216, 288];

export default memo(function RoboticsRover({
  wheelRefs,
  bodyRef,
  status = "idle",
  phase = "idle",
  className = "",
}) {
  const uid = useId();
  const shellGradId = `${uid}-shell`;
  const orangeGradId = `${uid}-orange`;
  const frameGradId = `${uid}-frame`;
  const rimGradId = `${uid}-rim`;

  const ledTone =
    status === "stopped"
      ? "#4EE39E"
      : phase === "approaching"
        ? "#FF6825"
        : status === "running"
          ? "#FF9F5A"
          : "#6BD3FF";

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${ROVER_VIEWBOX_WIDTH} ${ROVER_VIEWBOX_HEIGHT}`}
      fill="none"
      className={`robotics-rover block h-auto w-full select-none ${className}`.trim()}
      data-status={status}
      data-phase={phase}
    >
      <defs>
        <linearGradient id={shellGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7E4" />
          <stop offset="65%" stopColor="#EAE3D3" />
          <stop offset="100%" stopColor="#CFC6B3" />
        </linearGradient>
        <linearGradient id={orangeGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF8647" />
          <stop offset="55%" stopColor="#FF6825" />
          <stop offset="100%" stopColor="#C94612" />
        </linearGradient>
        <linearGradient id={frameGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2B3640" />
          <stop offset="100%" stopColor="#12181E" />
        </linearGradient>
        <linearGradient id={rimGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6E1D5" />
          <stop offset="50%" stopColor="#9AA4AD" />
          <stop offset="100%" stopColor="#5D6770" />
        </linearGradient>
      </defs>

      {/* Ground contact shadow */}
      <ellipse cx="93" cy="80.5" rx="76" ry="3.8" fill="#050D13" opacity="0.62" />

      {/* Far-side wheel silhouettes establishing 6-wheel depth */}
      <g opacity="0.58">
        {WHEEL_CENTERS.map((cx) => (
          <circle key={`far-${cx}`} cx={cx + 5} cy="64.5" r="12.5" fill="#09131B" stroke="#1E303E" strokeWidth="1" />
        ))}
      </g>

      {/* Articulated rocker-bogie suspension arms */}
      <g className="rover-suspension" strokeLinecap="round" strokeLinejoin="round">
        {/* Rear bogie link */}
        <path d="M37 66 L61 48 L92 66" stroke="#85929C" strokeWidth="4.2" />
        <path d="M37 66 L61 48 L92 66" stroke="#18222B" strokeWidth="1.5" />
        {/* Main rocker beam to front hub */}
        <path d="M61 48 L119 46 L147 66" stroke="#A6B0B8" strokeWidth="4.4" />
        <path d="M61 48 L119 46 L147 66" stroke="#18222B" strokeWidth="1.5" />
        {/* Pivot fasteners */}
        <circle cx="61" cy="48" r="4.2" fill="#2A353F" stroke="#E5DEC9" strokeWidth="1.2" />
        <circle cx="119" cy="46" r="4.2" fill="#FF6825" stroke="#12181E" strokeWidth="1.2" />
      </g>

      {/* Suspended chassis body (receives smooth pitch & gentle idle breathing) */}
      <g ref={bodyRef} className="rover-body-group">
        <g className="rover-idle-chassis">
          {/* Lower dark carbon truss frame */}
          <path
            d="M15 44 L24 38 H162 L171 45 V53 H15 Z"
            fill={`url(#${frameGradId})`}
            stroke="#090E13"
            strokeWidth="1.6"
          />
          {/* Truss lightening cutouts */}
          <rect x="27" y="43" width="18" height="5" rx="1.2" fill="#0C1720" stroke="#4D5B66" strokeWidth="0.8" />
          <rect x="52" y="43" width="22" height="5" rx="1.2" fill="#0C1720" stroke="#4D5B66" strokeWidth="0.8" />
          <rect x="112" y="43" width="22" height="5" rx="1.2" fill="#0C1720" stroke="#4D5B66" strokeWidth="0.8" />
          <rect x="140" y="43" width="17" height="5" rx="1.2" fill="#0C1720" stroke="#4D5B66" strokeWidth="0.8" />

          {/* Exposed central STM32 controller PCB bay */}
          <rect x="78" y="34" width="32" height="15" rx="2" fill="#133144" stroke="#0A151D" strokeWidth="1.2" />
          <path d="M81 38 H92 L95 41 H106 M82 45 H98 L101 42 H107" stroke="#FF9B54" strokeWidth="1" opacity="0.85" />
          <rect x="89" y="39" width="8" height="7" rx="1" fill="#1A1D21" stroke="#8C99A3" strokeWidth="0.8" />
          <circle cx="83" cy="41.5" r="1.3" fill="#FFF4DB" />
          <circle cx="105" cy="45" r="1.3" fill="#FFF4DB" />

          {/* Warm ivory rear & mid body cowl */}
          <path
            d="M18 39 L30 22 H84 L92 31 V39 Z"
            fill={`url(#${shellGradId})`}
            stroke="#161614"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Recessed ventilation louvres */}
          <path d="M35 28 H56 M33 32 H54 M31 36 H52" stroke="#6E6A60" strokeWidth="1.2" strokeLinecap="round" />
          {/* Industrial ID stencil */}
          <text
            x="61"
            y="34"
            fill="#142F40"
            fontSize="6.4"
            fontWeight="700"
            fontFamily="JetBrains Mono, ui-monospace, monospace"
            letterSpacing="0.06em"
          >
            NA-02
          </text>

          {/* Signal orange armored upper deck & protective nose shroud */}
          <path
            d="M92 31 L101 21 H142 L156 32 V40 H92 Z"
            fill={`url(#${orangeGradId})`}
            stroke="#161614"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Protective carbon top rail & brushed metal fasteners */}
          <path d="M104 21 H139" stroke="#FFF4DB" strokeWidth="1.4" opacity="0.65" />
          <circle cx="103" cy="27" r="1.8" fill="#D9D3C4" stroke="#161614" strokeWidth="0.9" />
          <circle cx="144" cy="35" r="1.8" fill="#D9D3C4" stroke="#161614" strokeWidth="0.9" />
          <circle cx="29" cy="29" r="1.7" fill="#D9D3C4" stroke="#161614" strokeWidth="0.9" />

          {/* Telemetry status beacon LED */}
          <rect x="115" y="16" width="14" height="5" rx="1.5" fill="#151D24" stroke="#090D11" strokeWidth="1.1" />
          <circle className="rover-status-led" cx="122" cy="18.5" r="2.2" fill={ledTone} />

          {/* Rear bumper & tow bracket */}
          <rect x="10" y="42" width="6" height="10" rx="1.5" fill="#FF6825" stroke="#161614" strokeWidth="1.4" />

          {/* Front ultrasonic / ToF distance sensor module (exact emitter at x=179, y=33) */}
          <g className="rover-sensor-head">
            {/* Aluminum mounting mast & bracket */}
            <path d="M150 31 L161 27 V40 H155" stroke="#A6B0B8" strokeWidth="2.4" strokeLinejoin="round" />
            {/* Sensor housing */}
            <rect x="158" y="24" width="16" height="18" rx="2.5" fill="#152836" stroke="#0C141A" strokeWidth="1.5" />
            <rect x="160.5" y="26.5" width="7" height="13" rx="1" fill="#233E52" />
            {/* Dual acoustic emitter / receiver barrels */}
            <rect x="174" y="26" width="5" height="5.5" rx="1" fill="#D7D1C3" stroke="#161614" strokeWidth="1.1" />
            <rect x="174" y="34.5" width="5" height="5.5" rx="1" fill="#D7D1C3" stroke="#161614" strokeWidth="1.1" />
            {/* Active emitter lens dot */}
            <circle cx="178.5" cy="33" r="1.8" fill="#FF6825" />
          </g>

          {/* Front lower impact bumper */}
          <path d="M168 44 H176 L179 49 V53 H168 Z" fill="#1C252D" stroke="#0B1116" strokeWidth="1.4" />
          <path d="M174 45.5 V51.5" stroke="#FF6825" strokeWidth="2" />
        </g>
      </g>

      {/* 3 Foreground Mechanical Wheels (exact rotation around true centers) */}
      {WHEEL_CENTERS.map((cx, index) => (
        <g key={`wheel-${cx}`} transform={`translate(${cx} 66)`}>
          <g
            ref={(node) => {
              if (wheelRefs?.current) wheelRefs.current[index] = node;
            }}
          >
            {/* Outer vulcanized rubber tire */}
            <circle cx="0" cy="0" r={ROVER_WHEEL_RADIUS} fill="#14181C" stroke="#090C0F" strokeWidth="1.4" />
            {/* Precision perimeter rubber treads */}
            {TREAD_ANGLES.map((deg) => (
              <rect
                key={deg}
                x="-1.5"
                y={-ROVER_WHEEL_RADIUS - 0.8}
                width="3"
                height="2.4"
                rx="0.6"
                fill="#2C353D"
                transform={`rotate(${deg})`}
              />
            ))}
            {/* Brushed alloy rim */}
            <circle cx="0" cy="0" r="9.6" fill="#0F1922" stroke={`url(#${rimGradId})`} strokeWidth="2" />
            {/* 5 precision radial spokes */}
            {SPOKE_ANGLES.map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-3.2"
                x2="0"
                y2="-8.6"
                stroke="#D9D3C4"
                strokeWidth="1.5"
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
            {/* High-visibility orange orientation index dot on rim (makes wheel rotation unmistakable) */}
            <circle cx="0" cy="-6.8" r="1.65" fill="#FF6825" />
            {/* Center locknut */}
            <circle cx="0" cy="0" r="3.4" fill="#1B4965" stroke="#FFF4DB" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="1.2" fill="#FF6825" />
          </g>
        </g>
      ))}
    </svg>
  );
});
