import { useId, useRef, useState } from "react";
import { Moon, Sun, Sunset } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";

const SKIES = {
  day: ["#5cacc5", "#faefce", "#ffe9ad", "#286276", "#153f4d", "#91c4be", "#fff9de"],
  dusk: ["#674b83", "#ff9d74", "#ffcc85", "#654363", "#241f41", "#bd6373", "#fff2ae"],
  night: ["#091435", "#294a78", "#6e88bd", "#1c3558", "#0c1633", "#224674", "#e6fbff"],
};

const MODES = [
  { id: "day", icon: Sun },
  { id: "dusk", icon: Sunset },
  { id: "night", icon: Moon },
];

const series = (length, draw) => Array.from({ length }, (_, i) => draw(i));

function TowerFloor({ y, width, height, arches }) {
  const gap = width / arches;
  return (
    <g transform={`translate(${-width / 2} ${y})`}>
      <rect width={width} height={height} fill="var(--hn-wall)" />
      <path fill="var(--hn-ink)" opacity=".36" d={`M0 0H${width}v6H0z`} />
      {series(arches, (i) => (
        <g key={i} transform={`translate(${gap * (i + 0.5)} ${height})`}>
          <path d={`M-8 0V-${height - 17}q8 -15 16 0V0`} fill="var(--hn-ink)" />
          <path d="M-5 0v-12q5-10 10 0V0" fill="var(--hn-horizon)" opacity=".58" />
        </g>
      ))}
      <path d={`M-5 0h${width + 10}l4 -6H-9Z`} fill="var(--hn-ink)" />
      <path d={`M-7 -6h${width + 14}`} stroke="var(--hn-sun)" strokeOpacity=".65" />
    </g>
  );
}

function Branch({ transform }) {
  return (
    <g transform={transform} fill="var(--hn-ink)">
      <path d="M-8 106Q34 30 85 24L184 -8H125Q58 15 42 26L0 52Z" />
      {series(14, (i) => (
        <g key={i} transform={`translate(${i * 13} ${Math.max(0, 48 - i * 5)}) rotate(${9 - (i % 5) * 4})`}>
          <path d="M0 -30Q-12 43 0 70" fill="none" stroke="var(--hn-ink)" />
          {series(7, (j) => (
            <path
              key={j}
              transform={`translate(${-5 * Math.sin(j * 0.48)} ${j * 12 - 20}) scale(${j % 2 ? -1 : 1} 1)`}
              d={`M0 0Q18 5 13 ${18 + (i % 4) * 4}Q4 15 0 0`}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

/**
 * Chapter 01 — Hanoi, Where It Started.
 * Preserves the original handcrafted Hoan Kiem Lake & Turtle Tower SVG geometry,
 * adds atmospheric city lights, gentle offscreen-suspended cloud/bird/water motion,
 * and keeps time-of-day completely independent from the global Dark/Light theme.
 */
export default function HanoiScene({ copy, city }) {
  const uid = useId();
  const sectionRef = useRef(null);
  const { isActive } = useAnimationVisibility(sectionRef, { rootMargin: "40px 0px" });
  const { reducedMotion } = useAdaptiveMotion();
  const [mode, setMode] = useState("dusk");

  const [sky, horizon, mist, trees, ink, water, sun] = SKIES[mode];
  const activeCopy = copy.modes[mode];
  const animateScene = isActive && !reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="hanoi-story"
      tabIndex={-1}
      className="ab-section ab-hanoi-section"
      aria-labelledby="hanoi-heading"
      data-reveal="editorial"
    >
      <div className="ab-hanoi-grid">
        <div className="ab-hanoi-copy">
          <p className="ab-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="hanoi-heading" className="ab-section-title">
            {copy.heading}
          </h2>
          <p className="ab-section-lead">{copy.body}</p>

          {/* Time-of-day selector (independent of global theme) */}
          <div className="ab-hanoi-controls" role="group" aria-label={copy.timeGroupAria}>
            {MODES.map(({ id, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className="ab-chip"
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{copy.modes[id].label}</span>
              </button>
            ))}
          </div>

          <p className="ab-hanoi-atmosphere" role="status">
            <strong>{activeCopy.label}:</strong> {activeCopy.atmosphere}
          </p>

          <p className="ab-note tabular-nums-mono">{copy.independentNote}</p>
        </div>

        <figure
          className="ab-hanoi-figure"
          data-mode={mode}
          data-animate={animateScene ? "true" : "false"}
          style={{
            "--hn-ink": ink,
            "--hn-horizon": horizon,
            "--hn-wall": mode === "night" ? "#edaf6e" : "#c68461",
            "--hn-sun": sun,
          }}
        >
          <svg
            role="img"
            aria-label={`${copy.lakeCaption} · ${activeCopy.label}`}
            viewBox="0 0 620 490"
            className="ab-hanoi-svg"
          >
            <defs>
              <linearGradient id={`${uid}-sky`} x2="0" y2="1">
                <stop stopColor={sky} />
                <stop offset=".73" stopColor={horizon} />
                <stop offset="1" stopColor={mist} />
              </linearGradient>
              <linearGradient id={`${uid}-water`} x2="0" y2="1">
                <stop stopColor={water} />
                <stop offset="1" stopColor={ink} />
              </linearGradient>
              <g id={`${uid}-island`}>
                <path d="M-138 0q12-12 48-11l76-7 94 6q33 0 58 12Z" fill={ink} />
                <TowerFloor y={-53} width={140} height={42} arches={5} />
                <TowerFloor y={-93} width={106} height={34} arches={3} />
                <TowerFloor y={-127} width={55} height={28} arches={1} />
                <path d="M-45 -143Q-20 -135 0 -165Q20 -135 45 -143L30 -133H-30Z" fill={ink} />
                <path d="M0 -167v13M-45 -145l5 6M45 -145l-5 6" stroke={ink} strokeWidth="3" />
                {series(15, (i) => (
                  <circle
                    key={i}
                    cx={(i % 2 ? -1 : 1) * (69 + i * 3)}
                    cy={-12 - (i % 4) * 3}
                    r={8 + (i % 5)}
                    fill={ink}
                  />
                ))}
              </g>
            </defs>

            {/* Sky backdrop */}
            <path fill={`url(#${uid}-sky)`} d="M0 0H620V310H0Z" />

            {/* Stars in night state */}
            {mode === "night" &&
              series(42, (i) => (
                <circle
                  key={i}
                  cx={(i * 97) % 620}
                  cy={(i * 43) % 180}
                  r={i % 3 ? 1 : 1.7}
                  fill={sun}
                  opacity={0.75}
                />
              ))}

            {/* Sun / Moon disc */}
            <circle cx="384" cy={mode === "dusk" ? 170 : 104} r={mode === "night" ? 40 : 86} fill={sun} />

            {/* Gentle drifting clouds */}
            <g className="ab-hanoi-clouds">
              {series(12, (i) => (
                <path
                  key={i}
                  d={`M${((i * 133) % 616) - 50} ${68 + ((i * 51) % 149)}h${60 + ((i * 23) % 133)}l-65 -3Z`}
                  fill={mist}
                  opacity=".58"
                />
              ))}
            </g>

            {/* Calm distant bird silhouettes */}
            {mode !== "night" && (
              <g className="ab-hanoi-birds">
                {series(4, (i) => (
                  <path
                    key={i}
                    transform={`translate(${195 + i * 23} ${122 - i * 19 + (i % 2) * 28}) scale(${1 - i * 0.13})`}
                    d="M-13 -5Q-3 -5 0 2Q5 -6 13 -5Q5 -3 0 6Z"
                    fill={ink}
                  />
                ))}
              </g>
            )}

            {/* Distant Hanoi city skyline */}
            {series(52, (i) => (
              <rect
                key={i}
                x={i * 12}
                width={12 + (i % 5) * 3}
                y={228 + ((i * 53) % 43)}
                height="65"
                fill={trees}
                opacity=".42"
              />
            ))}

            {/* Soft warm distant city window lights at dusk & night */}
            {mode !== "day" &&
              series(24, (i) => (
                <rect
                  key={i}
                  x={18 + ((i * 61) % 584)}
                  y={242 + ((i * 19) % 30)}
                  width="3.5"
                  height="3.5"
                  rx="0.8"
                  fill={mode === "night" ? "#ffd99c" : "#ffe8b8"}
                  opacity={mode === "night" ? 0.78 : 0.4}
                />
              ))}

            {/* Lakeshore tree silhouettes */}
            {series(38, (i) => (
              <circle
                key={i}
                cx={i * 17}
                cy={284 - ((i * 7) % 14)}
                r={17 + ((i * 11) % 17)}
                fill={trees}
              />
            ))}

            {/* Hoan Kiem Lake surface */}
            <path d="M0 283H620V490H0Z" fill={`url(#${uid}-water)`} />

            {/* Sun/Moon column reflection on lake */}
            <g className="ab-hanoi-shimmer">
              {series(31, (i) => (
                <path
                  key={i}
                  d={`M${347 + ((i * 29) % 54)} ${284 + i * 5}h${8 + (31 - i) * (i % 4)}`}
                  stroke={sun}
                  opacity=".55"
                  strokeWidth={(i % 3) + 1}
                />
              ))}
            </g>

            {/* Turtle Tower islet reflection + main island */}
            <use href={`#${uid}-island`} transform="translate(296 320) scale(1 -.75)" opacity=".32" />
            <use href={`#${uid}-island`} transform="translate(296 320)" />

            {/* Horizontal ripples */}
            <g className="ab-hanoi-ripples">
              {series(90, (i) => (
                <path
                  key={i}
                  d={`M${(i * 107) % 620} ${292 + ((i * 31) % 196)}h${12 + (i % 11) * 8}`}
                  stroke={i % 3 ? water : sun}
                  opacity=".42"
                  strokeWidth={1 + (i % 3)}
                />
              ))}
            </g>

            {/* Foreground willow branches */}
            <Branch transform="scale(1.15)" />
            <Branch transform="translate(620 0) scale(-.72 .8)" />

            <text x="31" y="451" fill="#fff6dd" fontSize="37" fontFamily="Georgia,serif" fontStyle="italic">
              {city}
            </text>
            <text
              x="586"
              y="450"
              textAnchor="end"
              fill="#fff6dd"
              fontSize="15"
              letterSpacing="2"
              fontFamily="var(--font-mono)"
            >
              VN / 01
            </text>
          </svg>

          <figcaption className="ab-hanoi-figcaption tabular-nums-mono">
            <span>{copy.lakeCaption}</span>
            <span>{activeCopy.label.toUpperCase()}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
