import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECT_CATALOGUE_STATE, ROUTES } from "@/shared/routes/routePaths";

/**
 * Refined Homepage Hero CTAs.
 * - Primary CTA preserves V2.20 direct project catalogue destination (clean URL /development)
 * - Secondary CTA preserves direct Contact destination
 * - Precision directional wipe + dual-arrow launch, zero oversized magnetic drift
 */
export default function HeroActions({ primaryLabel, secondaryLabel }) {
  return (
    <div className="world-actions">
      <Link
        to={ROUTES.development}
        state={PROJECT_CATALOGUE_STATE}
        className="hero-cta-primary"
      >
        <span className="hero-cta-fill" aria-hidden="true" />
        <span className="hero-cta-brackets" aria-hidden="true" />
        <span className="hero-cta-label">{primaryLabel}</span>
        <span className="hero-cta-arrow" aria-hidden="true">
          <ArrowUpRight className="hero-cta-arrow-a" size={18} />
          <ArrowUpRight className="hero-cta-arrow-b" size={18} />
        </span>
      </Link>

      <Link to={ROUTES.contact} className="hero-cta-secondary">
        <span className="hero-cta-sec-label">{secondaryLabel}</span>
        <span className="hero-cta-sec-arrow" aria-hidden="true">
          <ArrowRight className="hero-cta-sec-a" size={17} />
          <ArrowRight className="hero-cta-sec-b" size={17} />
        </span>
        <span className="hero-cta-sec-trace" aria-hidden="true" />
      </Link>
    </div>
  );
}
