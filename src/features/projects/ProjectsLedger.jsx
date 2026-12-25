import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import ActionLabel from "@/shared/ui/ActionLabel";
import ProjectPrint from "./ProjectPrint";
import RevealSection from "@/shared/motion/RevealSection";
import {
  GridViewIcon,
  ListViewIcon,
  MagneticButton,
  ProjectHeading,
  StageMechIcon,
} from "./ProjectInteractions";
import "./projects.css";

const previewQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 640px)";
const tiltQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 960px)";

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
      {[[30, 132], [68, 77], [136, 54], [199, 41]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="var(--bg-sheet)" strokeWidth="2" />
      ))}
      <path stroke="var(--accent-signal)" strokeWidth="3" d="M236 69h16m-8-8v16" />
      <path stroke="var(--accent-signal)" strokeWidth="1.5" d="M166 161h15l4-6 5 13 5-7h12" />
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
          <path
            strokeWidth="1.7"
            stroke={i === 2 ? "var(--accent-signal)" : "currentColor"}
            d={[
              "M19 9l-6 6 6 6m8-12 6 6-6 6",
              "M15 9l8-3 8 3v7q0 5-8 9-8-4-8-9ZM19 15l3 3 5-6",
              "M23 6v18m-8-14 16 10m0-10-16 10",
              "M14 8h18v6H14zM14 17h18v6H14z",
            ][i]}
          />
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
      {[35, 42, 49].map((x) => <circle key={x} cx={x} cy="49" r="1.3" fill="currentColor" />)}
      <path strokeWidth="3" opacity=".55" d="M36 71h38m-38 24h26m-26 12h32m-32 12h20M99 73h35m-25 12h42m-42 12h23m-33 12h38" />
      <path strokeWidth="3" stroke="var(--accent-signal)" d="M36 83h33M178 122h61" />
      <path strokeWidth="2" d="M198 79l-12 12 12 12m20-24 12 12-12 12m-6-30-8 36" />
    </>
  ),
  stickem: (
    <>
      <g className="print-stickem-obb" strokeDasharray="4 3" opacity=".75">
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
    if (!list || !card) return undefined;
    const sheet = card.firstElementChild;
    let frame = 0;
    let active = null;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;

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
      <div
        className="surface-drafting-grid relative h-[180px] w-[280px] rounded-studio-md border border-ink-primary bg-sheet opacity-0 shadow-[0_18px_40px_-14px_rgba(22,22,20,0.22)] transition-[transform,opacity] duration-200 ease-[var(--ease-enter)]"
        style={{ transform: "scale(.94)" }}
      >
        {Object.entries(diagrams).map(([id, diagram]) => (
          <svg
            key={id}
            data-diagram={id}
            viewBox="0 0 280 180"
            stroke="currentColor"
            fill="none"
            className="absolute inset-0 font-mono text-[10px] text-blueprint opacity-0 transition-opacity duration-150 [&_text]:fill-current [&_text]:stroke-none"
          >
            <path d="M14 28.5H266M14 150.5H266" strokeOpacity=".35" />
            <text x="15" y="20" fontWeight="500">{captions[id][0]}</text>
            <text x="265" y="20" textAnchor="end">{captions[id][1]}</text>
            <path d="M15 164h28m-14-5v10" stroke="var(--accent-signal)" />
            {diagram}
          </svg>
        ))}
      </div>
    </div>,
    document.body
  );
}

const DraftingWorkbench = lazy(() => import("./DraftingWorkbench"));

function JointSequence({ project, workbench, vi, label, onInspect }) {
  const sequence = useRef(null);
  const manualLockRef = useRef(false);
  const manualLockTimerRef = useRef(null);
  const [phase, setPhase] = useState(0);
  const [phaseSeq, setPhaseSeq] = useState(0);

  const titles = vi ? ["Lắp ráp", "Hộp bao", "Va chạm"] : ["Assembly", "Bounds", "Collision"];

  function selectStep(index) {
    manualLockRef.current = true;
    clearTimeout(manualLockTimerRef.current);
    manualLockTimerRef.current = setTimeout(() => {
      manualLockRef.current = false;
    }, 720);
    setPhase(index);
    setPhaseSeq((seq) => seq + 1);

    const viewer = sequence.current?.querySelector(".joint-frame");
    if (!viewer) return;
    const box = viewer.getBoundingClientRect();
    if (box.bottom < 180 || box.top > window.innerHeight - 180) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      viewer.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    }
  }

  // Bidirectional scroll-driven stage sync (active ONLY while .joint-story is visible)
  useEffect(() => {
    const stage = sequence.current;
    if (!stage) return undefined;

    const media = window.matchMedia(
      "(min-width: 960px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)"
    );
    let visible = false;
    let raf = 0;

    function evaluate() {
      raf = 0;
      if (!visible || !media.matches || document.hidden) return;
      if (manualLockRef.current) return;

      const steps = stage.querySelectorAll("[data-step]");
      if (!steps.length) return;

      const focalY = window.innerHeight * 0.44;
      let bestIndex = 0;
      let bestDist = Infinity;

      for (let i = 0; i < steps.length; i += 1) {
        const rect = steps[i].getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIndex = i;
        }
      }

      setPhase((prev) => (prev === bestIndex ? prev : bestIndex));
    }

    function schedule() {
      if (!raf && visible && media.matches && !document.hidden) {
        raf = requestAnimationFrame(evaluate);
      }
    }

    function syncListeners() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible && media.matches && !document.hidden) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule, { passive: true });
        schedule();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncListeners();
      },
      { rootMargin: "-68px 0px 0px 0px" }
    );
    observer.observe(stage);

    media.addEventListener("change", syncListeners);
    document.addEventListener("visibilitychange", syncListeners);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(manualLockTimerRef.current);
      manualLockRef.current = false;
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", syncListeners);
      document.removeEventListener("visibilitychange", syncListeners);
    };
  }, []);

  const stageProgress = (phase + 1) / titles.length;

  return (
    <article className="joint-story" ref={sequence}>
      <div className="joint-frame">
        <div className="chapter-tag">
          <span className="chapter-tag-live">
            <span className="chapter-tag-dot" aria-hidden="true" />
            00 / Stick’Em
          </span>
          <span>3D · TypeScript · SAT</span>
        </div>
        <Suspense fallback={<div className="aspect-[4/3] surface-drafting-grid" aria-busy="true" />}>
          <DraftingWorkbench
            workbench={workbench}
            phase={phase}
            phaseSeq={phaseSeq}
            stageLabel={titles[phase]}
          />
        </Suspense>
      </div>

      <div className="joint-script">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>

        <div
          className="joint-steps-rail"
          style={{ "--stage-progress": stageProgress }}
        >
          <div className="joint-steps-track" aria-hidden="true">
            <span className="joint-steps-progress" />
          </div>

          {project.architecture.map((point, i) => {
            const isActive = phase === i;
            return (
              <div
                key={i}
                data-step={i}
                data-active={isActive ? "true" : "false"}
                className="joint-step"
              >
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectStep(i)}
                  className="joint-step-trigger"
                >
                  <span className="joint-step-badge" aria-hidden="true">
                    <b>0{i + 1}</b>
                    <StageMechIcon index={i} />
                  </span>
                  <ActionLabel>{titles[i]}</ActionLabel>
                </button>
                <p className="joint-step-copy">{point}</p>
                {i === 2 && (
                  <code className="joint-step-equation">
                    <span>SAT</span>
                    <span>{project.equation.formula}</span>
                  </code>
                )}
              </div>
            );
          })}
        </div>

        <MagneticButton
          strength={9}
          className="dossier-cta"
          onClick={onInspect}
        >
          <span className="dossier-cta-brackets" aria-hidden="true" />
          <ActionLabel>{label}</ActionLabel>
          <ArrowUpRight size={18} className="dossier-arrow" aria-hidden="true" />
        </MagneticButton>
      </div>
    </article>
  );
}

export default function ProjectsLedger({ works, onSelectProject, workbench }) {
  const [grid, setGrid] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  const rows = useRef(null);
  const previewEnabled = useSyncExternalStore(
    subscribePreview,
    () => matchMedia(previewQuery).matches,
    () => false
  );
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

  // Preserve Flagship prominence without duplicating under "All",
  // while matching it cleanly under its specific category ("3d-systems").
  const ledgerItems =
    activeFilter === "all"
      ? works.items
      : [flagship, ...works.items].filter((item) => item.category === activeFilter);

  function countForFilter(filterId) {
    if (filterId === "all") return works.items.length;
    return [flagship, ...works.items].filter((item) => item.category === filterId).length;
  }

  // Smooth travelling filter indicator (GPU translate3d + scaleX)
  useEffect(() => {
    const container = filterListRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return undefined;

    function syncIndicator(immediate = false) {
      const activeBtn = buttonRefs.current[activeFilter];
      if (!activeBtn || !indicator) return;

      const x = activeBtn.offsetLeft;
      const y = activeBtn.offsetTop + activeBtn.offsetHeight - 2.5;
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

  // Shared IntersectionObserver + document.hidden suspension for gallery cards:
  // 1. One-shot staggered entrance ([data-entered="true"]) so cards always align flush.
  // 2. Active offscreen/tab-hidden animation pause ([data-in-view="true"]).
  useEffect(() => {
    const container = rows.current;
    if (!container) return undefined;

    const cards = Array.from(container.querySelectorAll("article[data-project]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visibleSet = new Set();

    if (reduced) {
      for (const card of cards) {
        card.dataset.entered = "true";
        card.dataset.inView = "false";
      }
      return undefined;
    }

    function syncVisibilityState() {
      const hidden = document.hidden;
      for (const card of cards) {
        const inView = !hidden && visibleSet.has(card);
        card.dataset.inView = inView ? "true" : "false";
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const card = entry.target;
          if (entry.isIntersecting) {
            card.dataset.entered = "true";
            visibleSet.add(card);
          } else {
            visibleSet.delete(card);
          }
        }
        syncVisibilityState();
      },
      { threshold: 0, rootMargin: "90px 0px 60px 0px" }
    );

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 90 && rect.bottom >= -60) {
        card.dataset.entered = "true";
        visibleSet.add(card);
      } else if (!card.dataset.entered) {
        card.dataset.entered = "false";
      }
      observer.observe(card);
    }

    syncVisibilityState();
    document.addEventListener("visibilitychange", syncVisibilityState);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibilityState);
    };
  }, [grid, activeFilter]);

  // Delegated GPU-only perspective tilt + cursor spotlight + SVG parallax (0 React re-renders)
  useEffect(() => {
    if (!grid) return undefined;
    const container = rows.current;
    if (!container) return undefined;

    const media = window.matchMedia(tiltQuery);
    let activeCard = null;
    let raf = 0;
    let pointerEvent = null;

    function resetCard(card) {
      if (!card) return;
      delete card.dataset.tilting;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--px", "0");
      card.style.setProperty("--py", "0");
    }

    function paint() {
      raf = 0;
      if (!pointerEvent || !media.matches) return;
      const card = pointerEvent.target.closest("article[data-project]");
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
      }
      if (!card || pointerEvent.pointerType === "touch") return;

      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const rx = (pointerEvent.clientX - rect.left) / rect.width;
      const ry = (pointerEvent.clientY - rect.top) / rect.height;
      const nx = Math.max(-1, Math.min(1, (rx - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (ry - 0.5) * 2));

      card.dataset.tilting = "true";
      card.style.setProperty("--tilt-x", `${(-ny * 2.4).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(nx * 2.4).toFixed(2)}deg`);
      card.style.setProperty("--spot-x", `${(rx * 100).toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${(ry * 100).toFixed(1)}%`);
      card.style.setProperty("--px", nx.toFixed(3));
      card.style.setProperty("--py", ny.toFixed(3));
    }

    function onMove(event) {
      if (!media.matches || event.pointerType === "touch") return;
      pointerEvent = event;
      if (!raf) raf = requestAnimationFrame(paint);
    }

    function onLeave() {
      cancelAnimationFrame(raf);
      raf = 0;
      pointerEvent = null;
      resetCard(activeCard);
      activeCard = null;
    }

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    media.addEventListener("change", onLeave);

    return () => {
      onLeave();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      media.removeEventListener("change", onLeave);
    };
  }, [grid, activeFilter]);

  return (
    <RevealSection
      id="works"
      showRule={false}
      ariaLabelledBy="works-title"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      {/* Cinematic Section Header */}
      <ProjectHeading
        id="works-title"
        heading={works.heading}
        subtitle={works.subtitle}
        vi={isVietnamese}
      />

      {/* Flagship Stick'Em 3D Experience */}
      <JointSequence
        project={flagship}
        workbench={workbench}
        vi={isVietnamese}
        label={flagshipActionLabel}
        onInspect={() =>
          onSelectProject(flagship, {
            indexLabel: "00",
            categoryLabel: categoryLabels[flagship.category] ?? flagship.category,
          })
        }
      />

      {/* Project Index Header & Grid/List View Toggle */}
      <div className="project-view">
        <h3>{isVietnamese ? "Danh mục dự án" : "Project index"}</h3>
        <div
          role="group"
          aria-label={isVietnamese ? "Cách hiển thị" : "View"}
          className="view-toggle-group"
          data-view={grid ? "grid" : "list"}
        >
          <span className="view-toggle-pill" aria-hidden="true" />
          <button
            type="button"
            className="view-toggle-btn"
            aria-pressed={grid}
            aria-label={isVietnamese ? "Lưới" : "Grid"}
            onClick={() => setGrid(true)}
          >
            <GridViewIcon />
          </button>
          <button
            type="button"
            className="view-toggle-btn"
            aria-pressed={!grid}
            aria-label={isVietnamese ? "Danh sách" : "List"}
            onClick={() => setGrid(false)}
          >
            <ListViewIcon />
          </button>
        </div>
      </div>

      {/* Filter Bar with Smooth Travelling Indicator */}
      <div
        ref={filterListRef}
        role="group"
        aria-label={works.heading}
        className="filter-bar"
      >
        {works.filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          const count = String(countForFilter(filter.id)).padStart(2, "0");
          return (
            <button
              key={filter.id}
              ref={(node) => {
                buttonRefs.current[filter.id] = node;
              }}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className="filter-tab-btn"
            >
              <ActionLabel>{filter.label}</ActionLabel>
              <span className="filter-count" aria-hidden="true">{count}</span>
            </button>
          );
        })}

        <span
          ref={indicatorRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="filter-indicator"
        />
      </div>

      {/* Engineering Index Ledger / Interactive Project Gallery */}
      {!grid && previewEnabled && <LedgerPreview rows={rows} />}
      <div
        ref={rows}
        className={grid ? "project-grid" : "divide-y divide-hairline border-b border-hairline"}
      >
        {ledgerItems.map((item, idx) => {
          const indexLabel = String(works.items.indexOf(item) + 1).padStart(2, "0");
          const categoryLabel = categoryLabels[item.category] ?? item.category;

          return (
            <article
              key={item.id}
              data-project={item.id}
              style={{ "--card-delay": `${idx * 75}ms` }}
              className={
                grid
                  ? "group relative isolate"
                  : "project-list-row group relative isolate px-2 py-5 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-studio-sm before:bg-sheet before:opacity-0 before:transition-opacity before:duration-150 sm:px-4 [@media(hover:hover)_and_(pointer:fine)]:hover:before:opacity-100 motion-reduce:before:transition-none"
              }
            >
              {grid && (
                <div className="project-graphic" aria-hidden="true">
                  <span>{captions[item.id][1]}</span>
                  <div className="project-graphic-corners">
                    <i /><i /><i /><i />
                  </div>
                  {item.id !== "stickem" ? (
                    <ProjectPrint id={item.id} />
                  ) : (
                    <svg
                      viewBox="0 20 280 155"
                      stroke="currentColor"
                      fill="none"
                      className="font-mono text-[10px] [&_text]:fill-current [&_text]:stroke-none"
                    >
                      {diagrams[item.id]}
                    </svg>
                  )}
                </div>
              )}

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
                  className="project-arrow-badge mt-1 shrink-0 text-ink-muted sm:mt-0"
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
