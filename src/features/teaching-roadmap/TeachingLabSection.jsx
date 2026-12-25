import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import RevealSection from "@/shared/motion/RevealSection";
import ScanText from "@/shared/motion/ScanText";
import SensorLab from "@/features/robot-simulation/SensorLab";
import TeachingRoadmap from "./TeachingRoadmap";
import LessonIllustration from "./LessonIllustration";
import "./teaching.css";

const STAGE_CODES = ["L01", "L02", "L03"];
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

function splitRoadmapHeading(heading, vi) {
  if (vi) {
    // Balanced Vietnamese semantic chunks (~8-12 chars each) so flex-wrap
    // renders 2 crisp lines on wide desktops and wraps cleanly on narrower columns.
    if (heading.includes("robotics") && heading.includes("ở ")) {
      const robIdx = heading.indexOf("robotics");
      const oIdx = heading.indexOf("ở ");
      return [
        heading.slice(0, robIdx).trim(),
        heading.slice(robIdx, oIdx).trim(),
        heading.slice(oIdx).trim(),
      ].filter(Boolean);
    }
  } else if (heading.includes("programming") && heading.includes("and ")) {
    const progIdx = heading.indexOf("programming");
    const andIdx = heading.indexOf("and ");
    return [
      heading.slice(0, progIdx).trim(),
      heading.slice(progIdx, andIdx).trim(),
      heading.slice(andIdx).trim(),
    ].filter(Boolean);
  }
  return heading.trim().split(/\s+/).filter(Boolean);
}

export default function TeachingLabSection({ teaching }) {
  const [activeStage, setActiveStage] = useState(0);
  const [roadmapInView, setRoadmapInView] = useState(false);
  const [titleRevealed, setTitleRevealed] = useState(() => getReducedSnapshot());

  const roadmapRef = useRef(null);
  const headingRef = useRef(null);
  const stageRefs = useRef([]);
  const manualLockRef = useRef(false);
  const manualLockTimerRef = useRef(null);

  const reducedMotion = useSyncExternalStore(subscribeReduced, getReducedSnapshot, () => false);

  // Reveal roadmap heading naturally when entering viewport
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

  // Bidirectional scroll synchronization & offscreen animation suspension for roadmap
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
  }, [teaching.roadmapLevels]);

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

  const isVietnamese = /[^\x20-\x7E]/.test(teaching.heading);
  const principleHeading = isVietnamese ? "Nguyên tắc lớp học" : "Classroom practice";
  const headingGroups = splitRoadmapHeading(teaching.heading, isVietnamese);

  return (
    <RevealSection
      id="teaching"
      showRule={false}
      ariaLabelledBy="teaching-heading"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      {/* Interactive Robotics Sensor Lab */}
      <SensorLab vi={isVietnamese} />

      {/* Teaching Roadmap */}
      <div ref={roadmapRef} className="teaching-roadmap-grid grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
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
            vi={isVietnamese}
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
            const stageCode = STAGE_CODES[index] ?? `L${String(index + 1).padStart(2, "0")}`;
            const philosophyPoint = teaching.philosophyPoints[index];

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
                          {isActive
                            ? isVietnamese ? "Đang theo dõi" : "Active stage"
                            : stageCode}
                        </span>
                      </div>

                      <h3 className="mt-4 font-sans text-xl font-bold tracking-[-0.025em] sm:text-2xl">
                        {level.title}
                      </h3>
                      <p className="mt-2.5 max-w-[56ch] text-base leading-relaxed">
                        {level.description}
                      </p>
                    </div>

                    {/* Interactive Educational Demonstration (L01, L02, L03) */}
                    <LessonIllustration
                      index={index}
                      vi={isVietnamese}
                      active={isActive}
                      inView={roadmapInView}
                      reducedMotion={reducedMotion}
                    />

                    {philosophyPoint && (
                      <div className="lesson-principle-box rounded-studio-sm p-4">
                        <p className="lesson-principle-kicker tabular-nums-mono text-[11px] font-semibold uppercase tracking-[0.06em]">
                          {`${principleHeading} // ${String(index + 1).padStart(2, "0")}`}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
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
