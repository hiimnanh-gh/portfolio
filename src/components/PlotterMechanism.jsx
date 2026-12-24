import { memo } from "react";
import { LEFT_ANCHOR, RIGHT_ANCHOR } from "../utils/plotterGeometry";

const DIAL_TICKS = Array.from({ length: 12 }, (_, idx) => idx * 30);
const SPOKE_ANGLES = [0, 72, 144, 216, 288];

function PulleyAssembly({ x, y, wheelRef, side }) {
  const plateOffset = side === "left" ? -34 : -34;
  return (
    <g transform={`translate(${x} ${y})`} className="plotter-pulley-assembly">
      {/* Brushed dark-metal mounting flange plate */}
      <rect
        x={plateOffset}
        y="-34"
        width="68"
        height="68"
        rx="10"
        fill="url(#plotter-plate)"
        stroke="#627d91"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Four precision corner hex bolts */}
      {[
        [-24, -24],
        [24, -24],
        [-24, 24],
        [24, 24],
      ].map(([bx, by]) => (
        <g key={`${bx}-${by}`} transform={`translate(${bx} ${by})`}>
          <circle r="3.4" fill="#0b141c" stroke="#7d95a6" strokeWidth="0.9" />
          <circle r="1.3" fill="#cbd7e0" />
        </g>
      ))}

      {/* Copper orientation pin */}
      <circle cx={side === "left" ? 26 : -26} cy="0" r="2.2" fill="#ff6825" />

      {/* Stepper housing outer bezel + 12 engraved calibration ticks */}
      <circle r="29" fill="#081118" stroke="#7b93a4" strokeWidth="1.2" />
      <g stroke="#8ecae6" strokeOpacity="0.45" strokeWidth="1">
        {DIAL_TICKS.map((deg) => (
          <line key={deg} y1="-28" y2="-24.5" transform={`rotate(${deg})`} />
        ))}
      </g>

      {/* Machined pulley drum groove */}
      <circle r="23" fill="url(#plotter-steel)" stroke="#081018" strokeWidth="1.2" />
      <circle r="19" fill="#132230" stroke="#070e14" strokeWidth="1.8" />

      {/* Rotating rotor wheel driven strictly by deltaCableLength / PULLEY_RADIUS */}
      <g ref={wheelRef} data-wheel={side}>
        <circle
          r="15"
          fill="none"
          stroke="#9cb0be"
          strokeWidth="3.6"
          strokeDasharray="2 4.28"
        />
        <g stroke="#6c8090" strokeWidth="1.5">
          {SPOKE_ANGLES.map((deg) => (
            <line key={deg} y1="-14" y2="-6" transform={`rotate(${deg})`} />
          ))}
        </g>
        {/* High-visibility Signal Orange angular index bar */}
        <path d="M0 -21 V-9" stroke="#ff6825" strokeWidth="3.6" strokeLinecap="round" />
        <circle r="7.5" fill="url(#plotter-steel)" stroke="#0b131a" strokeWidth="1.2" />
        <polygon points="-4.5,0 -2.2,-3.9 2.2,-3.9 4.5,0 2.2,3.9 -2.2,3.9" fill="#14222d" />
        <circle r="1.8" fill="#ff8547" />
      </g>
    </g>
  );
}

/**
 * Dual upper motor/pulley assemblies, taut suspension cables, and Signal Orange
 * pen carriage with dual cable eyelets, soft contact shadow, and animated pen lift.
 */
export default memo(function PlotterMechanism({
  leftCableRef,
  rightCableRef,
  leftWheelRef,
  rightWheelRef,
  penGroupRef,
}) {
  return (
    <g aria-hidden="true">
      {/* Taut dual suspension cables connecting exact pulley centers to dedicated carriage eyelets */}
      <g strokeLinecap="round">
        <line
          ref={leftCableRef}
          data-cable="left"
          x1={LEFT_ANCHOR.x}
          y1={LEFT_ANCHOR.y}
          x2="587"
          y2="184"
          stroke="#c3d7e4"
          strokeWidth="1.65"
          strokeOpacity="0.82"
        />
        <line
          ref={rightCableRef}
          data-cable="right"
          x1={RIGHT_ANCHOR.x}
          y1={RIGHT_ANCHOR.y}
          x2="613"
          y2="184"
          stroke="#c3d7e4"
          strokeWidth="1.65"
          strokeOpacity="0.82"
        />
      </g>

      {/* Upper left & right stepper pulley assemblies */}
      <PulleyAssembly x={LEFT_ANCHOR.x} y={LEFT_ANCHOR.y} wheelRef={leftWheelRef} side="left" />
      <PulleyAssembly x={RIGHT_ANCHOR.x} y={RIGHT_ANCHOR.y} wheelRef={rightWheelRef} side="right" />

      {/* Mechanical XY Pen Carriage (transform updated via ref in rAF) */}
      <g ref={penGroupRef} data-pen="" data-pen-state="complete" transform="translate(600 206)">
        {/* Ground contact shadow beneath the carriage */}
        <ellipse className="plotter-pen-shadow" cx="0" cy="4" rx="18" ry="6.5" fill="#03080d" />

        {/* Fresh-ink contact ring (illuminates softly only while actively drawing) */}
        <circle className="plotter-pen-contact" cx="0" cy="0" r="8" fill="none" stroke="#ff7c3a" strokeWidth="1.6" />

        {/* Lifting carriage head (visibly elevates when travelling between disconnected strokes) */}
        <g className="plotter-pen-body">
          {/* Machined aluminum mounting yoke with two dedicated cable attachment eyelets */}
          <path
            d="M-19 -24 H19 L11 -7 L0 2 L-11 -7 Z"
            fill="url(#plotter-steel)"
            stroke="#060d13"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Left & right cable attachment eyelets matching LEFT_EYELET_OFFSET / RIGHT_EYELET_OFFSET */}
          <circle cx="-13" cy="-22" r="3.4" fill="#12212d" stroke="#f4f2e8" strokeWidth="1.1" />
          <circle cx="-13" cy="-22" r="1.3" fill="#ff6825" />
          <circle cx="13" cy="-22" r="3.4" fill="#12212d" stroke="#f4f2e8" strokeWidth="1.1" />
          <circle cx="13" cy="-22" r="1.3" fill="#ff6825" />

          {/* Signal Orange machined cylindrical pen collar */}
          <circle cx="0" cy="-16" r="15.5" fill="url(#plotter-orange)" stroke="#11181f" strokeWidth="2.4" />
          <path
            d="M-9 -24 A12 12 0 0 1 9 -24"
            fill="none"
            stroke="#fff4db"
            strokeOpacity="0.58"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Center chuck & precision fasteners */}
          <circle cx="0" cy="-16" r="9.2" fill="url(#plotter-steel)" stroke="#0b131a" strokeWidth="1.1" />
          <circle cx="0" cy="-16" r="4.8" fill="#0c1720" />
          <circle cx="0" cy="-16" r="1.8" fill="#ff8447" />

          {/* Tapered nib resting precisely at (0, 0) */}
          <circle cx="0" cy="0" r="3.2" fill="#fff4db" stroke="#ff6825" strokeWidth="1.6" />
        </g>
      </g>
    </g>
  );
});
