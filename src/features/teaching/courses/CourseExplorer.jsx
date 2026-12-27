import { useState } from "react";
import { Plus } from "lucide-react";

const FILTER_KEYS = ["all", "direct", "curriculum", "support"];

/**
 * Editorial Subject & Course Explorer distinguishing direct classroom teaching,
 * curriculum authoring, robotics teaching assistance and ongoing research.
 * Zero prices, zero fake enrollments, zero fake certificates, zero employer name.
 */
export default function CourseExplorer({ copy }) {
  const [filter, setFilter] = useState("all");
  const [openIds, setOpenIds] = useState(() => new Set(["minecraft-edu"]));

  const visibleItems = copy.items.filter(
    (item) => filter === "all" || item.filterGroup === filter
  );

  function toggleItem(id) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="ce-block">
      <div className="ce-header">
        <div>
          <h3 className="ce-heading">{copy.heading}</h3>
          <p className="ce-lead">{copy.lead}</p>
        </div>

        <div className="ce-filters" role="group" aria-label={copy.filterAria}>
          {FILTER_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className="cc-mini-chip"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {copy.filters[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="ce-list">
        {visibleItems.map((item, idx) => {
          const isOpen = openIds.has(item.id);
          return (
            <article
              key={item.id}
              className="ce-item"
              data-open={isOpen ? "true" : "false"}
            >
              <h4 className="ce-item-heading">
                <button
                  type="button"
                  className="ce-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`ce-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="ce-idx tabular-nums-mono">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="ce-name">{item.name}</span>
                  <span
                    className="ce-relation tabular-nums-mono"
                    data-relation={item.relation}
                  >
                    {copy.relationBadges[item.relation]}
                  </span>
                  <Plus size={18} className="ce-plus" aria-hidden="true" />
                </button>
              </h4>

              <div
                id={`ce-panel-${item.id}`}
                className="ce-panel"
                hidden={!isOpen}
              >
                <dl className="ce-detail-grid">
                  <div>
                    <dt className="tabular-nums-mono">{copy.overviewLabel}</dt>
                    <dd>{item.overview}</dd>
                  </div>
                  <div>
                    <dt className="tabular-nums-mono">{copy.objectiveLabel}</dt>
                    <dd>{item.objective}</dd>
                  </div>
                  <div>
                    <dt className="tabular-nums-mono">{copy.conceptLabel}</dt>
                    <dd>{item.concept}</dd>
                  </div>
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
