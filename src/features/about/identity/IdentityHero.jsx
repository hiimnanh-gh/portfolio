import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { PROJECT_CATALOGUE_STATE, ROUTES } from "@/app/routes/routePaths";
import PortraitStage from "./PortraitStage";

/**
 * Chapter 00 — Personal Identity Hero ("THE PERSON BEHIND THE CODE").
 * Balances authoritative display typography with warm, grounded storytelling,
 * two clean primary actions, and PortraitStage (approved photography or bespoke NA monograph).
 */
export default function IdentityHero({ copy, profile, portraits, onJumpToJourney }) {
  return (
    <section className="ab-hero" aria-labelledby="about-heading">
      <div className="ab-hero-bar tabular-nums-mono">
        <p className="ab-kicker">
          <span className="ab-kicker-dot" aria-hidden="true" />
          <span>{copy.kicker}</span>
        </p>
        <span className="ab-location-pill">{copy.locationBadge}</span>
      </div>

      <div className="ab-hero-grid">
        <header className="ab-hero-copy">
          <h1 id="about-heading" className="ab-hero-title">
            <span className="ab-hero-greeting">{copy.greeting}</span>
            <em className="ab-hero-name">{copy.displayName}</em>
          </h1>

          <p className="ab-hero-tagline">{copy.tagline}</p>

          <div className="ab-role-row">
            {copy.roles.map((role) => (
              <span key={role} className="ab-role-pill">
                {role}
              </span>
            ))}
            <span className="ab-nick-pill tabular-nums-mono">
              {copy.nicknameLabel}: {profile.nickname}
            </span>
          </div>

          <div className="ab-hero-prose">
            <p>{copy.introPrimary}</p>
            <p>{copy.introSecondary}</p>
          </div>

          <div className="ab-hero-actions">
            <button
              type="button"
              className="ab-btn ab-btn--primary"
              onClick={onJumpToJourney}
            >
              <span>{copy.primaryCta}</span>
              <ArrowDown size={17} aria-hidden="true" />
            </button>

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
        </header>

        <PortraitStage
          portraits={portraits}
          copy={copy}
          fullName={profile.fullName}
          nickname={profile.nickname}
        />
      </div>
    </section>
  );
}
