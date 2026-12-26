import { Link } from "@/shared/motion/MotionLinks";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/shared/contexts/languageContext";
import {
  ROUTES,
  PROJECT_CATALOGUE_STATE,
} from "@/app/routes/routePaths";
import NextProjectBand from "@/features/case-studies/components/NextProjectBand";

export default function ProjectLayout({
  children,
  prevProject = null,
  nextProject = null,
  nextIndexLabel = null,
  totalLabel = null,
  kicker = null,
}) {
  const { locale } = useLanguage();
  const common = locale.common;
  const detailCopy = locale.pages.projectDetail;

  return (
    <div className="studio-body project-layout">
      <div className="project-layout-bar">
        <Link
          to={ROUTES.development}
          state={PROJECT_CATALOGUE_STATE}
          className="project-back-link"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{common.backToProjects}</span>
        </Link>

        {kicker && (
          <span className="tabular-nums-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
            {kicker}
          </span>
        )}
      </div>

      <div className="project-layout-content">{children}</div>

      {(prevProject || nextProject) && (
        <NextProjectBand
          prevProject={prevProject}
          nextProject={nextProject}
          nextIndexLabel={nextIndexLabel}
          totalLabel={totalLabel}
          commonCopy={common}
          paginationAria={detailCopy.paginationAria}
        />
      )}
    </div>
  );
}
