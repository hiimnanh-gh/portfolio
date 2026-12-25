import { Fragment, lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import RevealSection from "@/shared/motion/RevealSection";
import ScanText from "@/shared/motion/ScanText";
import TeachingRoadmap from "./TeachingRoadmap";
import LessonIllustration from "./LessonIllustration";
import { getTeachingView } from "@/content";
import "./teaching.css";

const SensorLab = lazy(() => import("@/features/robot-simulation/SensorLab"));

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(notify) {
  if (typeof window === "undefined") return () => {};
  const m = window.matchMedia(REDUCED_QUERY);
  m.addEventListener("change", notify);
  return () => m.removeEventListener("change", notify);
}

function getReducedSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_QUERY).matches;
}

function splitRoadmapHeading(heading) {
  const parts = String(heading || "").split("&");
  if (parts.length === 2) {
    return [`${parts[0].trim()} &`, parts[1].trim()].filter(Boolean);
  }
  const words = String(heading || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 2) return [words.join(" ")];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function TeachingLabSection({
  lang,
  roboticsCopy,
  includeSensorLab = true,
  footerCallout = null,
}) {
  const teaching = getTeachingView(lang);
  const [activeStage, setActiveStage] = useState(0);
  const [roadmapInView, setRoadmapInView] = useState(false);
  const [titleRevealed, setTitleRevealed] = useState(() => getReducedSnapshot());

  const roadmapRef = useRef(null);
  const headingRef = useRef(null);
  const stageRefs = useRef([]);
  const manualLockRef = useRef(false);
  const manualLockTimerRef = useRef(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, getReducedSnapshot, () => false);

  useEffect(() => {
    if (titleRevealed) return undefined;
    const node = headingRef.current;
    if (!node) return undefined;

    function checkNear() {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120 && rect.bottom >= -120) {
        setTitleRevealed(true);
        return true;
      }
      return false;
    }

    if (checkNear()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTitleRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );
    observer.observe(node);

    function onScroll() {
      if (checkNear()) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [titleRevealed]);

  useEffect(() => {
    const container = roadmapRef.current;
    if (!container) return undefined;

    let visible = false;
    let raf = 0;

    function evaluateStage() {
      raf = 0;
      if (!visible || document.hidden || manualLockRef.current) return;
      const markers = stageRefs.current.filter(Boolean);
      if (markers.length === 0) return;

      const focalY = window.innerHeight * 0.44;
      let bestIndex = 0;
      let bestDist = Infinity;
      for (let i = 0; i < markers.length; i += 1) {
        const rect = markers[i].getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIndex = i;
        }
      }
      setActiveStage((prev) => (prev === bestIndex ? prev : bestIndex));
    }

    function schedule() {
      if (!raf && visible && !document.hidden) {
        raf = requestAnimationFrame(evaluateStage);
      }
    }

    function syncVisibility() {
      const activeNow = visible && !document.hidden;
      setRoadmapInView(activeNow);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      raf = 0;
      if (activeNow) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule, { passive: true });
        schedule();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncVisibility();
      },
      { threshold: 0, rootMargin: "-40px 0px 40px 0px" }
    );
    observer.observe(container);
    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(manualLockTimerRef.current);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [teaching.roadmapLevels.length]);

  function scrollToStage(index) {
    const target = stageRefs.current[index];
    if (!target) return;
    manualLockRef.current = true;
    clearTimeout(manualLockTimerRef.current);
    manualLockTimerRef.current = setTimeout(() => {
      manualLockRef.current = false;
    }, 760);
    setActiveStage(index);
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
  }

  const headingGroups = splitRoadmapHeading(teaching.heading);

  return (
    <RevealSection
      id="teaching"
      showRule={false}
      ariaLabelledBy="teaching-heading"
      className="scroll-mt-[var(--header-height)] py-12 sm:py-16 lg:py-20"
    >
      {/* Interactive Educational Sensor Simulation Example (lazy-loaded only when enabled) */}
      {includeSensorLab && roboticsCopy && (
        <Suspense fallback={null}>
          <SensorLab copy={roboticsCopy} />
        </Suspense>
      )}

      {/* Teaching & Curriculum Development Scope + Verified Non-Cumulative Stats */}
      <div className="mb-14 border-b border-white/15 pb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#ffb085]">
            {teaching.workAreasHeading}
          </h3>
          <span className="tabular-nums-mono rounded-studio-sm border border-white/20 bg-white/5 px-2.5 py-1 text-xs text-[#e3edf2]">
            {teaching.ageRangeBadge}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {teaching.workAreas.map((area) => (
            <div
              key={area.id}
              className="rounded-studio-md border border-white/15 bg-[#0e2433]/85 p-4 text-[#f4f1ea]"
            >
              <h4 className="text-sm font-semibold text-[#fff4db]">{area.label}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#c9dce6]">{area.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {area.topics.map((topic) => (
                  <li
                    key={topic}
                    className="tabular-nums-mono rounded-studio-sm border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-[#dcebf2]"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Independent Verified Statistics — never summed, zero "+" suffix */}
        <div className="mt-6 rounded-studio-md border border-white/15 bg-[#0c1e2b]/90 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#9cb8c9]">
              {teaching.statsHeading}
            </p>
            <p className="text-xs text-[#9cb8c9]">{teaching.statsFootnote}</p>
          </div>
          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {teaching.statistics.items.map((stat) => (
              <div
                key={stat.id}
                className="rounded-studio-sm border border-white/10 bg-white/[0.03] px-4 py-3"
              >
                <dd className="tabular-nums-mono text-2xl font-bold text-[#ff8b4f]">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs text-[#dcebf2]">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Teaching Roadmap */}
      <div
        ref={roadmapRef}
        className="teaching-roadmap-grid grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left Sticky Column — ScanText Heading & Interactive Engineering Learning Map */}
        <div className="teaching-roadmap-aside min-w-0 lg:col-span-5 lg:self-start">
          <div
            ref={headingRef}
            className="roadmap-heading-wrap"
            data-revealed={titleRevealed ? "true" : "false"}
          >
            <h2
              id="teaching-heading"
              aria-label={teaching.heading}
              className="roadmap-scan-title font-sans font-semibold text-balance"
            >
              {headingGroups.map((group) => (
                <ScanText key={group} text={group} />
              ))}
            </h2>
            <p className="roadmap-lead mt-4 max-w-[50ch] text-base leading-relaxed sm:text-lg">
              {teaching.lead}
            </p>
          </div>

          <TeachingRoadmap
            stageLabel={teaching.stageLabel}
            heading={teaching.heading}
            activeStage={activeStage}
            levels={teaching.roadmapLevels}
            inView={roadmapInView}
            onSelectStage={scrollToStage}
          />
        </div>

        {/* Right Column — Synchronized Interactive Lesson Cards */}
        <div className="lesson-stack min-w-0 lg:col-span-7">
          {teaching.roadmapLevels.map((level, index) => {
            const isActive = activeStage === index;
            const stageCode = level.code;

            return (
              <Fragment key={level.id}>
                <span
                  aria-hidden="true"
                  data-marker={index}
                  ref={(node) => {
                    stageRefs.current[index] = node;
                  }}
                  style={{ gridArea: `${index + 1} / 1` }}
                />
                <article
                  data-stage-index={index}
                  data-active={isActive ? "true" : "false"}
                  style={{ "--stage": index, gridArea: `${index + 1} / 1` }}
                  className="lesson-card relative overflow-hidden p-5 sm:p-7"
                >
                  <span aria-hidden="true" className="lesson-card-rail" />

                  <div className="stage-sheet flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="lesson-card-meta tabular-nums-mono flex flex-wrap items-center justify-between gap-2 pb-3 text-xs">
                        <span className="lesson-card-code font-semibold">
                          {`${stageCode} · ${String(index + 1).padStart(2, "0")}`}
                        </span>
                        <span className="lesson-card-status inline-flex items-center gap-1.5 text-[11px] font-medium">
                          <span aria-hidden="true" className="lesson-status-dot" />
                          {isActive ? teaching.activeStageBadge : stageCode}
                        </span>
                      </div>

                      <h3 className="mt-4 font-sans text-xl font-bold tracking-[-0.025em] sm:text-2xl">
                        {level.title}
                      </h3>
                      <p className="mt-2.5 max-w-[56ch] text-base leading-relaxed">
                        {level.description}
                      </p>
                    </div>

                    <LessonIllustration
                      index={index}
                      copy={teaching}
                      active={isActive}
                      inView={roadmapInView}
                      reducedMotion={reducedMotion}
                    />

                    {level.principle && (
                      <div className="lesson-principle-box rounded-studio-sm p-4">
                        <p className="lesson-principle-kicker tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em]">
                          {`${teaching.principleHeading} // ${String(index + 1).padStart(2, "0")}`}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
                          {level.principle}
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

      {footerCallout}
    </RevealSection>
  );
}
