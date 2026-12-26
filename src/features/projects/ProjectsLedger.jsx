import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight } from "lucide-react";
import ActionLabel from "@/shared/ui/ActionLabel";
import ProjectPrint from "./ProjectPrint";
import RevealSection from "@/shared/motion/RevealSection";
import {
  GridViewIcon,
  ListViewIcon,
  ProjectHeading,
} from "./ProjectInteractions";
import { getProjectPath } from "@/shared/routes/routePaths";
import {
  getAvailableCategories,
  getLocalizedProjects,
} from "@/content";
import "./projects.css";

const previewQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 640px)";
const tiltQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 960px)";

function subscribePreview(notify) {
  const query = matchMedia(previewQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function PreviewDiagram({ variant }) {
  if (variant === "ems-cad") {
    return (
      <>
        <path opacity=".35" d="M12 54H175L208 36M12 77H167L230 123H268M12 106H155L174 144M12 132H127L153 106M30 37V144M68 37V144M101 37V144M136 37V106" />
        <path stroke="var(--accent-signal)" strokeWidth="2.5" d="M30 132H68V77H136V54H175L199 41" />
        {[[30, 132], [68, 77], [136, 54], [199, 41]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="var(--bg-sheet)" strokeWidth="2" />
        ))}
        <path stroke="var(--accent-signal)" strokeWidth="3" d="M236 69h16m-8-8v16" />
        <text x="210" y="165">STOMP</text>
      </>
    );
  }
  if (variant === "cinema-management") {
    return (
      <>
        <path d="M52 50 Q140 32 228 50" strokeWidth="2.2" stroke="var(--accent-signal)" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3, 4, 5].map((c) => {
            const hot = r === 1 && (c === 2 || c === 3);
            return (
              <rect
                key={`${r}-${c}`}
                x={62 + c * 28}
                y={68 + r * 24}
                width="18"
                height="14"
                rx="2.5"
                fill={hot ? "var(--accent-signal)" : "var(--bg-sheet)"}
                strokeWidth="1.4"
              />
            );
          })
        )}
      </>
    );
  }
  if (variant === "smart-home") {
    return (
      <>
        <rect x="40" y="42" width="200" height="96" rx="3" fill="var(--bg-sheet)" />
        <path d="M40 94H142V42M142 94H198V138" />
        <circle cx="142" cy="94" r="10" fill="var(--accent-signal)" stroke="none" opacity=".25" />
        <circle cx="142" cy="94" r="4.5" fill="var(--accent-signal)" stroke="none" />
        <path strokeDasharray="3 3" d="M142 94L84 68M142 94L204 66M142 94L92 120" />
        <text x="206" y="165">ESP32</text>
      </>
    );
  }
  if (variant === "devtools-suite") {
    return (
      <>
        <rect x="26" y="40" width="228" height="98" rx="4" fill="var(--bg-sheet)" />
        <path d="M26 57h228M87 57v81M166 57v81" />
        {[35, 42, 49].map((x) => <circle key={x} cx={x} cy="49" r="1.3" fill="currentColor" />)}
        <path strokeWidth="3" opacity=".55" d="M36 71h38m-38 24h26m-26 12h32M99 73h35m-25 12h42m-42 12h23" />
        <path strokeWidth="3" stroke="var(--accent-signal)" d="M36 83h33M178 122h61" />
        <path strokeWidth="2" d="M198 79l-12 12 12 12m20-24 12 12-12 12m-6-30-8 36" />
      </>
    );
  }
  return (
    <>
      <path strokeDasharray="4 3" d="M36 90H244" />
      {[42, 114, 186].map((x, idx) => (
        <rect
          key={x}
          x={x}
          y="64"
          width="52"
          height="52"
          rx="4"
          fill="var(--bg-sheet)"
          stroke={idx === 1 ? "var(--accent-signal)" : "currentColor"}
          strokeWidth="1.6"
        />
      ))}
    </>
  );
}

function LedgerPreview({ rows, projects }) {
  const cardRef = useRef(null);
  useEffect(() => {
    const list = rows.current;
    const card = cardRef.current;
    if (!list || !card) return undefined;
    const sheet = card.firstElementChild;
    let frame = 0;
    let active = null;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;

    function follow() {
      frame = 0;
      const vx = (tx - x) * 0.14;
      x += vx;
      y += (ty - y) * 0.14;
      const settled = Math.hypot(tx - x, ty - y) < 0.25;
      const tilt = settled ? 0 : Math.max(-6, Math.min(6, vx * 0.35));
      card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
      if (!settled) frame = requestAnimationFrame(follow);
    }

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      active = null;
      sheet.style.opacity = "0";
      sheet.style.transform = "scale(.94)";
    }

    function move(event) {
      const id = event.target.closest("[data-project]")?.dataset.project;
      if (!id || event.pointerType === "touch" || event.buttons) return hide();
      const { clientX, clientY } = event;
      const width = document.documentElement.clientWidth;
      tx = clientX + 330 <= width ? clientX + 32 : clientX - 312;
      ty = Math.max(20, Math.min(innerHeight - 200, clientY - 90));
      if (!active) {
        x = tx;
        y = ty;
        sheet.style.opacity = "1";
        sheet.style.transform = "scale(1)";
      }
      if (active !== id) {
        active = id;
        for (const svg of sheet.children) svg.style.opacity = svg.dataset.diagram === id ? "1" : "0";
      }
      if (!frame) frame = requestAnimationFrame(follow);
    }

    list.addEventListener("pointermove", move);
    list.addEventListener("pointerleave", hide);
    list.addEventListener("pointerdown", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("resize", hide);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", hide);
      list.removeEventListener("pointerdown", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("resize", hide);
      window.removeEventListener("scroll", hide);
    };
  }, [rows]);

  return createPortal(
    <div ref={cardRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30">
      <div
        className="surface-drafting-grid relative h-[180px] w-[280px] rounded-studio-md border border-ink-primary bg-sheet opacity-0 shadow-[0_18px_40px_-14px_rgba(22,22,20,0.22)] transition-[transform,opacity] duration-200 ease-[var(--ease-enter)]"
        style={{ transform: "scale(.94)" }}
      >
        {projects.map((project) => (
          <svg
            key={project.id}
            data-diagram={project.id}
            viewBox="0 0 280 180"
            stroke="currentColor"
            fill="none"
            className="absolute inset-0 font-mono text-[10px] text-blueprint opacity-0 transition-opacity duration-150 [&_text]:fill-current [&_text]:stroke-none"
          >
            <path d="M14 28.5H266M14 150.5H266" strokeOpacity=".35" />
            <text x="15" y="20" fontWeight="500">{project.caption.code}</text>
            <text x="265" y="20" textAnchor="end">{project.caption.tag}</text>
            <path d="M15 164h28m-14-5v10" stroke="var(--accent-signal)" />
            <PreviewDiagram variant={project.visualVariant} />
          </svg>
        ))}
      </div>
    </div>,
    document.body
  );
}

function FeaturedSpotlight({ project, copy }) {
  const detailPath = getProjectPath(project.slug);
  return (
    <article
      data-project={project.id}
      data-entered="true"
      data-in-view="true"
      className="featured-spotlight"
    >
      <div className="featured-spotlight-media">
        <div className="chapter-tag">
          <span className="chapter-tag-live">
            <span className="chapter-tag-dot" aria-hidden="true" />
            01 / {project.caption.code}
          </span>
          <span>{project.year} · {project.roleLabel}</span>
        </div>
        <div className="featured-spotlight-plate" aria-hidden="true">
          <ProjectPrint id={project.id} variant={project.visualVariant} />
        </div>
      </div>

      <div className="featured-spotlight-body">
        <div className="featured-spotlight-meta tabular-nums-mono">
          <span className="featured-pill">{copy.featuredEyebrow}</span>
          <span>{project.typeLabel}</span>
        </div>

        <h3 className="featured-spotlight-title">{project.title}</h3>
        <p className="featured-spotlight-summary">{project.summary}</p>

        {project.contribution && (
          <p className="featured-spotlight-contrib">
            <strong>{copy.drawer.contribution}:</strong> {project.contribution}
          </p>
        )}

        <ul className="featured-spotlight-stack" aria-label={copy.drawer.personalStack}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2.5 py-1 text-[11px] text-ink-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="featured-spotlight-actions">
          <Link to={detailPath} className="tech-magnetic dossier-cta">
            <span className="dossier-cta-brackets" aria-hidden="true" />
            <ActionLabel>{copy.inspectDossierLabel}</ActionLabel>
            <ArrowUpRight size={18} className="dossier-arrow" aria-hidden="true" />
          </Link>

          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary min-h-[44px]"
            >
              {copy.drawer.viewRepo}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsLedger({
  lang,
  copy,
  headingAs = "h2",
  activeCategory,
  onCategoryChange,
}) {
  const [grid, setGrid] = useState(true);
  const [internalFilter, setInternalFilter] = useState("all");
  const isControlled = typeof activeCategory === "string" && typeof onCategoryChange === "function";
  const activeFilter = isControlled ? activeCategory : internalFilter;
  const setActiveFilter = isControlled ? onCategoryChange : setInternalFilter;

  const rows = useRef(null);
  const previewEnabled = useSyncExternalStore(
    subscribePreview,
    () => matchMedia(previewQuery).matches,
    () => false
  );
  const filterListRef = useRef(null);
  const indicatorRef = useRef(null);
  const buttonRefs = useRef({});
  const hasMeasuredRef = useRef(false);

  const categories = getAvailableCategories(lang);
  const safeFilter = categories.some((category) => category.id === activeFilter)
    ? activeFilter
    : "all";

  const allLocalizedProjects = getLocalizedProjects(lang, "all");
  const filteredProjects = getLocalizedProjects(lang, safeFilter);

  // Render the #1 featured project (EMS-CAD) once as the Featured Spotlight
  // whenever it belongs to the active filter, and render all remaining distinct
  // projects in the Grid/List index so no project card is ever duplicated.
  const spotlightProject = filteredProjects.find(
    (project) => project.featured && project.featuredOrder === 1
  ) ?? null;
  const ledgerItems = spotlightProject
    ? filteredProjects.filter((project) => project.id !== spotlightProject.id)
    : filteredProjects;

  const projectOrderIndex = new Map(
    allLocalizedProjects.map((project, idx) => [project.id, String(idx + 1).padStart(2, "0")])
  );

  // Smooth travelling filter indicator (GPU translate3d + scaleX)
  useEffect(() => {
    const container = filterListRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return undefined;

    function syncIndicator(immediate = false) {
      const activeBtn = buttonRefs.current[safeFilter];
      if (!activeBtn || !indicator) return;

      const x = activeBtn.offsetLeft;
      const y = activeBtn.offsetTop + activeBtn.offsetHeight - 2.5;
      const w = activeBtn.offsetWidth;

      if (immediate || !hasMeasuredRef.current) {
        const prevTransition = indicator.style.transition;
        indicator.style.transition = "none";
        indicator.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${w})`;
        indicator.style.opacity = "1";
        void indicator.offsetWidth;
        indicator.style.transition = prevTransition;
        hasMeasuredRef.current = true;
      } else {
        indicator.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${w})`;
        indicator.style.opacity = "1";
      }
    }

    syncIndicator(!hasMeasuredRef.current);

    let resizeObserver = null;
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(() => syncIndicator(true));
      resizeObserver.observe(container);
    }

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) syncIndicator(true);
      });
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
    };
  }, [safeFilter, lang]);

  // Shared IntersectionObserver + document.hidden suspension for gallery cards
  useEffect(() => {
    const container = rows.current;
    if (!container) return undefined;

    const cards = Array.from(container.querySelectorAll("article[data-project]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visibleSet = new Set();

    if (reduced) {
      for (const card of cards) {
        card.dataset.entered = "true";
        card.dataset.inView = "false";
      }
      return undefined;
    }

    function syncVisibilityState() {
      const hidden = document.hidden;
      for (const card of cards) {
        const inView = !hidden && visibleSet.has(card);
        card.dataset.inView = inView ? "true" : "false";
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const card = entry.target;
          if (entry.isIntersecting) {
            card.dataset.entered = "true";
            visibleSet.add(card);
          } else {
            visibleSet.delete(card);
          }
        }
        syncVisibilityState();
      },
      { threshold: 0, rootMargin: "90px 0px 60px 0px" }
    );

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 90 && rect.bottom >= -60) {
        card.dataset.entered = "true";
        visibleSet.add(card);
      } else if (!card.dataset.entered) {
        card.dataset.entered = "false";
      }
      observer.observe(card);
    }

    syncVisibilityState();
    document.addEventListener("visibilitychange", syncVisibilityState);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibilityState);
    };
  }, [grid, safeFilter]);

  // Delegated GPU-only perspective tilt + cursor spotlight + SVG parallax
  useEffect(() => {
    if (!grid) return undefined;
    const container = rows.current;
    if (!container) return undefined;

    const media = window.matchMedia(tiltQuery);
    let activeCard = null;
    let raf = 0;
    let pointerEvent = null;

    function resetCard(card) {
      if (!card) return;
      delete card.dataset.tilting;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--px", "0");
      card.style.setProperty("--py", "0");
    }

    function paint() {
      raf = 0;
      if (!pointerEvent || !media.matches) return;
      const card = pointerEvent.target.closest("article[data-project]");
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
      }
      if (!card || pointerEvent.pointerType === "touch") return;

      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const rx = (pointerEvent.clientX - rect.left) / rect.width;
      const ry = (pointerEvent.clientY - rect.top) / rect.height;
      const nx = Math.max(-1, Math.min(1, (rx - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (ry - 0.5) * 2));

      card.dataset.tilting = "true";
      card.style.setProperty("--tilt-x", `${(-ny * 2.4).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(nx * 2.4).toFixed(2)}deg`);
      card.style.setProperty("--spot-x", `${(rx * 100).toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${(ry * 100).toFixed(1)}%`);
      card.style.setProperty("--px", nx.toFixed(3));
      card.style.setProperty("--py", ny.toFixed(3));
    }

    function onMove(event) {
      if (!media.matches || event.pointerType === "touch") return;
      pointerEvent = event;
      if (!raf) raf = requestAnimationFrame(paint);
    }

    function onLeave() {
      cancelAnimationFrame(raf);
      raf = 0;
      pointerEvent = null;
      resetCard(activeCard);
      activeCard = null;
    }

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    media.addEventListener("change", onLeave);

    return () => {
      onLeave();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      media.removeEventListener("change", onLeave);
    };
  }, [grid, safeFilter]);

  return (
    <RevealSection
      id="works"
      tabIndex={-1}
      showRule={false}
      ariaLabelledBy="works-title"
      className="scroll-mt-[var(--header-height)] py-12 sm:py-16 lg:py-20 focus:outline-none"
    >
      <ProjectHeading
        id="works-title"
        as={headingAs}
        kicker={copy.kicker}
        heading={copy.heading}
        subtitle={copy.subtitle}
      />

      {/* Project Index Header & Grid/List View Toggle */}
      <div className="project-view mt-10">
        <h3>{copy.projectIndexHeading}</h3>
        <div
          role="group"
          aria-label={copy.viewGroupAria}
          className="view-toggle-group"
          data-view={grid ? "grid" : "list"}
        >
          <span className="view-toggle-pill" aria-hidden="true" />
          <button
            type="button"
            className="view-toggle-btn"
            aria-pressed={grid}
            aria-label={copy.gridViewAria}
            onClick={() => setGrid(true)}
          >
            <GridViewIcon />
          </button>
          <button
            type="button"
            className="view-toggle-btn"
            aria-pressed={!grid}
            aria-label={copy.listViewAria}
            onClick={() => setGrid(false)}
          >
            <ListViewIcon />
          </button>
        </div>
      </div>

      {/* Category Filter Bar derived directly from canonical project catalog */}
      <div
        ref={filterListRef}
        role="group"
        aria-label={copy.heading}
        className="filter-bar"
      >
        {categories.map((category) => {
          const isActive = safeFilter === category.id;
          const count = String(category.count).padStart(2, "0");
          return (
            <button
              key={category.id}
              ref={(node) => {
                buttonRefs.current[category.id] = node;
              }}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(category.id)}
              className="filter-tab-btn"
            >
              <ActionLabel>{category.label}</ActionLabel>
              <span className="filter-count" aria-hidden="true">{count}</span>
            </button>
          );
        })}

        <span
          ref={indicatorRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="filter-indicator"
        />
      </div>

      {/* Data-driven Featured Project Spotlight (EMS-CAD) */}
      {spotlightProject && (
        <FeaturedSpotlight
          project={spotlightProject}
          copy={copy}
        />
      )}

      {/* Empty-State Fallback */}
      {filteredProjects.length === 0 ? (
        <div className="projects-empty">
          <p className="projects-empty-title">{copy.emptyStateTitle}</p>
          <p className="projects-empty-hint">{copy.emptyStateHint}</p>
          <button
            type="button"
            className="btn-secondary mt-4 min-h-[44px]"
            onClick={() => setActiveFilter("all")}
          >
            {copy.resetFilterLabel}
          </button>
        </div>
      ) : (
        <>
          {!grid && previewEnabled && (
            <LedgerPreview rows={rows} projects={allLocalizedProjects} />
          )}
          <div
            ref={rows}
            className={grid ? "project-grid" : "divide-y divide-hairline border-b border-hairline"}
          >
            {ledgerItems.map((item, idx) => {
              const indexLabel = projectOrderIndex.get(item.id) ?? String(idx + 1).padStart(2, "0");
              const categoryLabel = item.categoryLabels.join(" · ");

              return (
                <article
                  key={item.id}
                  data-project={item.id}
                  style={{ "--card-delay": `${idx * 65}ms` }}
                  className={
                    grid
                      ? "group relative isolate"
                      : "project-list-row group relative isolate px-2 py-5 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-studio-sm before:bg-sheet before:opacity-0 before:transition-opacity before:duration-150 sm:px-4 [@media(hover:hover)_and_(pointer:fine)]:hover:before:opacity-100 motion-reduce:before:transition-none"
                  }
                >
                  {grid && (
                    <div className="project-graphic" aria-hidden="true">
                      <span>{item.caption.tag}</span>
                      <div className="project-graphic-corners">
                        <i /><i /><i /><i />
                      </div>
                      <ProjectPrint id={item.id} variant={item.visualVariant} />
                    </div>
                  )}

                  <div className="grid grid-cols-[auto_1fr_auto] items-start gap-4 sm:items-center sm:gap-6">
                    <span
                      aria-hidden="true"
                      className="tabular-nums-mono pt-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 sm:pt-0 sm:text-sm [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-blueprint"
                    >
                      {indexLabel}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink-primary sm:text-xl">
                          <Link
                            to={getProjectPath(item.slug)}
                            className="inline-flex min-h-[44px] items-center text-left after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-studio-sm focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-blueprint"
                          >
                            {item.title}
                          </Link>
                        </h3>
                        <span className="tabular-nums-mono text-xs text-ink-muted">
                          {categoryLabel}
                        </span>
                        <span className="project-tier-badge tabular-nums-mono rounded-studio-sm border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.04em]">
                          {item.featured ? copy.featuredBadge : copy.archiveBadge}
                        </span>
                        {item.embeddable && item.links.demo && (
                          <span className="project-demo-badge tabular-nums-mono rounded-studio-sm border px-1.5 py-0.5 text-[11px] font-medium">
                            {copy.openDemoBadge}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary sm:text-base">
                        {item.summary}
                      </p>

                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/65 px-2 py-0.5 text-[11px] text-ink-secondary"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <span
                      aria-hidden="true"
                      className="project-arrow-badge mt-1 shrink-0 text-ink-muted sm:mt-0"
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </RevealSection>
  );
}
