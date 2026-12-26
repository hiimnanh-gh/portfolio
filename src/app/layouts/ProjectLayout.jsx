import { Link } from "@/shared/motion/MotionLinks";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/shared/contexts/languageContext";
import {
  ROUTES,
  PROJECT_CATALOGUE_STATE,
  getProjectPath,
} from "@/app/routes/routePaths";

export default function ProjectLayout({
  children,
  prevProject = null,
  nextProject = null,
  kicker = null,
}) {
  const { locale } = useLanguage();
  const common = locale.common;
  const detailCopy = locale.pages.projectDetail;

  return (
    <div className="studio-body project-layout">
      <div className="project-layout-bar">
        <Link to={ROUTES.development} state={PROJECT_CATALOGUE_STATE} className="project-back-link">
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
        <nav
          className="project-pagination"
          aria-label={detailCopy.paginationAria}
        >
          {prevProject ? (
            <Link
              to={getProjectPath(prevProject.slug)}
              className="project-pagination-card"
            >
              <span className="tabular-nums-mono inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.06em] text-ink-muted">
                <ArrowLeft size={14} aria-hidden="true" />
                {common.previousProject}
              </span>
              <span className="mt-1.5 text-base font-semibold text-ink-primary sm:text-lg">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div aria-hidden="true" />
          )}

          {nextProject && (
            <Link
              to={getProjectPath(nextProject.slug)}
              className="project-pagination-card project-pagination-card--next"
            >
              <span className="tabular-nums-mono inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.06em] text-ink-muted">
                {common.nextProject}
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="mt-1.5 text-base font-semibold text-ink-primary sm:text-lg">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
