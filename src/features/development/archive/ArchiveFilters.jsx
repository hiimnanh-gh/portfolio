import { LayoutGrid, List } from "lucide-react";

/**
 * Category Filter Bar + Grid/List View Mode Switcher for Project Archive.
 * - Counts come directly from canonical projectSelectors (zero hardcoded counts)
 * - Communicates selection via border, background, weight and indicator dot (never color-only)
 */
export default function ArchiveFilters({
  categories,
  activeCategory,
  onCategoryChange,
  viewMode,
  onViewModeChange,
  copy,
}) {
  return (
    <div className="arc-controls">
      <div
        className="arc-filters"
        role="group"
        aria-label={copy.filterGroupAria}
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              className="arc-filter-btn"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category.id)}
            >
              <span className="arc-filter-dot" aria-hidden="true" />
              <span>{category.label}</span>
              <span className="arc-filter-count tabular-nums-mono" aria-hidden="true">
                {String(category.count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="arc-view-toggle"
        role="group"
        aria-label={copy.viewGroupAria}
      >
        <button
          type="button"
          className="arc-view-btn"
          aria-pressed={viewMode === "grid"}
          aria-label={copy.gridViewAria}
          title={copy.gridViewAria}
          onClick={() => onViewModeChange("grid")}
        >
          <LayoutGrid size={16} aria-hidden="true" />
          <span>{copy.gridViewAria}</span>
        </button>
        <button
          type="button"
          className="arc-view-btn"
          aria-pressed={viewMode === "list"}
          aria-label={copy.listViewAria}
          title={copy.listViewAria}
          onClick={() => onViewModeChange("list")}
        >
          <List size={16} aria-hidden="true" />
          <span>{copy.listViewAria}</span>
        </button>
      </div>
    </div>
  );
}
