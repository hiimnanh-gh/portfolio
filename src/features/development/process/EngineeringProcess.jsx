import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import "./engineering-process.css";

const STEP_IDS = ["understand", "design", "build", "test", "deliver"];

/**
 * Chapter 04 — Personal Software Engineering Process (`#process`).
 * Compact interactive 5-step connected pipeline communicating how Nguyên Anh
 * approaches software work without enterprise buzzwords or oversized cards.
 */
export default function EngineeringProcess({ copy }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const buttonRefs = useRef([]);

  const activeStepId = STEP_IDS[activeIndex] ?? STEP_IDS[0];
  const activeStep = copy.steps[activeStepId];
  const progressRatio = activeIndex / (STEP_IDS.length - 1);

  function handleKeyDown(event, idx) {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % STEP_IDS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (idx - 1 + STEP_IDS.length) % STEP_IDS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = STEP_IDS.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
      buttonRefs.current[next]?.focus();
    }
  }

  return (
    <section
      id="process"
      tabIndex={-1}
      aria-labelledby="dev-process-heading"
      className="proc-section scroll-mt-[var(--header-height)] focus:outline-none"
    >
      <header className="proc-header">
        <p className="proc-kicker tabular-nums-mono">
          <span className="proc-kicker-code">04</span>
          <span className="proc-kicker-rule" aria-hidden="true" />
          <span>{copy.kicker}</span>
        </p>
        <h2 id="dev-process-heading" className="proc-heading">
          {copy.heading}
        </h2>
        <p className="proc-subtitle">{copy.subtitle}</p>
      </header>

      {/* Connected 5-step interactive node rail */}
      <div className="proc-diagram">
        <div
          className="proc-rail"
          role="tablist"
          aria-label={copy.stepsAria}
          style={{ "--proc-progress": progressRatio }}
        >
          <span className="proc-rail-track" aria-hidden="true">
            <i className="proc-rail-fill" />
          </span>

          {STEP_IDS.map((stepId, idx) => {
            const step = copy.steps[stepId];
            const isSelected = idx === activeIndex;
            const isReached = idx <= activeIndex;

            return (
              <button
                key={stepId}
                ref={(node) => {
                  buttonRefs.current[idx] = node;
                }}
                id={`proc-tab-${stepId}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls="proc-active-panel"
                tabIndex={isSelected ? 0 : -1}
                className="proc-node"
                data-selected={isSelected ? "true" : "false"}
                data-reached={isReached ? "true" : "false"}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <span className="proc-node-dot" aria-hidden="true">
                  <i />
                </span>
                <span className="proc-node-meta">
                  <span className="proc-node-num tabular-nums-mono">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="proc-node-title">{step.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected step detail panel */}
        <div
          id="proc-active-panel"
          role="tabpanel"
          aria-labelledby={`proc-tab-${activeStepId}`}
          className="proc-panel"
          key={activeStepId}
        >
          <div className="proc-panel-head">
            <span className="proc-panel-code tabular-nums-mono">
              {String(activeIndex + 1).padStart(2, "0")} / 0{STEP_IDS.length} · {activeStep.tag}
            </span>
            <h3 className="proc-panel-title">{activeStep.title}</h3>
            <p className="proc-panel-desc">{activeStep.description}</p>
          </div>

          <ul className="proc-panel-points">
            {activeStep.focusPoints.map((point) => (
              <li key={point}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
