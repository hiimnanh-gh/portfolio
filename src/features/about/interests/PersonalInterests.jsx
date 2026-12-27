import { useState } from "react";
import { ArrowUpRight, Award } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { ROUTES } from "@/app/routes/routePaths";

/**
 * Original minimalist SVG object motifs for curated personal interests
 * (no generic emoji grids or cliché stock icon packs).
 */
function InterestMotif({ id }) {
  return (
    <svg viewBox="0 0 48 48" className="ab-interest-svg" aria-hidden="true">
      {id === "guitar" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 8 C35 8, 40 16, 36 27 C33 35, 28 40, 24 42 C20 40, 15 35, 12 27 C8 16, 13 8, 24 8 Z" />
          <line x1="17" y1="19" x2="31" y2="19" strokeOpacity="0.65" />
          <line x1="19" y1="25" x2="29" y2="25" strokeOpacity="0.65" />
        </g>
      )}
      {id === "camera" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="8" y="14" width="32" height="22" rx="4" />
          <path d="M16 14 L19 10 H29 L32 14" />
          <circle cx="24" cy="25" r="7" />
          <circle cx="24" cy="25" r="2.5" fill="currentColor" />
        </g>
      )}
      {id === "badminton" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 32 C16 37, 32 37, 32 32 Z" fill="currentColor" fillOpacity="0.18" />
          <path d="M16 32 L11 12 L20 18 L24 9 L28 18 L37 12 L32 32" />
          <line x1="14" y1="23" x2="34" y2="23" strokeOpacity="0.55" />
        </g>
      )}
      {id === "basketball" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="24" cy="24" r="15" />
          <line x1="9" y1="24" x2="39" y2="24" />
          <line x1="24" y1="9" x2="24" y2="39" />
          <path d="M14 13 C20 19, 20 29, 14 35" />
          <path d="M34 13 C28 19, 28 29, 34 35" />
        </g>
      )}
      {id === "billiards" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="24" cy="24" r="15" />
          <circle cx="24" cy="24" r="6.5" />
          <circle cx="24" cy="21.8" r="1.8" />
          <circle cx="24" cy="26.2" r="2.1" />
        </g>
      )}
      {id === "drinks" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20 H31 V31 C31 35, 27 38, 21 38 C15 38, 11 35, 11 31 Z" />
          <path d="M31 22 H35 C37 22, 38 24, 38 26 C38 28, 37 30, 35 30 H31" />
          <path d="M17 15 C17 12, 19 12, 19 9 M24 15 C24 12, 26 12, 26 9" strokeOpacity="0.65" />
        </g>
      )}
      {id === "gaming" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="16" width="32" height="18" rx="9" />
          <path d="M16 25 H22 M19 22 V28" />
          <circle cx="30" cy="23.5" r="1.4" fill="currentColor" />
          <circle cx="33.5" cy="26.5" r="1.4" fill="currentColor" />
        </g>
      )}
      {id === "travel" && (
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="24" r="15" />
          <polygon points="24,13 28,24 24,35 20,24" fill="currentColor" fillOpacity="0.16" />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}

/**
 * Chapter 05 — Life Outside Work & Community Leadership.
 * Interactive personal artifact index paired with the verified (privacy-safe)
 * Student Music Club President summary.
 */
export default function PersonalInterests({ copy }) {
  const [selectedId, setSelectedId] = useState(copy.items[0].id);
  const active = copy.items.find((item) => item.id === selectedId) ?? copy.items[0];

  return (
    <section
      id="life-outside-work"
      tabIndex={-1}
      className="ab-section ab-interests-section"
      aria-labelledby="life-outside-work-heading"
      data-reveal="editorial"
    >
      <header className="ab-section-head">
        <div>
          <p className="ab-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="life-outside-work-heading" className="ab-section-title">
            {copy.heading}
          </h2>
          <p className="ab-section-lead">{copy.lead}</p>
        </div>
      </header>

      <div className="ab-interests-layout">
        {/* Left: Selectable curated personal artifacts */}
        <div className="ab-interests-main">
          <div className="ab-artifact-grid" role="tablist" aria-label={copy.selectorAria}>
            {copy.items.map((item) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="interest-spotlight"
                  className="ab-artifact-btn"
                  onClick={() => setSelectedId(item.id)}
                >
                  <InterestMotif id={item.id} />
                  <span className="ab-artifact-group tabular-nums-mono">{item.group}</span>
                  <strong className="ab-artifact-label">{item.label}</strong>
                </button>
              );
            })}
          </div>

          <div id="interest-spotlight" role="tabpanel" className="ab-interest-spotlight">
            <div className="ab-spotlight-head">
              <InterestMotif id={active.id} />
              <div>
                <span className="ab-spotlight-group tabular-nums-mono">{active.group}</span>
                <h3>{active.label}</h3>
              </div>
            </div>
            <p>{active.note}</p>
            {active.linkToCreative && (
              <Link to={ROUTES.creative} vtWorld="creative" className="ab-inline-link">
                <span>{copy.creativeLink}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {/* Right: Student Music Club Leadership Card (privacy-safe) */}
        <aside className="ab-club-card" aria-labelledby="about-club-heading">
          <div className="ab-club-kicker tabular-nums-mono">
            <Award size={15} aria-hidden="true" />
            <span>{copy.leadershipKicker}</span>
          </div>
          <h3 id="about-club-heading" className="ab-club-title">
            {copy.leadershipRole}
          </h3>
          <p className="ab-club-meta tabular-nums-mono">{copy.leadershipMeta}</p>
          <p className="ab-club-body">{copy.leadershipSummary}</p>
          <Link to={ROUTES.creative} vtWorld="creative" className="ab-inline-link">
            <span>{copy.creativeLink}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </section>
  );
}
