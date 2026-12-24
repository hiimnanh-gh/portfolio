const ROVER_WIDTH = 108;
const WHEEL_RADIUS = 8.5;

export function RoverSvg({ wheelRefs }) {
  const wheelPositions = [22, 54, 86];

  return (
    <svg
      aria-hidden="true"
      width={ROVER_WIDTH}
      height={46}
      viewBox="0 0 108 46"
      fill="none"
      className="block shrink-0"
    >
      {/* Top sensor mast & ultrasonic module */}
      <line x1="78" y1="7" x2="78" y2="17" stroke="#161614" strokeWidth="1.5" />
      <rect
        x="71"
        y="3"
        width="14"
        height="7"
        rx="1.5"
        fill="#FAF8F4"
        stroke="#1B4965"
        strokeWidth="1.5"
      />
      <circle cx="81.5" cy="6.5" r="1.5" fill="#B54624" />
      <path
        d="M88 4.5 A4.5 4.5 0 0 1 88 8.5 M91.5 2.5 A7 7 0 0 1 91.5 10.5"
        stroke="#B54624"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Controller deck (STM32 / Stick'Em block) */}
      <rect
        x="22"
        y="12"
        width="36"
        height="10"
        rx="2"
        fill="#1B4965"
        stroke="#161614"
        strokeWidth="1.5"
      />
      <line x1="27" y1="17" x2="43" y2="17" stroke="#FAF8F4" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="51" cy="17" r="1.75" fill="#B54624" />

      {/* Main perforated Stick'Em mechanical beam chassis */}
      <rect
        x="8"
        y="21"
        width="92"
        height="12"
        rx="2.5"
        fill="#FAF8F4"
        stroke="#161614"
        strokeWidth="1.5"
      />
      {/* Chassis modular pin holes */}
      <circle cx="16" cy="27" r="1.6" fill="#D6D0C4" stroke="#161614" strokeWidth="1" />
      <circle cx="38" cy="27" r="1.6" fill="#D6D0C4" stroke="#161614" strokeWidth="1" />
      <circle cx="70" cy="27" r="1.6" fill="#D6D0C4" stroke="#161614" strokeWidth="1" />
      <circle cx="92" cy="27" r="1.6" fill="#B54624" />

      {/* Axle suspension struts */}
      {wheelPositions.map((cx) => (
        <line
          key={`strut-${cx}`}
          x1={cx}
          y1="33"
          x2={cx}
          y2="36.5"
          stroke="#161614"
          strokeWidth="1.5"
        />
      ))}

      {/* 3 Rotating spoked mechanical wheels */}
      {wheelPositions.map((cx, index) => (
        <g key={`wheel-${cx}`} transform={`translate(${cx} 36.5)`}>
          <g
            ref={(node) => {
              if (wheelRefs) wheelRefs.current[index] = node;
            }}
          >
            <circle
              cx="0"
              cy="0"
              r={WHEEL_RADIUS}
              fill="#FAF8F4"
              stroke="#161614"
              strokeWidth="1.6"
            />
            <circle
              cx="0"
              cy="0"
              r="5.2"
              stroke="#1B4965"
              strokeWidth="1.15"
              strokeDasharray="2 1.8"
            />
            {/* Crosshair spokes make rotation unmistakably legible */}
            <line x1="-6.8" y1="0" x2="6.8" y2="0" stroke="#161614" strokeWidth="1.3" />
            <line x1="0" y1="-6.8" x2="0" y2="6.8" stroke="#161614" strokeWidth="1.3" />
            <circle cx="0" cy="-5.2" r="1.3" fill="#B54624" />
            <circle cx="0" cy="0" r="2.2" fill="#1B4965" />
          </g>
        </g>
      ))}
    </svg>
  );
}
