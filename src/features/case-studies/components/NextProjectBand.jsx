import { Link } from "@/shared/motion/MotionLinks";
import { ArrowLeft, ArrowUpRight, LayoutGrid } from "lucide-react";
import {
  getProjectPath,
  PROJECT_CATALOGUE_STATE,
  ROUTES,
} from "@/app/routes/routePaths";
import { useSharedProjectTransition } from "@/shared/motion/useSharedProjectTransition";
import ProjectPrint from "@/features/projects/ProjectPrint";

/**
 * Premium Project-to-Project Navigation Band.
 * - Large editorial Next Project card with lightweight project preview plate
 *   (never pre-mounts heavy interactive simulations)
 * - Clean Previous Project link + Return-to-Catalogue action preserving V2.20 state
 */
export default function NextProjectBand({
  prevProject,
  nextProject,
  nextIndexLabel,
  totalLabel,
  commonCopy,
  paginationAria,
}) {
  const nextOrigin = nextProject ? `case-next-${nextProject.slug}` : null;
  const nextPlateVtStyle = useSharedProjectTransition(nextProject?.slug, {
    role: "source",
    originKey: nextOrigin,
    enabled: Boolean(nextProject),
  });

  return (
    <nav className="cs-next-nav" aria-label={paginationAria}>
      {nextProject && (
        <Link
          to={getProjectPath(nextProject.slug)}
          vtOrigin={nextOrigin}
          vtProject={nextProject.slug}
          className="cs-next-hero"
          data-accent={nextProject.visualVariant}
        >
          <div className="cs-next-copy">
            <div className="cs-next-kicker tabular-nums-mono">
              <span>{commonCopy.nextProject}</span>
              <span aria-hidden="true">·</span>
              <span>
                {nextIndexLabel} / {totalLabel}
              </span>
            </div>

            <h2 className="cs-next-title">
              <span>{nextProject.title}</span>
              <ArrowUpRight size={28} aria-hidden="true" className="cs-next-arrow" />
            </h2>

            <p className="cs-next-meta tabular-nums-mono">
              {nextProject.roleLabel} · {nextProject.year} ·{" "}
              {nextProject.technologies.slice(0, 3).join(" · ")}
            </p>
          </div>

          <div
            className="cs-next-preview"
            style={nextPlateVtStyle}
            data-vt-project={nextProject.slug}
            aria-hidden="true"
          >
            <div className="cs-next-preview-bar tabular-nums-mono">
              <span>{nextProject.caption.code}</span>
              <span>{nextProject.caption.tag}</span>
            </div>
            <div className="cs-next-preview-svg">
              <ProjectPrint
                id={nextProject.id}
                variant={nextProject.visualVariant}
              />
            </div>
          </div>
        </Link>
      )}

      <div className="cs-next-footer-row">
        {prevProject ? (
          <Link to={getProjectPath(prevProject.slug)} className="cs-prev-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="cs-prev-label">
              <em className="tabular-nums-mono">{commonCopy.previousProject}</em>
              <strong>{prevProject.shortTitle || prevProject.title}</strong>
            </span>
          </Link>
        ) : (
          <span aria-hidden="true" />
        )}

        <Link
          to={ROUTES.development}
          state={PROJECT_CATALOGUE_STATE}
          className="cs-catalogue-link"
        >
          <LayoutGrid size={16} aria-hidden="true" />
          <span>{commonCopy.backToProjects}</span>
        </Link>
      </div>
    </nav>
  );
}
