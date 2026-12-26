import { ArrowDown, ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";
import ProjectPrint from "@/features/projects/ProjectPrint";
import { useSharedProjectTransition } from "@/shared/motion/useSharedProjectTransition";

/**
 * Cinematic Project Case Study Hero.
 * - One semantic <h1> per project using short editorial display title while
 *   preserving the official full project title directly below.
 * - Restrained entrance respecting reduced motion & never blocking input.
 */
export default function CaseStudyHero({
  project,
  story,
  indexLabel,
  totalLabel,
  teamLabel,
  drawerCopy,
  uiCopy,
  onExploreExperience,
}) {
  const githubUrl = project.links?.github ?? null;
  const demoUrl = project.links?.demo ?? null;
  const heroPlateVtStyle = useSharedProjectTransition(project.slug, {
    role: "destination",
  });

  return (
    <header
      className="cs-hero"
      data-project={project.id}
      data-tier={project.featured ? "featured" : "archive"}
    >
      <div className="cs-hero-grid">
        <div className="cs-hero-copy">
          <div className="cs-hero-kicker tabular-nums-mono">
            <span className="cs-hero-index">
              {indexLabel} / {totalLabel}
            </span>
            <span className="cs-hero-rule" aria-hidden="true" />
            <span>
              {story.eyebrow} · {project.categoryLabels.join(" · ")}
            </span>
          </div>

          <h1 className="cs-hero-title">
            {story.displayTitle}
            <i className="cs-hero-dot" aria-hidden="true">.</i>
          </h1>

          {story.displayTitle.toLowerCase() !== project.title.toLowerCase() && (
            <p className="cs-hero-official">{project.title}</p>
          )}

          <p className="cs-hero-summary">{project.summary}</p>

          {/* Actions */}
          <div className="cs-hero-actions">
            {onExploreExperience && (
              <button
                type="button"
                className="cs-btn cs-btn--primary"
                onClick={onExploreExperience}
              >
                <span>{story.primaryActionLabel || uiCopy.exploreExperience}</span>
                <ArrowDown size={16} aria-hidden="true" />
              </button>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-btn cs-btn--secondary"
              >
                <GitBranch size={15} aria-hidden="true" />
                <span>{uiCopy.viewSource}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}

            {demoUrl && project.id !== "portfolio" && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-btn cs-btn--ghost"
              >
                <span>{drawerCopy.openDemo}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Factual Metadata Strip */}
          <dl className="cs-meta-strip">
            <div>
              <dt className="tabular-nums-mono">{drawerCopy.roleLabel}</dt>
              <dd>{project.roleLabel}</dd>
            </div>
            <div>
              <dt className="tabular-nums-mono">{drawerCopy.yearLabel}</dt>
              <dd className="tabular-nums-mono">{project.year}</dd>
            </div>
            <div>
              <dt className="tabular-nums-mono">{drawerCopy.typeLabel}</dt>
              <dd>{project.typeLabel}</dd>
            </div>
            <div>
              <dt className="tabular-nums-mono">{drawerCopy.statusLabel}</dt>
              <dd>{project.statusLabel}</dd>
            </div>
            {teamLabel && (
              <div>
                <dt className="tabular-nums-mono">{drawerCopy.teamLabel}</dt>
                <dd>{teamLabel}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Project-Specific Visual Emblem Plate */}
        <div
          className="cs-hero-plate"
          style={heroPlateVtStyle}
          data-vt-project={project.slug}
          aria-hidden="true"
        >
          <div className="cs-hero-plate-head tabular-nums-mono">
            <span className="cs-plate-code">
              <i />
              {project.caption.code}
            </span>
            <span>{project.caption.tag}</span>
          </div>

          <div className="cs-hero-plate-visual">
            <ProjectPrint id={project.id} variant={project.visualVariant} />
          </div>

          <div className="cs-hero-plate-foot tabular-nums-mono">
            <span>{story.plateBadge}</span>
            <span>{project.technologies.slice(0, 3).join(" · ")}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
