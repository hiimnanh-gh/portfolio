import { useId } from "react";

function CodingGraphic({ uid }) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="explore-preview-svg"
    >
      <defs>
        <pattern
          id={`${uid}-grid`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${uid}-grid)`} />

      {/* Outer modular interface frame */}
      <rect
        x="26"
        y="24"
        width="268"
        height="152"
        rx="6"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
      <line
        x1="26"
        y1="48"
        x2="294"
        y2="48"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <line
        x1="196"
        y1="48"
        x2="196"
        y2="176"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Window registration points */}
      <circle cx="40" cy="36" r="2.5" fill="var(--preview-accent)" />
      <circle cx="50" cy="36" r="2.5" fill="currentColor" fillOpacity="0.28" />
      <circle cx="60" cy="36" r="2.5" fill="currentColor" fillOpacity="0.18" />

      {/* Structural code strokes assembling horizontally */}
      <g className="ep-draw-group" strokeLinecap="round">
        <path
          className="ep-draw"
          style={{ "--ep-delay": "30ms" }}
          pathLength="1"
          d="M44 68 H108"
          stroke="var(--preview-accent)"
          strokeWidth="2.4"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "70ms" }}
          pathLength="1"
          d="M58 84 H154"
          stroke="currentColor"
          strokeOpacity="0.72"
          strokeWidth="2"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "110ms" }}
          pathLength="1"
          d="M72 100 H174"
          stroke="currentColor"
          strokeOpacity="0.48"
          strokeWidth="2"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "150ms" }}
          pathLength="1"
          d="M72 116 H142"
          stroke="var(--preview-accent)"
          strokeOpacity="0.88"
          strokeWidth="2"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "190ms" }}
          pathLength="1"
          d="M58 132 H164"
          stroke="currentColor"
          strokeOpacity="0.58"
          strokeWidth="2"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "230ms" }}
          pathLength="1"
          d="M44 148 H118"
          stroke="currentColor"
          strokeOpacity="0.75"
          strokeWidth="2.2"
        />
      </g>

      {/* Precision vertical indentation guide & scanning cursor */}
      <line
        x1="50"
        y1="78"
        x2="50"
        y2="138"
        stroke="var(--preview-accent)"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <rect
        className="ep-fade"
        style={{ "--ep-delay": "220ms" }}
        x="148"
        y="110"
        width="6"
        height="12"
        rx="1"
        fill="var(--preview-accent)"
      />

      {/* Right pane: modular component tree nodes */}
      <g className="ep-fade" style={{ "--ep-delay": "140ms" }}>
        <path
          className="ep-draw"
          style={{ "--ep-delay": "160ms" }}
          pathLength="1"
          d="M245 72 V102 M245 102 L222 132 M245 102 L268 132"
          stroke="var(--preview-accent)"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <rect
          x="227"
          y="62"
          width="36"
          height="16"
          rx="3"
          stroke="var(--preview-accent)"
          strokeWidth="1.5"
        />
        <circle cx="245" cy="102" r="5" fill="var(--color-surface)" stroke="var(--preview-accent)" strokeWidth="1.8" />
        <rect
          x="208"
          y="132"
          width="28"
          height="16"
          rx="3"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.3"
        />
        <rect
          x="254"
          y="132"
          width="28"
          height="16"
          rx="3"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.3"
        />
      </g>
    </svg>
  );
}

function RoboticsGraphic({ uid }) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="explore-preview-svg"
    >
      <defs>
        <pattern
          id={`${uid}-grid`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${uid}-grid)`} />

      {/* Mechanical calibration arcs & datum axes */}
      <path
        className="ep-draw"
        style={{ "--ep-delay": "40ms" }}
        pathLength="1"
        d="M54 156 A 92 92 0 0 1 182 50"
        stroke="var(--preview-accent)"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <line
        x1="44"
        y1="164"
        x2="278"
        y2="164"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />

      {/* Base pedestal */}
      <path
        d="M62 164 H126 L118 144 H70 Z"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="1.6"
      />

      {/* Primary rigid link: Base pivot (94, 144) -> Elbow pivot (164, 72) */}
      <g className="ep-slide-a">
        <path
          className="ep-draw"
          style={{ "--ep-delay": "70ms" }}
          pathLength="1"
          d="M94 144 L164 72"
          stroke="currentColor"
          strokeOpacity="0.88"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "90ms" }}
          pathLength="1"
          d="M94 144 L164 72"
          stroke="var(--color-surface)"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <line
          x1="94"
          y1="144"
          x2="164"
          y2="72"
          stroke="var(--preview-accent)"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
      </g>

      {/* Secondary rigid link: Elbow (164, 72) -> Wrist actuator (244, 102) */}
      <g className="ep-slide-b">
        <path
          className="ep-draw"
          style={{ "--ep-delay": "140ms" }}
          pathLength="1"
          d="M164 72 L244 102"
          stroke="var(--preview-accent)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "160ms" }}
          pathLength="1"
          d="M164 72 L244 102"
          stroke="var(--color-surface)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      {/* End-effector parallel gripper jaws */}
      <g className="ep-fade" style={{ "--ep-delay": "200ms" }}>
        <path
          d="M254 94 L274 86 L278 96 M254 110 L274 118 L278 108"
          stroke="currentColor"
          strokeOpacity="0.82"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="268" cy="102" r="3" fill="var(--preview-accent)" />
      </g>

      {/* Concentric bearing joints */}
      {[
        { cx: 94, cy: 144, r: 12 },
        { cx: 164, cy: 72, r: 11 },
        { cx: 244, cy: 102, r: 9 },
      ].map((joint) => (
        <g key={`${joint.cx}-${joint.cy}`}>
          <circle
            cx={joint.cx}
            cy={joint.cy}
            r={joint.r}
            fill="var(--color-surface)"
            stroke="currentColor"
            strokeOpacity="0.72"
            strokeWidth="1.6"
          />
          <circle
            cx={joint.cx}
            cy={joint.cy}
            r={joint.r * 0.44}
            fill="var(--preview-accent)"
          />
        </g>
      ))}
    </svg>
  );
}

function EmbeddedGraphic({ uid }) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="explore-preview-svg"
    >
      <defs>
        <pattern
          id={`${uid}-grid`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="0.85" fill="currentColor" fillOpacity="0.14" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${uid}-grid)`} />

      {/* Routed 45-deg & 90-deg PCB copper traces */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path
          className="ep-draw"
          style={{ "--ep-delay": "30ms" }}
          pathLength="1"
          d="M126 84 H86 L68 66 H42"
          stroke="var(--preview-accent)"
          strokeWidth="1.8"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "70ms" }}
          pathLength="1"
          d="M126 100 H60"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "100ms" }}
          pathLength="1"
          d="M126 116 H86 L68 134 H42"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "130ms" }}
          pathLength="1"
          d="M194 84 H234 L252 66 H278"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "160ms" }}
          pathLength="1"
          d="M194 100 H260"
          stroke="var(--preview-accent)"
          strokeWidth="1.8"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "190ms" }}
          pathLength="1"
          d="M194 116 H234 L252 134 H278"
          stroke="var(--preview-accent)"
          strokeOpacity="0.72"
          strokeWidth="1.6"
        />
        <path
          className="ep-draw"
          style={{ "--ep-delay": "210ms" }}
          pathLength="1"
          d="M160 66 V36 M160 134 V164"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1.4"
        />
      </g>

      {/* Terminal solder pads */}
      {[
        [42, 66],
        [60, 100],
        [42, 134],
        [278, 66],
        [260, 100],
        [278, 134],
        [160, 36],
        [160, 164],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="3.8"
          fill="var(--color-surface)"
          stroke="var(--preview-accent)"
          strokeWidth="1.6"
        />
      ))}

      {/* Central QFN Microcontroller package & aligned pins */}
      <g stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.6">
        {[84, 94.5, 105.5, 116].map((y) => (
          <g key={`side-${y}`}>
            <line x1="122" y1={y} x2="132" y2={y} />
            <line x1="188" y1={y} x2="198" y2={y} />
          </g>
        ))}
        {[144, 154.5, 165.5, 176].map((x) => (
          <g key={`tb-${x}`}>
            <line x1={x} y1="62" x2={x} y2="72" />
            <line x1={x} y1="128" x2={x} y2="138" />
          </g>
        ))}
      </g>

      <rect
        x="132"
        y="72"
        width="56"
        height="56"
        rx="5"
        fill="var(--color-surface)"
        stroke="currentColor"
        strokeOpacity="0.82"
        strokeWidth="1.8"
      />
      <rect
        x="142"
        y="82"
        width="36"
        height="36"
        rx="2"
        stroke="var(--preview-accent)"
        strokeOpacity="0.7"
        strokeWidth="1.2"
      />
      {/* Pin-1 orientation chamfer dot */}
      <circle cx="140" cy="80" r="2.2" fill="var(--preview-accent)" />
    </svg>
  );
}

function TeachingGraphic({ uid }) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="explore-preview-svg"
    >
      <defs>
        <pattern
          id={`${uid}-grid`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${uid}-grid)`} />

      {/* Connecting flow arrows & iterative feedback loop */}
      <path
        className="ep-draw"
        style={{ "--ep-delay": "50ms" }}
        pathLength="1"
        d="M92 92 H126"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.8"
      />
      <path
        className="ep-draw"
        style={{ "--ep-delay": "110ms" }}
        pathLength="1"
        d="M194 92 H228"
        stroke="var(--preview-accent)"
        strokeWidth="2"
      />
      {/* Loop feedback arc from decision diamond back to step 01 */}
      <path
        className="ep-draw"
        style={{ "--ep-delay": "170ms" }}
        pathLength="1"
        d="M160 124 V154 H60 V118"
        stroke="var(--preview-accent)"
        strokeOpacity="0.72"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />

      {/* Step 01: Observe / Input block */}
      <rect
        x="28"
        y="70"
        width="64"
        height="44"
        rx="6"
        fill="var(--color-surface)"
        stroke="currentColor"
        strokeOpacity="0.72"
        strokeWidth="1.6"
      />
      <line x1="40" y1="86" x2="78" y2="86" stroke="currentColor" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
      <line x1="40" y1="98" x2="66" y2="98" stroke="var(--preview-accent)" strokeWidth="2" strokeLinecap="round" />

      {/* Step 02: Decision / Hypothesis Diamond */}
      <polygon
        points="160,58 194,92 160,126 126,92"
        fill="var(--color-surface)"
        stroke="var(--preview-accent)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="160" cy="92" r="5" fill="var(--preview-accent)" />

      {/* Step 03: Verified Outcome block */}
      <rect
        x="228"
        y="70"
        width="64"
        height="44"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--preview-accent)"
        strokeWidth="1.8"
      />
      <path
        className="ep-draw"
        style={{ "--ep-delay": "220ms" }}
        pathLength="1"
        d="M248 92 L256 100 L273 83"
        stroke="var(--preview-accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Directional nodes along path */}
      <polygon points="122,88 128,92 122,96" fill="currentColor" fillOpacity="0.65" />
      <polygon points="224,88 230,92 224,96" fill="var(--preview-accent)" />
      <polygon points="56,122 60,115 64,122" fill="var(--preview-accent)" />
    </svg>
  );
}

function CreativeGraphic({ uid }) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="explore-preview-svg"
    >
      <defs>
        <pattern
          id={`${uid}-grid`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            stroke="currentColor"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${uid}-grid)`} />

      {/* Cinematic 2.39:1 viewfinder corner markers */}
      <g stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.4">
        <path d="M24 44 V30 H40" />
        <path d="M296 44 V30 H280" />
        <path d="M24 156 V170 H40" />
        <path d="M296 156 V170 H280" />
      </g>

      {/* Precision 6-blade geometric aperture ring */}
      <g className="ep-aperture">
        <circle
          cx="118"
          cy="100"
          r="52"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <circle
          cx="118"
          cy="100"
          r="22"
          stroke="var(--preview-accent)"
          strokeWidth="1.8"
        />
        <g stroke="currentColor" strokeOpacity="0.58" strokeWidth="1.3">
          <line x1="118" y1="48" x2="137" y2="89" />
          <line x1="163" y1="74" x2="129" y2="119" />
          <line x1="163" y1="126" x2="107" y2="119" />
          <line x1="118" y1="152" x2="99" y2="111" />
          <line x1="73" y1="126" x2="107" y2="81" />
          <line x1="73" y1="74" x2="129" y2="81" />
        </g>
        <circle cx="118" cy="100" r="4" fill="var(--preview-accent)" />
      </g>

      {/* Harmonic musical waveform bars + continuous phase curve */}
      <g>
        {[
          [194, 18],
          [206, 36],
          [218, 56],
          [230, 30],
          [242, 68],
          [254, 44],
          [266, 26],
          [278, 16],
        ].map(([x, h], idx) => (
          <line
            key={x}
            className="ep-bar"
            style={{ "--ep-delay": `${idx * 28}ms` }}
            x1={x}
            y1={100 - h / 2}
            x2={x}
            y2={100 + h / 2}
            stroke={idx === 4 || idx === 2 ? "var(--preview-accent)" : "currentColor"}
            strokeOpacity={idx === 4 || idx === 2 ? "1" : "0.52"}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ))}
        <path
          className="ep-draw"
          style={{ "--ep-delay": "120ms" }}
          pathLength="1"
          d="M184 100 Q200 72 216 100 T248 100 T286 100"
          stroke="var(--preview-accent)"
          strokeOpacity="0.6"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}

const PREVIEW_MAP = {
  development: CodingGraphic,
  robotics: RoboticsGraphic,
  embedded: EmbeddedGraphic,
  teaching: TeachingGraphic,
  creative: CreativeGraphic,
};

export default function ExplorePreview({
  activeKey = "development",
  discipline = "coding",
  disciplineCopy,
}) {
  const uid = useId();
  const Graphic = PREVIEW_MAP[activeKey] ?? CodingGraphic;

  return (
    <div
      className="explore-preview"
      data-preview-discipline={discipline}
      aria-hidden="true"
    >
      <div className="explore-preview-stage" key={activeKey}>
        <div className="explore-preview-header tabular-nums-mono">
          <span className="explore-preview-dot" />
          <span>{disciplineCopy.previewTag}</span>
        </div>

        <div className="explore-preview-canvas">
          <Graphic uid={uid} />
        </div>

        <p className="explore-preview-caption">{disciplineCopy.summary}</p>
      </div>
    </div>
  );
}
