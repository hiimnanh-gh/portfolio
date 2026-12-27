import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { getProjectPath, PROJECT_CATALOGUE_STATE, ROUTES } from "@/app/routes/routePaths";
import { PERSONAL_JOURNEY_MILESTONES } from "@/content/personal/journey";
import MilestoneArtwork from "./MilestoneArtwork";

function resolveMilestoneLink(routeKey) {
  switch (routeKey) {
    case "creative":
      return { to: ROUTES.creative, vtWorld: "creative" };
    case "development":
      return { to: ROUTES.development, state: PROJECT_CATALOGUE_STATE, vtWorld: "development" };
    case "teaching":
      return { to: ROUTES.teaching, vtWorld: "teaching" };
    case "ems-cad":
      return { to: getProjectPath("ems-cad") };
    case "contact":
      return { to: ROUTES.contact };
    default:
      return null;
  }
}

/**
 * Chapter 02 — Interactive Personal Journey Timeline (2004 -> Present).
 * Anchored exclusively to owner-verified dates and milestones.
 * Supports direct tab selection, Previous/Next controls, keyboard arrow navigation,
 * and mobile-friendly responsive wrapping without scroll hijacking or auto-advance.
 */
export default function PersonalJourney({ copy }) {
  const [activeIndex, setActiveIndex] = useState(PERSONAL_JOURNEY_MILESTONES.length - 1);
  const tabRefs = useRef([]);

  const total = PERSONAL_JOURNEY_MILESTONES.length;
  const active = PERSONAL_JOURNEY_MILESTONES[activeIndex];
  const story = copy.milestones[active.id];
  const categoryLabel = copy.categories[active.category];
  const activeLink = resolveMilestoneLink(active.routeKey);
  const progressPct = total > 1 ? Math.round((activeIndex / (total - 1)) * 100) : 100;

  function selectIndex(nextIdx, shouldFocusTab = false) {
    const wrapped = (nextIdx + total) % total;
    setActiveIndex(wrapped);
    if (shouldFocusTab) {
      requestAnimationFrame(() => tabRefs.current[wrapped]?.focus());
    }
  }

  function handleTabKeyDown(e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectIndex(activeIndex - 1, true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      selectIndex(activeIndex + 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectIndex(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectIndex(total - 1, true);
    }
  }

  return (
    <section
      id="personal-journey"
      tabIndex={-1}
      className="ab-section ab-journey-section"
      aria-labelledby="journey-title"
      data-reveal="editorial"
    >
      <header className="ab-section-head">
        <div>
          <p className="ab-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="journey-title" className="ab-section-title">
            {copy.heading}
          </h2>
          <p className="ab-section-lead">{copy.lead}</p>
        </div>

        <div className="ab-journey-nav-meta">
          <span className="ab-note">{copy.controlsHint}</span>
          <div className="ab-journey-step-btns">
            <button
              type="button"
              className="ab-icon-btn"
              aria-label={copy.prevLabel}
              onClick={() => selectIndex(activeIndex - 1)}
            >
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
            <span className="tabular-nums-mono ab-journey-counter">
              {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="ab-icon-btn"
              aria-label={copy.nextLabel}
              onClick={() => selectIndex(activeIndex + 1)}
            >
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Chronological Rail with Progress Track */}
      <div className="ab-timeline-rail-wrap" style={{ "--journey-pct": `${progressPct}%` }}>
        <div className="ab-timeline-track" aria-hidden="true">
          <span className="ab-timeline-fill" />
        </div>

        <div
          role="tablist"
          aria-label={copy.railAria}
          className="ab-timeline-rail"
          onKeyDown={handleTabKeyDown}
        >
          {PERSONAL_JOURNEY_MILESTONES.map((m, idx) => {
            const mCopy = copy.milestones[m.id];
            const label = m.dateKey === "present" ? copy.presentShort : m.dateKey;
            const selected = idx === activeIndex;
            return (
              <button
                key={m.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`milestone-tab-${m.id}`}
                aria-selected={selected}
                aria-controls="journey-panel"
                tabIndex={selected ? 0 : -1}
                className="ab-timeline-tab tabular-nums-mono"
                data-milestone={m.id}
                onClick={() => selectIndex(idx)}
              >
                <span className="ab-timeline-dot" aria-hidden="true" />
                <span className="ab-timeline-date">{label}</span>
                <span className="sr-only"> — {mCopy.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Milestone Editorial Sheet */}
      <div
        id="journey-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`milestone-tab-${active.id}`}
        className="ab-journey-panel"
      >
        <article key={active.id} className="ab-journey-sheet">
          <div className="ab-journey-copy">
            <div className="ab-journey-meta tabular-nums-mono">
              <span className="ab-journey-cat">{categoryLabel}</span>
              <time dateTime={active.machineDate}>{story.dateDisplay}</time>
            </div>

            <p className="ab-journey-year" aria-hidden="true">
              {story.dateDisplay}
            </p>

            <h3 className="ab-journey-title">{story.title}</h3>
            <p className="ab-journey-body">{story.body}</p>
            <p className="ab-journey-detail tabular-nums-mono">{story.detail}</p>

            {activeLink && story.linkLabel && (
              <Link
                to={activeLink.to}
                state={activeLink.state}
                vtWorld={activeLink.vtWorld}
                className="ab-inline-link"
              >
                <span>{story.linkLabel}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="ab-journey-visual">
            <MilestoneArtwork motif={active.motif} />
            <p className="ab-motif-note">{copy.illustrationNote}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
