import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight } from "lucide-react";
import { EXPLORE_NAV_ITEMS } from "@/shared/routes/navigation";
import "../styles/explore-menu.css";

const ExplorePreview = lazy(() => import("./ExplorePreview"));

export default function ExploreMenu({
  open,
  activeDisciplineKey,
  navCopy,
  onClose,
  onNavigate,
  firstItemRef,
}) {
  const defaultKey = activeDisciplineKey || "development";
  const [hoveredKey, setHoveredKey] = useState(null);
  const itemRefs = useRef([]);

  const previewKey = open ? hoveredKey || defaultKey : defaultKey;
  const activePreviewItem =
    EXPLORE_NAV_ITEMS.find((item) => item.key === previewKey) ??
    EXPLORE_NAV_ITEMS[0];

  // Keep external ref synchronized for ArrowDown-from-trigger keyboard entry.
  useLayoutEffect(() => {
    if (firstItemRef) {
      firstItemRef.current = itemRefs.current[0] ?? null;
    }
  }, [open, firstItemRef]);

  function handleListKeyDown(event) {
    const items = itemRefs.current.filter(Boolean);
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = items[(idx + 1 + items.length) % items.length];
      next?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev = items[(idx - 1 + items.length) % items.length];
      prev?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose({ restoreFocusTo: "explore" });
    }
  }

  if (!open) return null;

  return (
    <div
      id="explore-panel"
      className="explore-panel-wrap"
      onMouseLeave={() => setHoveredKey(null)}
    >
      <div
        className="explore-panel"
        role="region"
        aria-label={navCopy.exploreMenuAria}
      >
        <div className="explore-panel-head">
          <span className="explore-panel-kicker tabular-nums-mono">
            {navCopy.exploreKicker}
          </span>
          <span className="explore-panel-rule" aria-hidden="true" />
        </div>

        <div className="explore-panel-grid">
          <ul
            className="explore-list"
            onKeyDown={handleListKeyDown}
          >
            {EXPLORE_NAV_ITEMS.map((item, idx) => {
              const copy = navCopy.disciplines[item.key];
              const isCurrent = activeDisciplineKey === item.key;
              const isPreviewed = previewKey === item.key;

              return (
                <li
                  key={item.key}
                  className="explore-list-item"
                  style={{ "--row-delay": `${idx * 34}ms` }}
                >
                  <Link
                    ref={(node) => {
                      itemRefs.current[idx] = node;
                    }}
                    to={item.to}
                    vtWorld={item.key}
                    vtOrigin={`explore-${item.key}`}
                    aria-current={isCurrent ? "page" : undefined}
                    data-discipline-row={item.discipline}
                    data-previewed={isPreviewed ? "true" : "false"}
                    className="explore-row-link"
                    onMouseEnter={() => setHoveredKey(item.key)}
                    onFocus={() => setHoveredKey(item.key)}
                    onClick={() => {
                      setHoveredKey(null);
                      onNavigate();
                    }}
                  >
                    <span
                      className="explore-row-index tabular-nums-mono"
                      aria-hidden="true"
                    >
                      {item.index}
                    </span>

                    <span className="explore-row-copy">
                      <span className="explore-row-title">{copy.label}</span>
                      <span className="explore-row-desc">{copy.summary}</span>
                    </span>

                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="explore-row-arrow"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Suspense fallback={<div className="explore-preview" aria-hidden="true" />}>
            <ExplorePreview
              activeKey={activePreviewItem.key}
              discipline={activePreviewItem.discipline}
              disciplineCopy={navCopy.disciplines[activePreviewItem.key]}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
