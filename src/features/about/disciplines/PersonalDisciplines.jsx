import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { PROJECT_CATALOGUE_STATE, ROUTES } from "@/app/routes/routePaths";

const ROUTE_BY_SIDE = {
  development: { to: ROUTES.development, state: PROJECT_CATALOGUE_STATE, vtWorld: "development" },
  robotics: { to: ROUTES.robotics, vtWorld: "robotics" },
  embedded: { to: ROUTES.embedded, vtWorld: "embedded" },
  teaching: { to: ROUTES.teaching, vtWorld: "teaching" },
  creative: { to: ROUTES.creative, vtWorld: "creative" },
};

function SideArtwork({ sideId }) {
  return (
    <svg viewBox="0 0 360 280" className="ab-side-svg" aria-hidden="true">
      {/* Subtle architectural coordinate grid */}
      <g stroke="currentColor" strokeOpacity="0.1" fill="none">
        <rect x="24" y="24" width="312" height="232" rx="10" />
        <line x1="180" y1="24" x2="180" y2="256" strokeDasharray="3 5" />
        <line x1="24" y1="140" x2="336" y2="140" strokeDasharray="3 5" />
      </g>

      {/* Central NA Geometric Identity Anchor */}
      <g transform="translate(132, 108)" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 64 V8 L40 64 V8" stroke="currentColor" strokeOpacity="0.88" />
        <path d="M56 64 L78 8 L100 64" stroke="var(--ab-side-accent)" />
        <path d="M64 44 H92" stroke="var(--ab-side-accent)" strokeOpacity="0.72" />
      </g>

      {sideId === "development" && (
        <g fill="none" stroke="var(--ab-side-accent)" strokeWidth="1.6">
          <rect x="44" y="44" width="84" height="44" rx="6" fill="var(--ab-side-accent)" fillOpacity="0.1" />
          <rect x="232" y="44" width="84" height="44" rx="6" fill="var(--ab-side-accent)" fillOpacity="0.1" />
          <rect x="44" y="192" width="112" height="44" rx="6" strokeOpacity="0.7" />
          <rect x="204" y="192" width="112" height="44" rx="6" strokeOpacity="0.7" />
          <path d="M128 66 H232 M86 88 V192 M274 88 V192" strokeOpacity="0.45" />
          <circle cx="86" cy="140" r="4" fill="var(--ab-side-accent)" />
          <circle cx="274" cy="140" r="4" fill="var(--ab-side-accent)" />
        </g>
      )}

      {sideId === "robotics" && (
        <g fill="none" stroke="var(--ab-side-accent)" strokeWidth="1.7">
          <circle cx="180" cy="140" r="96" strokeDasharray="10 6" strokeOpacity="0.5" />
          <circle cx="180" cy="140" r="76" strokeOpacity="0.75" />
          <path d="M56 218 L112 152 L148 90 M228 192 L286 130 L306 72" strokeWidth="2.2" />
          <circle cx="112" cy="152" r="7" fill="var(--ab-side-accent)" fillOpacity="0.25" />
          <circle cx="286" cy="130" r="7" fill="var(--ab-side-accent)" fillOpacity="0.25" />
          <circle cx="306" cy="72" r="5" fill="var(--ab-side-accent)" />
        </g>
      )}

      {sideId === "embedded" && (
        <g fill="none" stroke="var(--ab-side-accent)" strokeWidth="1.6">
          <rect x="108" y="84" width="144" height="112" rx="10" strokeOpacity="0.78" />
          {[96, 118, 140, 162, 184].map((y) => (
            <g key={y}>
              <path d={`M52 ${y} H108`} strokeOpacity="0.58" />
              <circle cx="52" cy={y} r="3.2" fill="var(--ab-side-accent)" />
              <path d={`M252 ${y} H308`} strokeOpacity="0.58" />
              <circle cx="308" cy={y} r="3.2" fill="var(--ab-side-accent)" />
            </g>
          ))}
          <path d="M136 42 V84 M180 42 V84 M224 42 V84 M136 196 V238 M224 196 V238" strokeOpacity="0.45" />
        </g>
      )}

      {sideId === "teaching" && (
        <g fill="none" stroke="var(--ab-side-accent)" strokeWidth="1.5" transform="translate(180, 140)">
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <ellipse
              key={deg}
              rx="114"
              ry="34"
              strokeOpacity="0.38"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="86" strokeDasharray="4 6" strokeOpacity="0.65" />
        </g>
      )}

      {sideId === "creative" && (
        <g fill="none" stroke="var(--ab-side-accent)" strokeWidth="1.7">
          {/* Cinema framing corners + subtle acoustic harmonic ribbon */}
          <path d="M42 70 V44 H76 M284 44 H318 V70 M42 210 V236 H76 M284 236 H318 V210" strokeWidth="2.2" />
          <path
            d="M44 196 C92 156, 134 232, 180 196 C226 160, 268 232, 316 196"
            strokeOpacity="0.82"
          />
          <path
            d="M44 84 C92 48, 134 118, 180 84 C226 50, 268 118, 316 84"
            strokeOpacity="0.48"
          />
        </g>
      )}
    </svg>
  );
}

/**
 * Chapter 04 — Five Sides of Me.
 * A single evolving interactive personal composition (not 5 generic cards) showing
 * how Developer, Robotics, Embedded, Educator and Artist reinforce one personal identity.
 */
export default function PersonalDisciplines({ copy }) {
  const [selectedId, setSelectedId] = useState("development");
  const active = copy.items.find((item) => item.id === selectedId) ?? copy.items[0];
  const linkSpec = ROUTE_BY_SIDE[active.id];

  return (
    <section
      id="five-sides"
      tabIndex={-1}
      className="ab-section ab-sides-section"
      aria-labelledby="five-sides-heading"
      data-reveal="editorial"
      data-side={active.id}
    >
      <header className="ab-section-head">
        <div>
          <p className="ab-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="five-sides-heading" className="ab-section-title">
            {copy.heading}
          </h2>
          <p className="ab-section-lead">{copy.lead}</p>
        </div>
      </header>

      <div className="ab-sides-console">
        {/* Perspective selector tabs */}
        <div className="ab-sides-tabs" role="tablist" aria-label={copy.selectorAria}>
          {copy.items.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`side-tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls="side-panel"
                className="ab-side-tab"
                data-side-btn={item.id}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="tabular-nums-mono ab-side-code">{item.code}</span>
                <span className="ab-side-name">{item.short}</span>
              </button>
            );
          })}
        </div>

        {/* Single evolving artwork + personal statement panel */}
        <div
          id="side-panel"
          role="tabpanel"
          aria-labelledby={`side-tab-${active.id}`}
          className="ab-sides-stage"
        >
          <div className="ab-sides-visual">
            <SideArtwork sideId={active.id} />
          </div>

          <div key={active.id} className="ab-sides-copy">
            <div className="ab-sides-meta tabular-nums-mono">
              <span className="ab-side-tier">{copy.tierLabels[active.tier]}</span>
              <span>
                {active.code} / {active.name}
              </span>
            </div>

            <blockquote className="ab-side-statement">“{active.statement}”</blockquote>
            <p className="ab-side-detail">{active.detail}</p>

            <Link
              to={linkSpec.to}
              state={linkSpec.state}
              vtWorld={linkSpec.vtWorld}
              className="ab-btn ab-btn--primary"
            >
              <span>{active.cta}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
