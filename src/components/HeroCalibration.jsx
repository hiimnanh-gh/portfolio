import { memo } from "react";

/**
 * Precision 1:1 technical calibration & Phase C electrical signal overlay
 * registered directly to public/arm-studio.webp (1000x1000 normalized square).
 *
 * Verified physical anatomy coordinates on arm-studio.webp:
 * - Main shoulder bearing center: (877, 189), outer machined ring radius ~148
 * - Top corrugated conduit spine: (792, 38) -> (528, 146) -> (338, 285) -> (232, 378)
 * - Wrist rotary collar: (322, 408)
 * - Lower base rotary pivot cap: (956, 718)
 * - Gripper motor center (matches DriveSequence.jsx 0.114 / 0.727): (114, 727)
 */
export default memo(function HeroCalibration() {
  return (
    <svg
      className="arm-datum hero-calibration"
      viewBox="0 0 1000 1000"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {/* Main Shoulder Bearing Calibration Ring (J.01) */}
      <g className="cal-shoulder">
        <circle className="cal-shoulder-ring" cx="877" cy="189" r="152" strokeDasharray="2 7" />
        <path className="cal-ticks" d="M877 18v25m-12-12h24M877 335v26m-12-12h24M710 189h26m-13-12v24" />
      </g>

      {/* Pre-authored Vector Conduit Traces aligned strictly to physical arm cabling (Phase C) */}
      <g className="cal-signal-group">
        {/* Top corrugated power cable spine from main joint to wrist crimp */}
        <path
          className="cal-signal-path cal-signal-conduit"
          pathLength="1"
          d="M 792 38 C 682 14, 598 48, 528 146 C 468 228, 396 254, 338 285 C 284 316, 250 348, 232 378"
        />
        {/* Lower forearm hydraulic lines & wrist-to-gripper actuation line */}
        <path
          className="cal-signal-path cal-signal-wrist"
          pathLength="1"
          d="M 702 288 C 602 298, 514 334, 418 408 C 414 468, 390 502, 344 508"
        />
        <path
          className="cal-signal-path cal-signal-gripper"
          pathLength="1"
          d="M 322 408 C 284 464, 236 534, 188 614 C 162 658, 138 694, 114 727"
        />

        {/* Subtle resting conduit inspection contour revealed only on arm hover / Blueprint cue */}
        <path
          className="cal-inspect-contour"
          d="M 792 38 C 682 14, 598 48, 528 146 C 468 228, 396 254, 338 285 C 284 316, 250 348, 232 378"
        />
        <path
          className="cal-inspect-contour"
          d="M 322 408 L 194 598"
        />
      </g>

      {/* Mechanical Anchor Nodes on actual physical hardware fasteners */}
      <g className="cal-nodes">
        <circle className="cal-node cal-node-clamp" cx="528" cy="146" r="4.5" />
        <circle className="cal-node cal-node-clamp" cx="338" cy="285" r="4.5" />
        <circle className="cal-node cal-node-base" cx="956" cy="718" r="4" />
      </g>

      {/* Wrist Joint Callout (J.02 / WRIST) — preserved exact original geometry */}
      <g className="cal-wrist">
        <path className="cal-leader" pathLength="1" d="M322 408 456 523h138" />
        <circle className="cal-wrist-ring" cx="322" cy="408" r="14" />
        <circle className="cal-wrist-dot" cx="322" cy="408" r="6" fill="#ff641c" strokeWidth="2" />
        <text className="cal-wrist-label" x="467" y="513" fill="currentColor" stroke="none" fontSize="14">
          J.02 / WRIST
        </text>
      </g>

      {/* Gripper Motor Center Calibration Mark (114, 727) — Phase F & hover cue */}
      <g className="cal-motor-reticle" transform="translate(114 727)">
        <circle className="cal-motor-outer" r="102" strokeDasharray="3 8" />
        <path
          className="cal-motor-ticks"
          d="M0 -116v14M0 102v14M-116 0h14M102 0h14"
        />
        <path
          className="cal-motor-brackets"
          d="M-76 -48V-76H-48M48 -76H76V-48M76 48V76H48M-48 76H-76V48"
        />
      </g>
    </svg>
  );
});
