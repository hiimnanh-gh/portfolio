import { useMemo, useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight } from "lucide-react";
import {
  formatTemplate,
  getAvailableCategories,
  getLocalizedProjects,
} from "@/content";
import { getProjectPath } from "@/shared/routes/routePaths";
import { useSharedProjectTransition } from "@/shared/motion/useSharedProjectTransition";
import ProjectPrint from "@/features/projects/ProjectPrint";
import ArchiveFilters from "./ArchiveFilters";
import "./archive.css";

function ArchiveGridCard({ project, indexLabel, sharedCopy }) {
  const detailPath = getProjectPath(project.slug);
  const archiveOrigin = `dev-archive-${project.slug}`;
  const plateVtStyle = useSharedProjectTransition(project.slug, {
    role: "source",
    originKey: archiveOrigin,
  });

  return (
    <article
      className="arc-card"
      data-project-id={project.id}
      data-featured={project.featured ? "true" : "false"}
    >
      <div className="arc-card-plate" style={plateVtStyle} aria-hidden="true">
        <div className="arc-card-plate-top tabular-nums-mono">
          <span>
            {indexLabel} / {project.caption.code}
          </span>
          <span>{project.caption.tag}</span>
        </div>
        <div className="arc-card-svg">
          <ProjectPrint id={project.id} variant={project.visualVariant} />
        </div>
      </div>

      <div className="arc-card-body">
        <div className="arc-card-meta tabular-nums-mono">
          <span className="arc-tier-badge" data-featured={project.featured ? "true" : "false"}>
            {project.featured ? sharedCopy.featuredBadge : sharedCopy.archiveBadge}
          </span>
          <span>{project.roleLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <h3 className="arc-card-title">
          <Link
            to={detailPath}
            vtOrigin={archiveOrigin}
            vtProject={project.slug}
            className="arc-card-link"
          >
            <span>{project.title}</span>
            <ArrowUpRight size={17} aria-hidden="true" className="arc-card-arrow" />
          </Link>
        </h3>

        <p className="arc-card-summary">{project.summary}</p>

        <ul className="arc-card-stack tabular-nums-mono" aria-label={sharedCopy.drawer.stack}>
          {project.technologies.slice(0, 4).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Chapter 02 — Engineering Project Archive (`#archive`).
 * - Default unfiltered state displays the 5 archive projects (no duplicate cards with Chapter 01)
 *   with a symmetric one-click toggle to reveal all 9 public projects when desired.
 * - Selecting any specific category queries the complete 9-project public catalog cleanly,
 *   preserving `?category=` URL synchronization and Back/Forward scroll restoration.
 */
export default function ProjectArchive({
  lang,
  copy,
  sharedCopy,
  activeCategory,
  onCategoryChange,
}) {
  const [viewMode, setViewMode] = useState("grid"); // grid | list
  const [includeFeaturedInAll, setIncludeFeaturedInAll] = useState(false);

  const categories = useMemo(() => getAvailableCategories(lang), [lang]);
  const safeCategory = categories.some((c) => c.id === activeCategory)
    ? activeCategory
    : "all";

  const allProjects = useMemo(() => getLocalizedProjects(lang, "all"), [lang]);
  const categoryProjects = useMemo(
    () => getLocalizedProjects(lang, safeCategory),
    [lang, safeCategory]
  );

  const isDefaultAll = safeCategory === "all";
  const displayedProjects = useMemo(() => {
    if (isDefaultAll && !includeFeaturedInAll) {
      return categoryProjects.filter((project) => !project.featured);
    }
    return categoryProjects;
  }, [categoryProjects, isDefaultAll, includeFeaturedInAll]);

  const orderIndexMap = useMemo(
    () =>
      new Map(
        allProjects.map((project, idx) => [
          project.id,
          String(idx + 1).padStart(2, "0"),
        ])
      ),
    [allProjects]
  );

  const activeCategoryObj =
    categories.find((c) => c.id === safeCategory) ?? categories[0];

  const statusSummary = isDefaultAll
    ? includeFeaturedInAll
      ? formatTemplate(copy.showingAllTemplate, {
          shown: displayedProjects.length,
        })
      : formatTemplate(copy.showingArchiveOnlyTemplate, {
          shown: displayedProjects.length,
          total: allProjects.length,
        })
    : formatTemplate(copy.showingCategoryTemplate, {
        shown: displayedProjects.length,
        category: activeCategoryObj?.label ?? safeCategory,
      });

  return (
    <section
      id="archive"
      tabIndex={-1}
      aria-labelledby="dev-archive-heading"
      className="arc-section scroll-mt-[var(--header-height)] focus:outline-none"
    >
      <header className="arc-header">
        <div className="arc-header-lead">
          <p className="arc-kicker tabular-nums-mono">
            <span className="arc-kicker-code">02</span>
            <span className="arc-kicker-rule" aria-hidden="true" />
            <span>{copy.kicker}</span>
          </p>
          <h2 id="dev-archive-heading" className="arc-heading">
            {copy.heading}
          </h2>
          <p className="arc-subtitle">{copy.subtitle}</p>
        </div>

        <div className="arc-meta-strip">
          <p className="arc-status-text tabular-nums-mono" role="status" aria-live="polite">
            {statusSummary}
          </p>

          {isDefaultAll && (
            <button
              type="button"
              className="arc-scope-toggle tabular-nums-mono"
              aria-pressed={includeFeaturedInAll}
              onClick={() => setIncludeFeaturedInAll((prev) => !prev)}
            >
              {includeFeaturedInAll ? copy.showArchiveOnlyBtn : copy.showAllProjectsBtn}
            </button>
          )}
        </div>
      </header>

      <ArchiveFilters
        categories={categories}
        activeCategory={safeCategory}
        onCategoryChange={onCategoryChange}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        copy={{
          filterGroupAria: copy.filterGroupAria,
          viewGroupAria: sharedCopy.viewGroupAria,
          gridViewAria: sharedCopy.gridViewAria,
          listViewAria: sharedCopy.listViewAria,
        }}
      />

      {displayedProjects.length === 0 ? (
        <div className="arc-empty">
          <p className="arc-empty-title">{sharedCopy.emptyStateTitle}</p>
          <p className="arc-empty-hint">{sharedCopy.emptyStateHint}</p>
          <button
            type="button"
            className="arc-reset-btn"
            onClick={() => onCategoryChange("all")}
          >
            {sharedCopy.resetFilterLabel}
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="arc-grid">
          {displayedProjects.map((project) => (
            <ArchiveGridCard
              key={project.id}
              project={project}
              indexLabel={orderIndexMap.get(project.id) ?? "00"}
              sharedCopy={sharedCopy}
            />
          ))}
        </div>
      ) : (
        <div className="arc-list" role="list">
          {displayedProjects.map((project) => {
            const indexLabel = orderIndexMap.get(project.id) ?? "00";
            const detailPath = getProjectPath(project.slug);
            const categoryText = project.categoryLabels.join(" · ");
            return (
              <article
                key={project.id}
                role="listitem"
                className="arc-row"
                data-project-id={project.id}
              >
                <Link to={detailPath} className="arc-row-link">
                  <span className="arc-row-index tabular-nums-mono" aria-hidden="true">
                    {indexLabel}
                  </span>

                  <div className="arc-row-main">
                    <div className="arc-row-title-line">
                      <h3 className="arc-row-title">{project.title}</h3>
                      <span className="arc-tier-badge tabular-nums-mono" data-featured={project.featured ? "true" : "false"}>
                        {project.featured ? sharedCopy.featuredBadge : sharedCopy.archiveBadge}
                      </span>
                    </div>
                    <p className="arc-row-sub tabular-nums-mono">
                      <span>{project.roleLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{categoryText}</span>
                    </p>
                  </div>

                  <p className="arc-row-stack tabular-nums-mono">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </p>

                  <span className="arc-row-year tabular-nums-mono">{project.year}</span>

                  <span className="arc-row-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
