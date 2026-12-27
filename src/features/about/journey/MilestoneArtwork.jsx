/**
 * Original symbolic geometric SVG illustrations for each verified personal milestone.
 * Strictly decorative architectural line-art (never presented as photographic evidence).
 */
export default function MilestoneArtwork({ motif }) {
  return (
    <div className="ab-motif-stage" aria-hidden="true">
      <svg viewBox="0 0 280 200" className="ab-motif-svg">
        {/* Subtle shared coordinate grid */}
        <g stroke="currentColor" strokeOpacity="0.1" fill="none">
          <line x1="20" y1="160" x2="260" y2="160" />
          <line x1="140" y1="20" x2="140" y2="180" strokeDasharray="3 4" />
        </g>

        {motif === "hanoi" && (
          <g fill="none" strokeWidth="1.8">
            <circle cx="186" cy="64" r="24" fill="var(--ab-warm)" fillOpacity="0.24" stroke="var(--ab-warm)" />
            <path
              d="M40 160 L40 132 L68 132 L68 118 L98 118 L98 160 M112 160 H168 V136 H112 Z M120 136 H160 V116 H120 Z M128 116 H152 V102 H128 Z M122 102 Q140 84 158 102 Z"
              stroke="var(--ab-accent)"
            />
            <line x1="88" y1="172" x2="192" y2="172" stroke="var(--ab-warm)" strokeOpacity="0.6" />
            <line x1="108" y1="182" x2="172" y2="182" stroke="var(--ab-warm)" strokeOpacity="0.4" />
          </g>
        )}

        {motif === "piano" && (
          <g fill="none" strokeWidth="1.6">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={i}
                x={42 + i * 28}
                y={46}
                width={26}
                height={114}
                rx="3"
                stroke="currentColor"
                strokeOpacity="0.45"
                fill={i === 2 ? "var(--ab-accent)" : "transparent"}
                fillOpacity={i === 2 ? 0.22 : 0}
              />
            ))}
            {[0, 1, 3, 4, 5].map((i) => (
              <rect
                key={`b-${i}`}
                x={60 + i * 28}
                y={46}
                width={17}
                height={68}
                rx="2"
                fill="var(--ab-accent)"
                fillOpacity="0.72"
              />
            ))}
          </g>
        )}

        {motif === "aperture" && (
          <g fill="none" strokeWidth="1.8" transform="translate(140, 100)">
            <circle r="60" stroke="currentColor" strokeOpacity="0.35" />
            <circle r="44" stroke="var(--ab-accent)" />
            <circle r="18" stroke="var(--ab-warm)" fill="var(--ab-warm)" fillOpacity="0.16" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1="18"
                y1="0"
                x2="44"
                y2="24"
                stroke="currentColor"
                strokeOpacity="0.55"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        )}

        {motif === "guitar" && (
          <g fill="none" strokeWidth="1.6">
            <rect x="44" y="48" width="192" height="104" rx="8" stroke="currentColor" strokeOpacity="0.28" />
            {[62, 77, 92, 107, 122, 137].map((y, idx) => (
              <line
                key={y}
                x1="44"
                y1={y}
                x2="236"
                y2={y}
                stroke={idx === 2 || idx === 4 ? "var(--ab-accent)" : "var(--ab-warm)"}
                strokeWidth={1 + idx * 0.25}
                strokeOpacity={idx === 2 || idx === 4 ? 0.95 : 0.6}
              />
            ))}
            {[86, 124, 162, 200].map((x) => (
              <line key={x} x1={x} y1="48" x2={x} y2="152" stroke="currentColor" strokeOpacity="0.24" />
            ))}
            <circle cx="105" cy="92" r="6" fill="var(--ab-accent)" />
            <circle cx="143" cy="122" r="6" fill="var(--ab-accent)" />
            <circle cx="181" cy="77" r="6" fill="var(--ab-cyan)" />
          </g>
        )}

        {motif === "university-film" && (
          <g fill="none" strokeWidth="1.7">
            {/* Cinema frame + architectural pillars */}
            <rect x="34" y="38" width="212" height="122" rx="6" stroke="var(--ab-accent)" />
            <line x1="34" y1="56" x2="246" y2="56" stroke="currentColor" strokeOpacity="0.25" />
            <line x1="34" y1="142" x2="246" y2="142" stroke="currentColor" strokeOpacity="0.25" />
            {[74, 114, 154, 194].map((x) => (
              <rect key={x} x={x} y="76" width="14" height="54" rx="2" stroke="var(--ab-warm)" fill="var(--ab-warm)" fillOpacity="0.14" />
            ))}
            <polygon points="62,76 218,76 140,58" stroke="var(--ab-cyan)" fill="var(--ab-cyan)" fillOpacity="0.14" />
          </g>
        )}

        {motif === "software" && (
          <g fill="none" strokeWidth="1.7">
            <rect x="36" y="42" width="84" height="50" rx="6" stroke="var(--ab-cyan)" fill="var(--ab-cyan)" fillOpacity="0.12" />
            <rect x="160" y="42" width="84" height="50" rx="6" stroke="var(--ab-accent)" fill="var(--ab-accent)" fillOpacity="0.14" />
            <rect x="98" y="116" width="84" height="46" rx="6" stroke="var(--ab-warm)" fill="var(--ab-warm)" fillOpacity="0.12" />
            <path d="M120 67 H160 M78 92 V138 H98 M202 92 V138 H182" stroke="currentColor" strokeOpacity="0.5" />
            <circle cx="140" cy="67" r="4" fill="var(--ab-cyan)" />
          </g>
        )}

        {motif === "teaching" && (
          <g fill="none" strokeWidth="1.7" transform="translate(140, 100)">
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <ellipse
                key={deg}
                rx="54"
                ry="18"
                stroke={deg % 60 === 0 ? "var(--ab-accent)" : "var(--ab-cyan)"}
                strokeOpacity="0.68"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="10" fill="var(--ab-warm)" />
          </g>
        )}

        {motif === "graduation" && (
          <g fill="none" strokeWidth="1.8">
            {/* Mortarboard + EMS-CAD real-time coordinate grid */}
            <polygon points="140,40 218,72 140,104 62,72" stroke="var(--ab-accent)" fill="var(--ab-accent)" fillOpacity="0.16" />
            <path d="M94 86 V126 Q140 144 186 126 V86" stroke="var(--ab-warm)" />
            <path d="M218 72 V118" stroke="var(--ab-cyan)" />
            <circle cx="218" cy="122" r="5" fill="var(--ab-cyan)" />
            <path d="M54 156 L92 146 L132 158 L178 142 L226 154" stroke="var(--ab-cyan)" strokeOpacity="0.65" />
          </g>
        )}

        {motif === "horizon" && (
          <g fill="none" strokeWidth="1.7">
            <circle cx="140" cy="100" r="56" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
            <circle cx="140" cy="100" r="32" stroke="var(--ab-accent)" />
            <path d="M40 100 H240 M140 32 V168" stroke="currentColor" strokeOpacity="0.2" />
            {[
              [140, 44, "#35e5f5"],
              [194, 82, "#ff8a4c"],
              [174, 146, "#34d399"],
              [106, 146, "#818cf8"],
              [86, 82, "#ff5c82"],
            ].map(([cx, cy, color], i) => (
              <circle key={i} cx={cx} cy={cy} r="6" fill={color} />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
