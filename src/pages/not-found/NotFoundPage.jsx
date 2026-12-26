import { Link } from "@/shared/motion/MotionLinks";
import { useLocation } from "react-router";
import { ArrowRight, Home } from "lucide-react";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES, PROJECT_CATALOGUE_STATE } from "@/app/routes/routePaths";

export default function NotFoundPage() {
  const { locale } = useLanguage();
  const location = useLocation();
  const copy = locale.pages.notFound;
  const common = locale.common;

  return (
    <section
      className="studio-body route-feedback-section"
      aria-labelledby="not-found-heading"
    >
      <div className="route-feedback-card">
        <p className="route-feedback-kicker tabular-nums-mono">{copy.kicker}</p>

        <h1 id="not-found-heading" className="route-feedback-title">
          {copy.title}
        </h1>

        <p className="route-feedback-body">{copy.description}</p>

        <p className="route-feedback-path tabular-nums-mono">
          <span>{copy.requestedPathLabel}:</span>
          <code>{location.pathname}</code>
        </p>

        <div className="route-feedback-actions">
          <Link to={ROUTES.home} className="btn-primary min-h-[44px]">
            <Home size={16} aria-hidden="true" />
            <span>{common.returnHome}</span>
          </Link>

          <Link to={ROUTES.development} state={PROJECT_CATALOGUE_STATE} className="btn-secondary min-h-[44px]">
            <span>{common.exploreProjects}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
