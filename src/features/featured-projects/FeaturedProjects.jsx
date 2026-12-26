import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects, localizeProject } from "@/content";
import { PROJECT_CATALOGUE_STATE, ROUTES } from "@/shared/routes/routePaths";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import FeaturedProjectRow from "./FeaturedProjectRow";
import ProjectPreviewStage from "./ProjectPreviewStage";
import "./styles/featured-projects.css";

const DESKTOP_STAGE_MQ = "(min-width: 1024px)";

function subscribeDesktopStage(notify) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia(DESKTOP_STAGE_MQ);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
}

function getDesktopStageSnapshot() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia(DESKTOP_STAGE_MQ).matches;
}

/**
 * Interactive Homepage Featured Project Showcase.
 * Transforms the featured work list into an asymmetric editorial split on desktop
 * and visible single-tap illustrated previews on mobile/tablet.
 */
export default function FeaturedProjects({ lang, homeCopy, featuredCopy }) {
  const sectionRef = useRef(null);
  const { isActive } = useAnimationVisibility(sectionRef, {
    threshold: 0,
    rootMargin: "120px 0px",
  });
  const reduced = useMotionPreference();
  const isDesktopStage = useSyncExternalStore(
    subscribeDesktopStage,
    getDesktopStageSnapshot,
    () => true
  );

  const projects = useMemo(
    () => getFeaturedProjects().map((entry) => localizeProject(entry, lang)),
    [lang]
  );

  const [selection, setSelection] = useState({ active: 0, previous: -1 });

  const handleSelect = useCallback((nextIdx) => {
    setSelection((prev) => {
      if (prev.active === nextIdx) return prev;
      return { active: nextIdx, previous: prev.active };
    });
  }, []);

  const safeActive =
    selection.active >= 0 && selection.active < projects.length ? selection.active : 0;
  const activeCounter = `${String(safeActive + 1).padStart(2, "0")} / ${String(
    projects.length
  ).padStart(2, "0")}`;

  return (
    <section
      ref={sectionRef}
      className="fp-section"
      aria-labelledby="home-featured-heading"
      data-in-view={isActive ? "true" : "false"}
    >
      {/* Subtle vertical guide connecting Hero Five Worlds strip to Selected Work */}
      <div className="fp-bridge" aria-hidden="true">
        <span className="fp-bridge-line" />
      </div>

      <header className="fp-header">
        <div className="fp-header-copy">
          <div className="fp-kicker-row tabular-nums-mono">
            <span className="fp-kicker">{featuredCopy.kicker}</span>
            <span className="fp-counter" aria-live="polite" aria-atomic="true">
              {activeCounter}
            </span>
          </div>
          <h2 id="home-featured-heading" className="fp-heading">
            {homeCopy.featuredHeading}
          </h2>
        </div>

        <Link
          to={ROUTES.development}
          state={PROJECT_CATALOGUE_STATE}
          className="fp-all-link"
        >
          <span>{homeCopy.viewAllProjects}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </header>

      <div className="fp-layout">
        <div className="fp-list" role="list">
          {projects.map((project, idx) => (
            <div key={project.id} role="listitem">
              <FeaturedProjectRow
                project={project}
                index={idx}
                selected={idx === safeActive}
                sectionActive={isActive}
                isDesktopStage={isDesktopStage}
                reducedMotion={reduced}
                copy={featuredCopy}
                onSelect={handleSelect}
              />
            </div>
          ))}
        </div>

        <ProjectPreviewStage
          projects={projects}
          activeIndex={safeActive}
          previousIndex={selection.previous}
          stageActive={isActive}
          isDesktopStage={isDesktopStage}
          reducedMotion={reduced}
          copy={featuredCopy}
        />
      </div>
    </section>
  );
}
