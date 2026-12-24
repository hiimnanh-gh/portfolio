import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Lock } from "lucide-react";
import RevealSection from "./RevealSection";

const previewQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 640px)";
function subscribePreview(notify) {
  const query = matchMedia(previewQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

const diagrams = {
  "ems-cad": (
    <>
      <path opacity=".35" d="M12 54H175L208 36M12 77H167L230 123H268M12 106H155L174 144M12 132H127L153 106M30 37V144M68 37V144M101 37V144M136 37V106M12 94L111 37M231 37L263 86L212 144" />
      <path strokeWidth="9" opacity=".17" d="M182 34Q159 73 194 94T205 146" />
      <path stroke="var(--accent-signal)" strokeWidth="2.5" d="M30 132H68V77H136V54H175L199 41" />
      {[[30,132],[68,77],[136,54],[199,41]].map(([x,y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="var(--bg-sheet)" strokeWidth="2" />
      ))}
      <path stroke="var(--accent-signal)" strokeWidth="3" d="M236 69h16m-8-8v16" />
      <path stroke="var(--accent-signal)" strokeWidth="1.5" d="M166 161h15l4-6 5 13 5-7h12"/>
      <text x="216" y="165">REDIS</text>
    </>
  ),
  qlkhlt: (
    <>
      <path strokeDasharray="4 3" d="M39 109v19h201v-19" />
      {["POST", "AUTH", "JWT", "API"].map((label, i) => (
        <g key={label} transform={`translate(${16 + i * 67} 61)`}>
          <rect width="46" height="48" rx="4" fill="var(--bg-sheet)" />
          {i < 3 && <path d="M46 24h19m-5-4 5 4-5 4" />}
          <path strokeWidth="1.7" stroke={i === 2 ? "var(--accent-signal)" : "currentColor"}
            d={["M19 9l-6 6 6 6m8-12 6 6-6 6", "M15 9l8-3 8 3v7q0 5-8 9-8-4-8-9ZM19 15l3 3 5-6", "M23 6v18m-8-14 16 10m0-10-16 10", "M14 8h18v6H14zM14 17h18v6H14z"][i]} />
          <text textAnchor="middle" x="23" y="39">{label}</text>
        </g>
      ))}
      <text x="140" y="143" textAnchor="middle">Bearer JWT</text>
    </>
  ),
  "stm32-embedded": (
    <>
      <path d="M24 38v65h234M24 93h25V60h209" strokeDasharray="3 3" opacity=".6" />
      <path strokeWidth="2" d="M24 93h25C66 93 64 38 89 43S113 79 141 64S174 61 198 60H258" />
      <circle cx="89" cy="43" r="3" fill="var(--accent-signal)" stroke="none" />
      <path stroke="var(--accent-signal)" strokeWidth="1.6" d="M24 130h24v-17h13v17h26v-17h39v17h13v-17h26v17h39v-17h13v17h41" />
      <text x="218" y="49">PID</text>
      <text x="24" y="144">CAN</text>
    </>
  ),
  "devtools-suite": (
    <>
      <rect x="26" y="40" width="228" height="98" rx="4" fill="var(--bg-sheet)" />
      <path d="M26 57h228M87 57v81M166 57v81" />
      {[35,42,49].map(x => <circle key={x} cx={x} cy="49" r="1.3" fill="currentColor" />)}
      <path strokeWidth="3" opacity=".55" d="M36 71h38m-38 24h26m-26 12h32m-32 12h20M99 73h35m-25 12h42m-42 12h23m-33 12h38" />
      <path strokeWidth="3" stroke="var(--accent-signal)" d="M36 83h33M178 122h61" />
      <path strokeWidth="2" d="M198 79l-12 12 12 12m20-24 12 12-12 12m-6-30-8 36" />
    </>
  ),
  stickem: (
    <>
      <g strokeDasharray="4 3" opacity=".7">
        <path d="M42 80l93-49 99 52-93 50ZM42 80v24l99 51 93-49V83m-93 50v22M135 31v24" />
      </g>
      <g fill="var(--bg-sheet)" strokeWidth="1.5">
        <path d="M54 78l17-9 81 42v19L54 79v18l81 42 17-9m-17 9v-19l17-9" />
        <path d="M115 85l23-12 23 12v25l-23 12-23-12ZM115 85l23 12 23-12m-23 12v25" />
        <path d="M127 78V45l14-7 13 7v34l-14 7ZM127 45l13 7 14-7m-14 7v34" fill="var(--accent-blueprint)" stroke="var(--bg-sheet)" />
        <path d="M156 94l45-23 16 8v16l-45 23-16-8ZM156 94l16 8 45-23m-45 23v16" />
      </g>
      <ellipse fill="var(--accent-signal)" stroke="none" cx="126" cy="104" rx="6" ry="8" transform="rotate(-28 126 104)" />
    </>
  ),
};

const captions = {
  "ems-cad": ["EMS-CAD", "HANOI / DISPATCH"],
  qlkhlt: ["QLKHLT", "SPRING SECURITY"],
  "stm32-embedded": ["STM32F4", "C11 / CONTROL"],
  "devtools-suite": ["DEVTOOLS", "SPLIT VIEW"],
  stickem: ["STICK'EM", "COMPOUND OBB"],
};

function LedgerPreview({ rows }) {
  const cardRef = useRef(null);
  useEffect(() => {
    const list = rows.current;
    const card = cardRef.current;
    const sheet = card.firstElementChild;
    let frame = 0;
    let active = null;
    let x = 0, y = 0, tx = 0, ty = 0;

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
      <div className="surface-drafting-grid relative h-[180px] w-[280px] rounded-studio-md border border-ink-primary bg-sheet opacity-0 shadow-[0_18px_40px_-14px_rgba(22,22,20,0.22)] transition-[transform,opacity] duration-200 ease-[var(--ease-enter)]"
        style={{ transform: "scale(.94)" }}>
        {Object.entries(diagrams).map(([id, diagram]) => (
          <svg key={id} data-diagram={id} viewBox="0 0 280 180" stroke="currentColor" fill="none"
            className="absolute inset-0 font-mono text-[10px] text-blueprint opacity-0 transition-opacity duration-150 [&_text]:fill-current [&_text]:stroke-none">
            <path d="M14 28.5H266M14 150.5H266" strokeOpacity=".35" />
            <text x="15" y="20" fontWeight="500">{captions[id][0]}</text>
            <text x="265" y="20" textAnchor="end">{captions[id][1]}</text>
            <path d="M15 164h28m-14-5v10" stroke="var(--accent-signal)" />
            {diagram}
          </svg>
        ))}
      </div>
    </div>, document.body
  );
}

export default function ProjectsLedger({ works, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const rows = useRef(null);
  const previewEnabled = useSyncExternalStore(subscribePreview, () => matchMedia(previewQuery).matches, () => false);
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
      {previewEnabled && <LedgerPreview rows={rows} />}
      <div ref={rows} className="divide-y divide-hairline border-b border-hairline">
        {ledgerItems.map((item, idx) => {
          const indexLabel = String(idx + 1).padStart(2, "0");
          const categoryLabel = categoryLabels[item.category] ?? item.category;

          return (
            <article
              key={item.id}
              data-project={item.id}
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
