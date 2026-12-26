import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight } from "lucide-react";
import { getProjectPath } from "@/shared/routes/routePaths";
import { useSharedProjectTransition } from "@/shared/motion/useSharedProjectTransition";
import FeaturedArtwork from "./artwork/LazyFeaturedArtwork";

function getMobileBadge(project, copy) {
  if (project.id === "smart-home") return copy.prototypeTag;
  if (project.id === "devtools-suite") return copy.clientSideTag;
  return copy.illustrationTag;
}

/**
 * Editorial Featured Project Row.
 * - Desktop: interactive selection row that drives the persistent right-side stage
 *   on mouse hover or keyboard focus while keeping single-click/Enter navigation.
 * - Mobile/Tablet (< 1024px): displays its own visible 16:10 project preview inline
 *   so every featured project is immediately recognizable and opens in one tap.
 */
export default function FeaturedProjectRow({
  project,
  index,
  selected,
  sectionActive,
  isDesktopStage = true,
  reducedMotion,
  copy,
  onSelect,
}) {
  const number = String(index + 1).padStart(2, "0");
  const detailPath = getProjectPath(project.slug);
  const previewStack = project.technologies.slice(0, 3).join(" · ");
  const mobileBadge = getMobileBadge(project, copy);
  const originKey = isDesktopStage
    ? `home-stage-${project.slug}`
    : `home-mobile-${project.slug}`;
  const mobileVtStyle = useSharedProjectTransition(project.slug, {
    role: "source",
    originKey: `home-mobile-${project.slug}`,
    enabled: !isDesktopStage,
  });

  return (
    <article
      className="fp-row"
      data-selected={selected ? "true" : "false"}
      data-project-id={project.id}
      data-project-slug={project.slug}
      data-accent={project.visualVariant}
    >
      <Link
        to={detailPath}
        vtOrigin={originKey}
        vtProject={project.slug}
        className="fp-row-link"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onSelect(index);
        }}
        onFocus={() => onSelect(index)}
      >
        <span className="fp-row-rail" aria-hidden="true" />

        {/* Mobile/Tablet visible preview (hidden on desktop where sticky stage handles preview) */}
        <div className="fp-mobile-preview" style={mobileVtStyle} aria-hidden="true">
          <div className="fp-mobile-chrome tabular-nums-mono">
            <span>{number} / {project.caption.code}</span>
            <span>{mobileBadge}</span>
          </div>
          <div className="fp-mobile-frame">
            <FeaturedArtwork
              variant={project.visualVariant}
              active={sectionActive && !reducedMotion}
            />
          </div>
        </div>

        <div className="fp-row-grid">
          <span className="fp-row-index tabular-nums-mono" aria-hidden="true">
            {number}
          </span>

          <div className="fp-row-main">
            <div className="fp-row-kicker tabular-nums-mono">
              <span>{project.roleLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h3 className="fp-row-title">{project.title}</h3>

            <p className="fp-row-tech tabular-nums-mono">{previewStack}</p>
          </div>

          <span className="fp-row-arrow" aria-hidden="true">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </Link>
    </article>
  );
}
