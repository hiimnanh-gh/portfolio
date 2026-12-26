import { useEffect, useRef } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight } from "lucide-react";
import { getProjectPath } from "@/shared/routes/routePaths";
import { useSharedProjectTransition } from "@/shared/motion/useSharedProjectTransition";
import FeaturedArtwork from "./artwork/LazyFeaturedArtwork";

const FINE_POINTER_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function getArtworkBadge(project, copy) {
  if (project.id === "smart-home") return copy.prototypeTag;
  if (project.id === "devtools-suite") return copy.clientSideTag;
  return copy.illustrationTag;
}

/**
 * Persistent Desktop Interactive Preview Stage (16:10).
 * - Keeps all 4 lightweight SVG plates mounted so rapid project switching has
 *   zero remounting, zero flicker and zero stale transitions.
 * - Only the active visible plate runs internal CSS motion; offscreen or
 *   inactive plates stay paused.
 * - Restrained RAF-interpolated 3D tilt (±3.2deg) & layer parallax on fine pointers.
 */
export default function ProjectPreviewStage({
  projects,
  activeIndex,
  previousIndex,
  stageActive,
  isDesktopStage = true,
  reducedMotion,
  copy,
}) {
  const frameRef = useRef(null);
  const activeProject = projects[activeIndex] ?? projects[0];
  const stageOriginKey = activeProject ? `home-stage-${activeProject.slug}` : null;
  const stageVtStyle = useSharedProjectTransition(activeProject?.slug, {
    role: "source",
    originKey: stageOriginKey,
    enabled: Boolean(activeProject) && isDesktopStage,
  });

  // Restrained fine-pointer 3D tilt & internal SVG layer parallax (zero React setState)
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || reducedMotion || !stageActive || typeof window === "undefined") {
      return undefined;
    }

    const media = window.matchMedia(FINE_POINTER_QUERY);
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    function apply(x, y) {
      frame.style.setProperty("--pv-rx", `${(-y * 3.2).toFixed(2)}deg`);
      frame.style.setProperty("--pv-ry", `${(x * 3.2).toFixed(2)}deg`);
      frame.style.setProperty("--pv-px", `${(x * 8).toFixed(2)}px`);
      frame.style.setProperty("--pv-py", `${(y * 6).toFixed(2)}px`);
    }

    function step() {
      rafId = 0;
      if (!frame.isConnected || document.hidden || !media.matches) {
        tx = 0;
        ty = 0;
        cx = 0;
        cy = 0;
        apply(0, 0);
        return;
      }
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      apply(cx, cy);
      if (Math.abs(tx - cx) > 0.004 || Math.abs(ty - cy) > 0.004) {
        rafId = requestAnimationFrame(step);
      } else {
        cx = tx;
        cy = ty;
        apply(cx, cy);
      }
    }

    function onMove(event) {
      if (!media.matches || event.pointerType === "touch") return;
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      if (!rafId) rafId = requestAnimationFrame(step);
    }

    function onLeave() {
      tx = 0;
      ty = 0;
      if (!rafId) rafId = requestAnimationFrame(step);
    }

    frame.addEventListener("pointermove", onMove);
    frame.addEventListener("pointerleave", onLeave);
    frame.addEventListener("pointercancel", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      apply(0, 0);
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
      frame.removeEventListener("pointercancel", onLeave);
    };
  }, [reducedMotion, stageActive]);

  if (!activeProject) return null;

  const badgeLabel = getArtworkBadge(activeProject, copy);
  const indexLabel = String(activeIndex + 1).padStart(2, "0");
  const totalLabel = String(projects.length).padStart(2, "0");

  return (
    <aside
      className="fp-stage-col"
      aria-label={copy.previewAria}
      data-project-id={activeProject.id}
      data-project-slug={activeProject.slug}
    >
      <div className="fp-stage-sticky">
        <div
          ref={frameRef}
          className="fp-stage-frame"
          style={stageVtStyle}
          data-accent={activeProject.visualVariant}
        >
          <div className="fp-stage-chrome" aria-hidden="true">
            <span className="fp-stage-code tabular-nums-mono">
              <i />
              {indexLabel} / {activeProject.caption.code}
            </span>
            <span className="fp-stage-tag tabular-nums-mono">{badgeLabel}</span>
          </div>

          <div className="fp-stage-viewport">
            {projects.map((project, idx) => {
              const isCurrent = idx === activeIndex;
              const isLeaving = idx === previousIndex && idx !== activeIndex;
              const state = isCurrent ? "active" : isLeaving ? "leaving" : "idle";

              return (
                <div
                  key={project.id}
                  className="fp-stage-plate"
                  data-state={state}
                  data-project-id={project.id}
                  aria-hidden={!isCurrent}
                >
                  <FeaturedArtwork
                    variant={project.visualVariant}
                    active={isCurrent && stageActive && !reducedMotion}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="fp-stage-meta" key={activeProject.id}>
          <div className="fp-stage-meta-top tabular-nums-mono">
            <span>{activeProject.roleLabel}</span>
            <span>
              {activeProject.year} · {indexLabel}/{totalLabel}
            </span>
          </div>
          <p className="fp-stage-summary">{activeProject.summary}</p>
          <Link
            to={getProjectPath(activeProject.slug)}
            vtOrigin={stageOriginKey}
            vtProject={activeProject.slug}
            className="fp-stage-link"
          >
            <span>{copy.openProjectLabel}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
