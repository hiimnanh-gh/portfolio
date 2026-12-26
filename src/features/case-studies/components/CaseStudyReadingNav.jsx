import { useCallback, useEffect, useState } from "react";

/**
 * Compact contextual chapter reading navigation for long-form Featured Case Studies.
 * - Uses IntersectionObserver to track active chapter without mutating URL hashes
 * - Desktop: subtle sticky horizontal strip below the Hero (does not compete with Navbar)
 * - Mobile: clean horizontal scrollable/wrappable chapter pills
 */
export default function CaseStudyReadingNav({ sections, ariaLabel, reducedMotion }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    if (!sections.length || typeof IntersectionObserver !== "function") return undefined;

    const nodes = sections
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!nodes.length) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: 0 }
    );

    for (const node of nodes) io.observe(node);
    return () => io.disconnect();
  }, [sections]);

  const jumpTo = useCallback(
    (id) => {
      const target = document.getElementById(id);
      if (!target) return;
      setActiveId(id);
      target.scrollIntoView({
        block: "start",
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion]
  );

  if (!sections.length) return null;

  return (
    <nav className="cs-reading-nav" aria-label={ariaLabel}>
      <div className="cs-reading-nav-inner">
        {sections.map((section, idx) => {
          const isActive = section.id === activeId;
          return (
            <button
              key={section.id}
              type="button"
              className="cs-reading-btn tabular-nums-mono"
              aria-current={isActive ? "true" : undefined}
              onClick={() => jumpTo(section.id)}
            >
              <span className="cs-reading-num">{String(idx + 1).padStart(2, "0")}</span>
              <span>{section.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
