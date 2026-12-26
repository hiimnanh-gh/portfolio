import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getFeaturedProjects, localizeProject } from "@/content";
import ShowcaseProject from "./ShowcaseProject";
import "./showcase.css";

/**
 * Chapter 01 — Selected Work Showcase (`#works`).
 * Presents all 4 featured projects in alternating editorial compositions, each
 * paired with a bespoke, lightweight, offscreen-suspendable interactive preview.
 */
export default function FeaturedShowcase({ lang, copy, drawerCopy, reducedMotion }) {
  const projects = useMemo(
    () => getFeaturedProjects().map((entry) => localizeProject(entry, lang)),
    [lang]
  );

  const [activeId, setActiveId] = useState(projects[0]?.id ?? "ems-cad");
  const itemRefs = useRef({});

  // Track which featured showcase is currently centered in the viewport for the progress rail
  useEffect(() => {
    if (typeof IntersectionObserver !== "function") return undefined;
    const nodes = projects.map((p) => itemRefs.current[p.id]).filter(Boolean);
    if (!nodes.length) return undefined;

    const ratios = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.dataset.projectId, entry.intersectionRatio);
        }
        let bestId = null;
        let bestRatio = 0;
        for (const [id, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId && bestRatio > 0.12) {
          setActiveId(bestId);
        }
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85], rootMargin: "-15% 0px -25% 0px" }
    );

    for (const node of nodes) io.observe(node);
    return () => io.disconnect();
  }, [projects]);

  const jumpToProject = useCallback(
    (id) => {
      const target = itemRefs.current[id];
      if (!target) return;
      setActiveId(id);
      target.scrollIntoView({
        block: "start",
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion]
  );

  return (
    <section
      id="works"
      tabIndex={-1}
      aria-labelledby="dev-selected-heading"
      className="sc-section scroll-mt-[var(--header-height)] focus:outline-none"
    >
      <header className="sc-header">
        <div className="sc-header-lead">
          <p className="sc-kicker tabular-nums-mono">
            <span className="sc-kicker-code">01</span>
            <span className="sc-kicker-rule" aria-hidden="true" />
            <span>{copy.kicker}</span>
          </p>
          <h2 id="dev-selected-heading" className="sc-heading">
            {copy.heading}
          </h2>
          <p className="sc-subtitle">{copy.subtitle}</p>
        </div>

        {/* Functional Selected Work progress rail (shows active showcase + direct jump) */}
        <nav className="sc-rail" aria-label={copy.railAria}>
          {projects.map((project, idx) => {
            const isCurrent = project.id === activeId;
            return (
              <button
                key={project.id}
                type="button"
                className="sc-rail-item tabular-nums-mono"
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => jumpToProject(project.id)}
              >
                <span className="sc-rail-num">{String(idx + 1).padStart(2, "0")}</span>
                <span className="sc-rail-name">{project.shortTitle}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <div className="sc-list">
        {projects.map((project, idx) => (
          <ShowcaseProject
            key={project.id}
            refCallback={(node) => {
              itemRefs.current[project.id] = node;
            }}
            project={project}
            index={idx}
            copy={copy}
            drawerCopy={drawerCopy}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}
