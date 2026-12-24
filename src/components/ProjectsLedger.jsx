import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import RevealSection from "./RevealSection";

export default function ProjectsLedger({ works, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterListRef = useRef(null);
  const indicatorRef = useRef(null);
  const buttonRefs = useRef({});
  const hasMeasuredRef = useRef(false);

  const categoryLabels = {};
  for (const filter of works.filters) {
    categoryLabels[filter.id] = filter.label;
  }

  const isVietnamese = works.filters[0]?.label === "Tất cả";
  const flagshipActionLabel = isVietnamese ? "Xem hồ sơ kỹ thuật" : "Inspect technical dossier";
  const flagship = works.flagship;

  // Keep Flagship prominent without duplicating it under "All",
  // while still matching it cleanly when the user selects its specific category ("3d-systems").
  const ledgerItems =
    activeFilter === "all"
      ? works.items
      : [flagship, ...works.items].filter((item) => item.category === activeFilter);

  useEffect(() => {
    const container = filterListRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return undefined;

    function syncIndicator(immediate = false) {
      const activeBtn = buttonRefs.current[activeFilter];
      if (!activeBtn || !indicator) return;

      const x = activeBtn.offsetLeft;
      const y = activeBtn.offsetTop + activeBtn.offsetHeight - 2;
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
  }, [activeFilter, works.filters]);

  return (
    <RevealSection
      id="works"
      ariaLabelledBy="works-title"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      {/* Section Header */}
      <div className="max-w-3xl">
        <h2
          id="works-title"
          className="font-sans text-3xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl"
        >
          {works.heading}
        </h2>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
          {works.subtitle}
        </p>
      </div>

      {/* Flagship Showcase — Stick'Em 3D (Full-Width 2-Column Architectural Card) */}
      <article className="mt-8 overflow-hidden rounded-studio-md border border-hairline bg-sheet lg:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Architectural Spec Sheet */}
          <div className="surface-drafting-grid flex flex-col justify-between gap-6 border-b border-hairline bg-recessed/45 p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="space-y-4">
              <div className="tabular-nums-mono flex items-center justify-between gap-2 border-b border-hairline pb-3 text-xs">
                <span className="font-semibold text-signal">00</span>
                <span className="text-ink-muted">
                  {categoryLabels[flagship.category] ?? flagship.category}
                </span>
              </div>

              {flagship.equation && (
                <div className="rounded-studio-sm border border-hairline bg-sheet p-3.5">
                  <p className="text-xs font-medium text-ink-muted">
                    {works.drawer.equationNote}
                  </p>
                  <p className="tabular-nums-mono mt-2 overflow-x-auto text-sm font-medium text-blueprint">
                    {flagship.equation.formula}
                  </p>
                  <dl className="mt-3 space-y-1 border-t border-hairline pt-2.5 text-xs">
                    {flagship.equation.legend.map(({ symbol, label }) => (
                      <div key={symbol} className="flex items-baseline gap-2">
                        <dt className="tabular-nums-mono shrink-0 font-semibold text-ink-primary">
                          {symbol}
                        </dt>
                        <dd className="text-ink-secondary">{label}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            <ul className="flex flex-wrap gap-1.5">
              {flagship.stack.map((tech) => (
                <li
                  key={tech}
                  className="tabular-nums-mono rounded-studio-sm border border-hairline bg-sheet px-2.5 py-1 text-xs text-ink-primary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Narrative & Case Study CTA */}
          <div className="flex flex-col justify-between gap-6 p-5 sm:p-7 lg:col-span-7 lg:p-8">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[1.75rem]">
                {flagship.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {flagship.summary}
              </p>

              <ol className="mt-5 space-y-2.5">
                {flagship.architecture.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="tabular-nums-mono mt-0.5 shrink-0 text-xs font-medium text-blueprint"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              {flagship.equation?.note && (
                <p className="mt-5 border-l-2 border-blueprint/40 pl-3.5 text-sm leading-relaxed text-ink-muted">
                  {flagship.equation.note}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-hairline pt-5 text-sm">
              <button
                type="button"
                className="btn-primary min-h-[44px]"
                onClick={() =>
                  onSelectProject(flagship, {
                    indexLabel: "00",
                    categoryLabel: categoryLabels[flagship.category] ?? flagship.category,
                  })
                }
              >
                {flagshipActionLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>

              {flagship.liveUrl && (
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary min-h-[44px]"
                >
                  {works.drawer.openDemo}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}

              {flagship.repoUrl && (
                <a
                  href={flagship.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary min-h-[44px]"
                >
                  {works.drawer.viewRepo}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}

              {!flagship.repoUrl && !flagship.liveUrl && flagship.visibilityNote && (
                <p className="inline-flex items-center gap-2 text-xs text-ink-muted">
                  <Lock size={14} aria-hidden="true" className="shrink-0" />
                  <span>{flagship.visibilityNote}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Filter Bar with 0KB Compositor-Only Sliding Active Indicator */}
      <div
        ref={filterListRef}
        role="group"
        aria-label={works.heading}
        className="relative mt-10 flex flex-wrap items-center gap-1 border-b border-hairline"
      >
        {works.filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              ref={(node) => {
                buttonRefs.current[filter.id] = node;
              }}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`inline-flex min-h-[44px] items-center px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? "text-blueprint"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              {filter.label}
            </button>
          );
        })}

        <span
          ref={indicatorRef}
          aria-hidden="true"
          style={{ width: "1px", opacity: 0 }}
          className="pointer-events-none absolute left-0 top-0 h-[2px] origin-left bg-blueprint transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
      </div>

      {/* Engineering Index Ledger */}
      <div className="divide-y divide-hairline border-b border-hairline">
        {ledgerItems.map((item, idx) => {
          const indexLabel = String(idx + 1).padStart(2, "0");
          const categoryLabel = categoryLabels[item.category] ?? item.category;

          return (
            <article
              key={item.id}
              className="group relative isolate px-2 py-5 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-studio-sm before:bg-sheet before:opacity-0 before:transition-opacity before:duration-150 sm:px-4 [@media(hover:hover)_and_(pointer:fine)]:hover:before:opacity-100 motion-reduce:before:transition-none"
            >
              <div className="grid grid-cols-[auto_1fr_auto] items-start gap-4 sm:items-center sm:gap-6">
                <span
                  aria-hidden="true"
                  className="tabular-nums-mono pt-2.5 text-xs font-medium text-ink-muted transition-colors duration-150 sm:pt-0 sm:text-sm [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-blueprint"
                >
                  {indexLabel}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink-primary sm:text-xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(item, { indexLabel, categoryLabel })}
                        className="inline-flex min-h-[44px] items-center text-left after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-studio-sm focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-blueprint"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <span className="tabular-nums-mono text-xs text-ink-muted">
                      {categoryLabel}
                    </span>
                    {item.embeddable && (
                      <span className="tabular-nums-mono rounded-studio-sm border border-blueprint/30 bg-blueprint/5 px-1.5 py-0.5 text-[11px] font-medium text-blueprint">
                        {works.drawer.openDemo}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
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
                  className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center text-ink-muted transition-[transform,color] duration-150 ease-[var(--ease-snappy)] sm:mt-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-[3px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[3px] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-blueprint motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </RevealSection>
  );
}
