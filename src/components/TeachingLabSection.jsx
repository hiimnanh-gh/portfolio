import { Fragment, useEffect, useRef, useState } from "react";
import SensorLab from "./SensorLab";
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

function LessonStrip({ index, active }) {
  return <svg className="lesson-strip" data-active={active} viewBox="0 0 440 96" aria-hidden="true"
    fill="none" stroke="#101e2c" strokeWidth="4" strokeLinejoin="round">
    {index===0 && <>
      {["4×","↑","↱","90°"].map((item,i)=>
        <g key={item} transform={"translate("+(i*66+4)+" 19)"}>
          <path d="M0 0H54V19H66V39H54V58H0V39H12V19H0Z" fill={i%2?"#ff803e":"#132e40"}/>
          <text x="31" y="37" textAnchor="middle" fontSize="20" fontWeight="600" fill={i%2?"black":"white"} stroke="none">{item}</text>
        </g>)}
      <path d="M288 48H323M312 37L323 48L312 59"/>
      <path d="M356 80V16H420V80Z" stroke="#c1bbb2"/>
      <path className="lesson-ink" pathLength="1" d="M356 80V16H420V80Z" stroke="#f5641f" strokeWidth="7"/>
      <circle cx="356" cy="80" r="8" fill="#fff"/>
    </>}
    {index===1 && <>
      <path d="M6 78H434M390 8V78" strokeWidth="7"/>
      <path d="M44 55L66 23H129L142 35H180V61H44Z" fill="#fff5e5"/>
      <path d="M68 22V12H127V22M142 35V21H161V35" fill="#ff732f"/>
      {[68,110,152].map(x=><g key={x}><circle cx={x} cy="61" r="16" fill="#111e2a"/><circle cx={x} cy="61" r="8" fill="#fff"/></g>)}
      {[0,1,2,3,4].map(i=><path key={i} className="lesson-ink" pathLength="1" style={{animationDelay:i*.11+"s"}}
        stroke="#b43c11" d={"M"+(201+i*34)+" 17q"+(18+i*3)+" 24 0 49"}/>)}
      <path d="M398 10l16 16m-16 2 16 16m-16 2 16 16" strokeWidth="6"/>
    </>}
    {index===2 && <>
      <path strokeWidth="7" d="M22 42V8H416V46M22 68V88H416V70M76 8V50H116M158 88V46H206V8M250 8V48H292M332 88V44H365"/>
      <path className="lesson-ink" stroke="#fff9e7" strokeWidth="7" pathLength="1" d="M5 56H48V69H136V27H179V65H227V68H311V25H386V58H430"/>
      <circle cx="8" cy="56" r="6" fill="#fff"/>
      <path d="M418 46L431 58L418 70" stroke="#fff9e7" strokeWidth="6"/>
    </>}
  </svg>;
}

export default function TeachingLabSection({ teaching }) {
  const [activeStage, setActiveStage] = useState(0);
  const stageRefs = useRef([]);

  useEffect(() => {
    const nodes = stageRefs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    // Track the original grid rows. A sticky card can stay visible long after
    // its lesson has passed, so it cannot serve as its own scroll marker.
    let observer;
    function observeStages() {
      observer?.disconnect();
      const inset = Math.max(0, Math.floor(window.innerHeight / 2) - 2);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveStage(Number(entry.target.dataset.marker));
        }
      }, { rootMargin: `-${inset}px 0px` });
      nodes.forEach(node => observer.observe(node));
    }
    observeStages();
    window.addEventListener("resize", observeStages);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeStages);
    };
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
      showRule={false}
      ariaLabelledBy="teaching-heading"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      <SensorLab vi={isVietnamese} />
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
        <div className="lesson-stack min-w-0 lg:col-span-7">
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
              <Fragment key={level.id}>
                <span
                  aria-hidden="true"
                  data-marker={index}
                  ref={node => { stageRefs.current[index] = node; }}
                  style={{ gridArea: `${index + 1} / 1` }}
                />
                <article
                  data-stage-index={index}
                  style={{ "--stage": index, gridArea: `${index + 1} / 1` }}
                  className={`relative overflow-hidden rounded-studio-md border border-hairline border-l-[3px] bg-sheet p-6 transition-colors duration-200 sm:p-8 lg:min-h-[300px] ${activeBorderClass}`}
                >
                  {/* Compositor-only left highlight rail */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top transition-[transform,opacity] duration-200 ease-[var(--ease-enter)] motion-reduce:transition-none ${
                      isCapstone ? "bg-signal" : "bg-blueprint"
                    } ${isActive ? "scale-y-100 opacity-100" : "scale-y-50 opacity-0"}`}
                  />

                  <div className="stage-sheet flex h-full flex-col justify-between gap-6">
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

                    <LessonStrip index={index} active={isActive} />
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
              </Fragment>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
