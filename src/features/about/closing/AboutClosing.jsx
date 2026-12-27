import { ArrowUpRight } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { PROJECT_CATALOGUE_STATE, ROUTES } from "@/app/routes/routePaths";

/**
 * Chapter 07 — Looking Ahead & Availability Summary.
 * Grounded current goals paired with clear recruiter-ready collaboration criteria
 * and direct Contact + Projects CTAs.
 */
export default function AboutClosing({ copy }) {
  return (
    <section
      id="looking-ahead"
      tabIndex={-1}
      className="ab-closing"
      aria-labelledby="looking-ahead-heading"
      data-reveal="editorial"
    >
      <div className="ab-closing-main">
        <p className="ab-kicker tabular-nums-mono">{copy.kicker}</p>
        <h2 id="looking-ahead-heading" className="ab-closing-title">
          {copy.heading}
        </h2>
        <p className="ab-closing-body">{copy.bodyPrimary}</p>
        <p className="ab-closing-body">{copy.bodySecondary}</p>

        <div className="ab-closing-actions">
          <Link to={ROUTES.contact} className="ab-btn ab-btn--primary">
            <span>{copy.primaryCta}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link
            to={ROUTES.development}
            state={PROJECT_CATALOGUE_STATE}
            vtWorld="development"
            className="ab-btn ab-btn--secondary"
          >
            <span>{copy.secondaryCta}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <dl className="ab-availability-list">
        <div>
          <dt className="tabular-nums-mono">{copy.availability.rolesLabel}</dt>
          <dd>{copy.availability.rolesValue}</dd>
        </div>
        <div>
          <dt className="tabular-nums-mono">{copy.availability.modesLabel}</dt>
          <dd>{copy.availability.modesValue}</dd>
        </div>
        <div>
          <dt className="tabular-nums-mono">{copy.availability.locationLabel}</dt>
          <dd>{copy.availability.locationValue}</dd>
        </div>
      </dl>
    </section>
  );
}
