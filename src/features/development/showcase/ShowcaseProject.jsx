import { useRef } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, Cpu, GitBranch } from "lucide-react";
import { getProjectPath, ROUTES } from "@/shared/routes/routePaths";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useSharedProjectTransition } from "@/shared/motion/useSharedProjectTransition";
import EmsCadPreview from "@/features/projects/previews/EmsCadPreview";
import CinemaPreview from "@/features/projects/previews/CinemaPreview";
import SmartHomePreview from "@/features/projects/previews/SmartHomePreview";
import DevToolsPreview from "@/features/projects/previews/DevToolsPreview";

function renderInteractivePreview(project, copy, isActive, reducedMotion) {
  if (project.id === "ems-cad") {
    return (
      <EmsCadPreview
        copy={copy.previews.ems}
        isActive={isActive}
        reducedMotion={reducedMotion}
      />
    );
  }
  if (project.id === "cinema-management") {
    return (
      <CinemaPreview
        copy={copy.previews.cinema}
        isActive={isActive}
        reducedMotion={reducedMotion}
      />
    );
  }
  if (project.id === "smart-home") {
    return (
      <SmartHomePreview
        copy={copy.previews.smartHome}
        isActive={isActive}
        reducedMotion={reducedMotion}
      />
    );
  }
  return <DevToolsPreview copy={copy.previews.devTools} />;
}

/**
 * Single Featured Project Editorial Showcase Row.
 * Alternates copy/visual columns on desktop while staying copy-first on mobile.
 */
export default function ShowcaseProject({
  project,
  index,
  copy,
  drawerCopy,
  reducedMotion,
  refCallback,
}) {
  const localRef = useRef(null);
  const { isActive } = useAnimationVisibility(localRef, {
    threshold: 0,
    rootMargin: "120px 0px",
  });

  const number = String(index + 1).padStart(2, "0");
  const align = index % 2 === 1 ? "reversed" : "standard";
  const detailPath = getProjectPath(project.slug);
  const keyStack = project.technologies.slice(0, 5);
  const showcaseOrigin = `dev-showcase-${project.slug}`;
  const stageVtStyle = useSharedProjectTransition(project.slug, {
    role: "source",
    originKey: showcaseOrigin,
  });

  function setRefs(node) {
    localRef.current = node;
    refCallback?.(node);
  }

  return (
    <article
      ref={setRefs}
      className="sc-item scroll-mt-[calc(var(--header-height)+1.25rem)]"
      data-project-id={project.id}
      data-accent={project.visualVariant}
      data-align={align}
      data-in-view={isActive ? "true" : "false"}
    >
      <div className="sc-item-copy">
        <div className="sc-item-meta tabular-nums-mono">
          <span className="sc-item-code">
            {number} / {project.caption.code}
          </span>
          <span className="sc-item-sep" aria-hidden="true">·</span>
          <span>{project.roleLabel}</span>
          <span className="sc-item-sep" aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <h3 className="sc-item-title">{project.title}</h3>
        <p className="sc-item-summary">{project.summary}</p>

        <dl className="sc-item-facts">
          <div>
            <dt className="tabular-nums-mono">{drawerCopy.contribution}</dt>
            <dd>{project.contribution}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{drawerCopy.challenge}</dt>
            <dd>{project.challenge}</dd>
          </div>
        </dl>

        {project.attributionNote && (
          <p className="sc-item-note">{project.attributionNote}</p>
        )}

        <ul className="sc-item-stack tabular-nums-mono" aria-label={drawerCopy.stack}>
          {keyStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="sc-item-actions">
          <Link
            to={detailPath}
            vtOrigin={showcaseOrigin}
            vtProject={project.slug}
            className="sc-action-primary"
          >
            <span>{copy.exploreCaseStudy}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>

          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sc-action-secondary"
            >
              <GitBranch size={15} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {project.id === "smart-home" && (
            <Link to={ROUTES.embedded} className="sc-action-secondary">
              <Cpu size={15} aria-hidden="true" />
              <span>{copy.exploreEmbedded}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      <div className="sc-item-stage" style={stageVtStyle}>
        {renderInteractivePreview(project, copy, isActive, reducedMotion)}
      </div>
    </article>
  );
}
