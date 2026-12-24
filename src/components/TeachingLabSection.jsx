import { useEffect, useRef, useState } from "react";
import RevealSection from "./RevealSection";

const STAGE_CODES = ["L01", "L02", "L03"];

function ProgressColumnSchematic({ activeStage, levels }) {
  const isCapstoneActive = activeStage === 2;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 228"
      fill="none"
      className="mx-auto h-auto w-full max-w-[360px] lg:max-w-none"
    >
      {/* Left vertical registration datum rule */}
      <line
        x1="18"
        y1="10"
        x2="18"
        y2="218"
        stroke="#D6D0C4"
        strokeWidth="1.5"
        strokeDasharray="2 3"
      />

      {/* Active datum rail fill from L01 down to active stage */}
      <line
        x1="18"
        y1="39"
        x2="18"
        y2={activeStage === 0 ? 39 : activeStage === 1 ? 114 : 189}
        stroke={isCapstoneActive ? "#B54624" : "#1B4965"}
        strokeWidth="2"
      />

      {/* Vertical signal connectors between stacked modular blocks */}
      <line
        x1="174"
        y1="68"
        x2="174"
        y2="85"
        stroke={activeStage >= 1 ? "#1B4965" : "#D6D0C4"}
        strokeWidth="1.5"
        strokeDasharray={activeStage >= 1 ? undefined : "3 3"}
      />
      <path
        d="M169 80 L174 85 L179 80"
        stroke={activeStage >= 1 ? "#1B4965" : "#D6D0C4"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <line
        x1="174"
        y1="143"
        x2="174"
        y2="160"
        stroke={activeStage >= 2 ? "#B54624" : "#D6D0C4"}
        strokeWidth="1.5"
        strokeDasharray={activeStage >= 2 ? undefined : "3 3"}
      />
      <path
        d="M169 155 L174 160 L179 155"
        stroke={activeStage >= 2 ? "#B54624" : "#D6D0C4"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 3 Stacked Modular Grid Blocks (L01, L02, L03) */}
      {[0, 1, 2].map((index) => {
        const y = 10 + index * 75;
        const isActive = activeStage === index;
        const isPassed = index < activeStage;
        const isCapstone = index === 2;
        const accent = isCapstone ? "#B54624" : "#1B4965";
        const strokeColor = isActive
          ? accent
          : isPassed
            ? "#1B4965"
            : "#D6D0C4";
        const blockFill = isActive
          ? isCapstone
            ? "rgba(181, 70, 36, 0.08)"
            : "rgba(27, 73, 101, 0.08)"
          : "#FAF8F4";
        const codeColor = isActive
          ? accent
          : isPassed
            ? "#1B4965"
            : "#636058";
        const label = levels[index]?.title ?? STAGE_CODES[index];
        const shortLabel = label.length > 24 ? `${label.slice(0, 23)}…` : label;

        return (
          <g key={STAGE_CODES[index]}>
            {/* Station node on left vertical datum rule */}
            <circle
              cx="18"
              cy={y + 29}
              r={isActive ? "5.2" : "3.8"}
              fill={isActive ? accent : isPassed ? "#1B4965" : "#FAF8F4"}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            {/* Horizontal leader line from datum to block */}
            <line
              x1="24"
              y1={y + 29}
              x2="38"
              y2={y + 29}
              stroke={strokeColor}
              strokeWidth="1.5"
            />

            {/* Main modular architectural grid block */}
            <rect
              x="38"
              y={y}
              width="272"
              height="58"
              rx="6"
              fill={blockFill}
              stroke={strokeColor}
              strokeWidth={isActive ? "2" : "1.5"}
            />

            {/* Left active indicator strip inside block */}
            <rect
              x="38"
              y={y}
              width="4.5"
              height="58"
              rx="2"
              fill={isActive ? accent : "transparent"}
            />

            {/* Modular sub-grid divider inside block */}
            <line
              x1="96"
              y1={y + 7}
              x2="96"
              y2={y + 51}
              stroke={isActive ? strokeColor : "#D6D0C4"}
              strokeOpacity={isActive ? "0.45" : "0.8"}
              strokeWidth="1"
              strokeDasharray="2 2"
            />

            {/* Stage glyph inside left sub-cell (cx=67, cy=y+29) */}
            {index === 0 && (
              <g stroke={isActive || isPassed ? "#1B4965" : "#636058"} strokeWidth="1.5">
                <rect x="52" y={y + 15} width="13" height="13" rx="2" fill="#FAF8F4" />
                <rect x="69" y={y + 15} width="13" height="13" rx="2" fill="#FAF8F4" />
                <rect x="60.5" y={y + 30} width="13" height="13" rx="2" fill={isActive ? "#1B4965" : "#FAF8F4"} />
              </g>
            )}
            {index === 1 && (
              <g stroke={isActive || isPassed ? "#1B4965" : "#636058"} strokeWidth="1.5">
                <circle cx="67" cy={y + 29} r="13" fill="#FAF8F4" />
                <path d={`M61.5 ${y + 23.5} A7.5 7.5 0 0 1 61.5 ${y + 34.5}`} strokeLinecap="round" />
                <path d={`M66 ${y + 20.5} A10.5 10.5 0 0 1 66 ${y + 37.5}`} strokeLinecap="round" />
                <line x1="73.5" y1={y + 22.5} x2="73.5" y2={y + 35.5} strokeLinecap="round" />
              </g>
            )}
            {index === 2 && (
              <g stroke={isActive ? "#B54624" : "#636058"} strokeWidth="1.5">
                <circle cx="67" cy={y + 29} r="13" fill="#FAF8F4" />
                <circle cx="67" cy={y + 29} r="7" />
                <circle cx="67" cy={y + 29} r="2.3" fill={isActive ? "#B54624" : "#636058"} stroke="none" />
                <line x1="67" y1={y + 12} x2="67" y2={y + 16} />
                <line x1="67" y1={y + 42} x2="67" y2={y + 46} />
              </g>
            )}

            {/* Block metadata & title */}
            <text
              x="108"
              y={y + 23}
              fill={codeColor}
              fontSize="10.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
            >
              {`${STAGE_CODES[index]} // 0${index + 1}`}
            </text>
            <text
              x="108"
              y={y + 41}
              fill={isActive ? "#161614" : "#47453F"}
              fontSize="11"
              fontWeight={isActive ? "600" : "500"}
              fontFamily="Be Vietnam Pro, system-ui, sans-serif"
            >
              {shortLabel}
            </text>

            {/* Right status square */}
            <rect
              x="294"
              y={y + 12}
              width="6"
              height="6"
              rx="1"
              fill={isActive ? accent : "none"}
              stroke={strokeColor}
              strokeWidth="1.2"
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function TeachingLabSection({ teaching }) {
  const [activeStage, setActiveStage] = useState(0);
  const stageRefs = useRef([]);

  useEffect(() => {
    const nodes = stageRefs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    const visibleStages = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number(entry.target.dataset.stageIndex);
          if (Number.isNaN(idx)) continue;
          if (entry.isIntersecting) visibleStages.add(idx);
          else visibleStages.delete(idx);
        }

        if (visibleStages.size === 0) return;

        const viewportMid = window.innerHeight * 0.5;
        let closestStage = -1;
        let minDistance = Infinity;

        for (const idx of visibleStages) {
          const node = stageRefs.current[idx];
          if (!node) continue;
          const rect = node.getBoundingClientRect();
          const distance = Math.abs(rect.top + rect.height * 0.5 - viewportMid);
          if (distance < minDistance) {
            minDistance = distance;
            closestStage = idx;
          }
        }

        if (closestStage !== -1) {
          setActiveStage(closestStage);
        }
      },
      {
        rootMargin: "-32% 0px -32% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    for (const node of nodes) {
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, [teaching.roadmapLevels]);

  function scrollToStage(index) {
    const target = stageRefs.current[index];
    if (!target) return;
    setActiveStage(index);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  }

  const isVietnamese = /[^\x20-\x7E]/.test(teaching.heading);
  const principleHeading = isVietnamese ? "Nguyên tắc lớp học" : "Classroom practice";
  const stageHeadingLabel = isVietnamese ? "CHẶNG" : "STAGE";

  return (
    <RevealSection
      id="teaching"
      ariaLabelledBy="teaching-heading"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Sticky Narrative & Architectural Progress Column */}
        <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <h2
            id="teaching-heading"
            className="font-sans text-3xl font-bold tracking-[-0.025em] text-ink-primary text-balance sm:text-4xl"
          >
            {teaching.heading}
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
            {teaching.lead}
          </p>

          <div className="surface-drafting-grid mt-7 rounded-studio-md border border-hairline bg-sheet p-4 sm:p-5">
            <div className="tabular-nums-mono mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5 text-[11px] font-medium">
              <span className="text-ink-muted">
                {`${stageHeadingLabel} ${STAGE_CODES[activeStage]} / L03`}
              </span>
              <span
                className={
                  activeStage === 2 ? "font-semibold text-signal" : "font-semibold text-blueprint"
                }
              >
                {STAGE_CODES[activeStage]}
              </span>
            </div>

            <ProgressColumnSchematic
              activeStage={activeStage}
              levels={teaching.roadmapLevels}
            />

            {/* Accessible Stage Jump Strip */}
            <div
              role="group"
              aria-label={teaching.heading}
              className="mt-3 grid grid-cols-3 gap-1.5 border-t border-hairline pt-3"
            >
              {STAGE_CODES.map((code, index) => {
                const isActive = activeStage === index;
                const isCapstone = index === 2;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => scrollToStage(index)}
                    className={`tabular-nums-mono inline-flex min-h-[44px] items-center justify-center rounded-studio-sm border px-2 text-xs font-semibold transition-colors duration-150 ${
                      isActive
                        ? isCapstone
                          ? "border-signal bg-signal text-sheet"
                          : "border-blueprint bg-blueprint text-sheet"
                        : "border-hairline bg-paper text-ink-secondary hover:bg-recessed hover:text-ink-primary"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column — Scroll-Choreographed Editorial Stage Blocks */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {teaching.roadmapLevels.map((level, index) => {
            const isActive = activeStage === index;
            const isCapstone = index === teaching.roadmapLevels.length - 1;
            const stageCode = STAGE_CODES[index] ?? `L${String(index + 1).padStart(2, "0")}`;
            const philosophyPoint = teaching.philosophyPoints[index];

            const activeBorderClass = isActive
              ? isCapstone
                ? "border-l-signal"
                : "border-l-blueprint"
              : "border-l-hairline";

            return (
              <article
                key={level.id}
                ref={(node) => {
                  stageRefs.current[index] = node;
                }}
                data-stage-index={index}
                className={`relative overflow-hidden rounded-studio-md border border-hairline border-l-[3px] bg-sheet p-6 transition-colors duration-200 sm:p-8 lg:min-h-[300px] ${activeBorderClass}`}
              >
                {/* Compositor-only left highlight rail */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top transition-[transform,opacity] duration-200 ease-[var(--ease-enter)] motion-reduce:transition-none ${
                    isCapstone ? "bg-signal" : "bg-blueprint"
                  } ${isActive ? "scale-y-100 opacity-100" : "scale-y-50 opacity-0"}`}
                />

                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="tabular-nums-mono flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 text-xs">
                      <span
                        className={`font-semibold ${
                          isCapstone ? "text-signal" : "text-blueprint"
                        }`}
                      >
                        {`${stageCode} · ${String(index + 1).padStart(2, "0")}`}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                          isActive
                            ? isCapstone
                              ? "text-signal"
                              : "text-blueprint"
                            : "text-ink-muted"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-opacity duration-200 ${
                            isCapstone ? "bg-signal" : "bg-blueprint"
                          } ${isActive ? "opacity-100" : "opacity-30"}`}
                        />
                        {isActive
                          ? isVietnamese
                            ? "Đang theo dõi"
                            : "Active stage"
                          : stageCode}
                      </span>
                    </div>

                    <h3 className="mt-5 font-sans text-xl font-bold tracking-[-0.02em] text-ink-primary sm:text-2xl">
                      {level.title}
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
                      {level.description}
                    </p>
                  </div>

                  {philosophyPoint && (
                    <div className="rounded-studio-sm border border-hairline bg-paper/75 p-4">
                      <p className="tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                        {`${principleHeading} // ${String(index + 1).padStart(2, "0")}`}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-primary sm:text-base">
                        {philosophyPoint}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
