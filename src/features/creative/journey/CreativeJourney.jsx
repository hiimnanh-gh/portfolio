import { Award, Clapperboard, Compass } from "lucide-react";
import { formatTemplate } from "@/content";

/**
 * Chapter 04 — Personal Creative Journey (2015 -> 2026).
 * Strictly verified biographical milestones, film crew roles, student music club
 * leadership (generalized per privacy policy — no club name, institution or member IDs),
 * and personal interests outside software engineering.
 */
export default function CreativeJourney({
  copy,
  leadership,
  filmmaking,
  personalInterests,
  membersBadgeTemplate,
}) {
  return (
    <section
      id="creative-journey"
      tabIndex={-1}
      className="cr-section cr-journey-section"
      aria-labelledby="creative-journey-heading"
      data-reveal="editorial"
    >
      <header className="cr-section-head">
        <div>
          <p className="cr-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="creative-journey-heading" className="cr-section-title">
            {copy.heading}
          </h2>
          <p className="cr-section-lead">{copy.story}</p>
        </div>
      </header>

      {/* Film-strip Chronological Timeline */}
      <div className="cr-filmstrip" aria-label={copy.heading}>
        <div className="cr-sprockets" aria-hidden="true" />
        <ol className="cr-timeline-grid">
          {copy.milestones.map((m) => (
            <li key={m.year} className="cr-milestone-card">
              <div className="cr-milestone-meta tabular-nums-mono">
                <span className="cr-milestone-year">{m.year}</span>
                <span className="cr-milestone-tag">{m.tag}</span>
              </div>
              <h3 className="cr-milestone-title">{m.title}</h3>
              <p className="cr-milestone-detail">{m.detail}</p>
            </li>
          ))}
        </ol>
        <div className="cr-sprockets" aria-hidden="true" />
      </div>

      {/* Verified Leadership, Film Crew & Personal Interests Grid */}
      <div className="cr-journey-cards">
        <article className="cr-journey-card cr-journey-card--leadership">
          <div className="cr-card-kicker tabular-nums-mono">
            <Award size={15} aria-hidden="true" />
            <span>
              {leadership.periodLabel} ·{" "}
              {formatTemplate(membersBadgeTemplate, {
                members: leadership.approximateMembers,
              })}
            </span>
          </div>
          <h3 className="cr-sub-heading">{leadership.role}</h3>
          <ul className="cr-resp-list">
            {leadership.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="cr-honesty-note">{copy.leadershipPrivacy}</p>
        </article>

        <div className="cr-journey-side">
          <article className="cr-journey-card">
            <div className="cr-card-kicker tabular-nums-mono">
              <Clapperboard size={15} aria-hidden="true" />
              <span>{copy.filmToolsHeading}</span>
            </div>
            <p className="cr-body-text">{filmmaking.summary}</p>
            <div className="cr-tag-cloud">
              {filmmaking.roles.map((r) => (
                <span key={r} className="cr-static-tag">
                  {r}
                </span>
              ))}
              {filmmaking.tools.map((tool) => (
                <span key={tool} className="cr-static-tag cr-static-tag--mono tabular-nums-mono">
                  {tool}
                </span>
              ))}
            </div>
          </article>

          <article className="cr-journey-card">
            <div className="cr-card-kicker tabular-nums-mono">
              <Compass size={15} aria-hidden="true" />
              <span>{copy.interestsHeading}</span>
            </div>
            <div className="cr-tag-cloud">
              {personalInterests.map((interest) => (
                <span key={interest} className="cr-static-tag">
                  {interest}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
