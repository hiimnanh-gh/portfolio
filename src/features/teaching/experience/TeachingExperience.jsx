import { useState } from "react";
import { ShieldCheck } from "lucide-react";

/**
 * Chapter 04 — Verified Teaching Experience, Independent Statistics & Personal Approach.
 * Strictly follows factual boundaries: non-cumulative stats, no '+' suffix, no employer name.
 */
export default function TeachingExperience({ copy, teachingView, instructorRole }) {
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);
  const methodSteps = copy.methodSteps ?? [];
  const activeMethod = methodSteps[activeMethodIdx] ?? methodSteps[0];

  const stats = [
    {
      id: "age-range",
      displayValue: "04–18",
      label: copy.ageStatLabel,
    },
    ...teachingView.statistics.items.map((stat) => ({
      id: stat.id,
      displayValue: String(stat.value).padStart(2, "0"),
      label: stat.label,
    })),
  ];

  const responsibilities = instructorRole?.responsibilities ?? [];

  return (
    <section
      id="teaching-experience"
      className="teach-section exp-section"
      aria-labelledby="teaching-experience-heading"
      data-reveal="editorial"
    >
      <header className="teach-section-head">
        <p className="teach-kicker tabular-nums-mono">{copy.kicker}</p>
        <h2 id="teaching-experience-heading" className="teach-section-title">
          {copy.heading}
        </h2>
      </header>

      {/* Independent, non-cumulative verified statistics */}
      <dl className="exp-stats-grid" aria-label={teachingView.statsHeading}>
        {stats.map((stat) => (
          <div key={stat.id} className="exp-stat-cell">
            <dd className="exp-stat-val tabular-nums-mono">{stat.displayValue}</dd>
            <dt className="exp-stat-label">{stat.label}</dt>
          </div>
        ))}
      </dl>
      <p className="exp-stats-footnote">{teachingView.statsFootnote}</p>

      <div className="exp-columns">
        {/* Verified Role & Responsibilities */}
        <article className="exp-role-card">
          <div className="exp-role-top">
            <span className="exp-role-badge tabular-nums-mono">{copy.roleBadge}</span>
            <h3 className="exp-role-title">{copy.roleTitle}</h3>
            <p className="exp-role-meta tabular-nums-mono">{copy.roleMeta}</p>
          </div>

          <div className="exp-resp-block">
            <h4 className="vp-subhead tabular-nums-mono">{copy.responsibilitiesHeading}</h4>
            <ul className="exp-resp-list">
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <p className="exp-privacy-note">
            <ShieldCheck size={16} aria-hidden="true" className="shrink-0" />
            <span>{copy.privacyNote}</span>
          </p>
        </article>

        {/* Compact Interactive 5-Step Personal Teaching Approach */}
        <article className="exp-method-card">
          <div className="exp-method-head">
            <h3 className="exp-method-title">{copy.methodHeading}</h3>
            <p className="exp-method-note">{copy.methodNote}</p>
          </div>

          <div className="exp-method-steps" role="group" aria-label={copy.methodHeading}>
            {methodSteps.map((step, idx) => (
              <button
                key={step.code}
                type="button"
                className="exp-method-btn"
                aria-pressed={activeMethodIdx === idx}
                onClick={() => setActiveMethodIdx(idx)}
              >
                <span className="exp-method-code tabular-nums-mono">{step.code}</span>
                <span className="exp-method-name">{step.title}</span>
              </button>
            ))}
          </div>

          {activeMethod && (
            <div className="exp-method-detail" aria-live="polite">
              <span className="exp-method-detail-code tabular-nums-mono">
                {activeMethod.code} // {activeMethod.title}
              </span>
              <p>{activeMethod.detail}</p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
