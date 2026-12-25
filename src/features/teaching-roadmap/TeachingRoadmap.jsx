import ActionLabel from "@/shared/ui/ActionLabel";

const STAGE_CODES = ["L01", "L02", "L03"];

function MilestoneIcon({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <rect x="3.5" y="4" width="7.5" height="7" rx="1.5" />
        <rect x="13" y="4" width="7.5" height="7" rx="1.5" />
        <rect x="8.25" y="13" width="7.5" height="7" rx="1.5" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="8" cy="12" r="2.5" />
        <path d="M13 8.5a5 5 0 0 1 0 7" />
        <path d="M16.5 6a8.5 8.5 0 0 1 0 12" />
        <line x1="20.5" y1="6.5" x2="20.5" y2="17.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M8.5 3.5V12H15.5V20.5" />
      <circle cx="6.2" cy="15.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17.8" cy="8.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function TeachingRoadmap({
  vi,
  heading,
  activeStage,
  levels,
  inView,
  onSelectStage,
}) {
  const stageLabel = vi ? "CHẶNG" : "STAGE";
  const progressRatio = activeStage === 0 ? 0.14 : activeStage === 1 ? 0.56 : 1;

  return (
    <div
      className="roadmap-console"
      data-in-view={inView ? "true" : "false"}
      style={{ "--roadmap-progress": progressRatio }}
    >
      <div className="roadmap-console-header tabular-nums-mono">
        <span>{`${stageLabel} ${STAGE_CODES[activeStage]} / L03`}</span>
        <span className="roadmap-active-code">{STAGE_CODES[activeStage]}</span>
      </div>

      <div className="roadmap-milestones" role="group" aria-label={heading}>
        {/* Vertical engineering signal rail */}
        <div className="roadmap-rail" aria-hidden="true">
          <span className="roadmap-rail-fill" />
          <span className="roadmap-rail-signal" />
        </div>

        {levels.map((level, index) => {
          const isActive = activeStage === index;
          const isCompleted = index < activeStage;
          const code = STAGE_CODES[index];

          return (
            <button
              key={level.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectStage(index)}
              className="roadmap-node-btn"
              data-state={isActive ? "active" : isCompleted ? "done" : "upcoming"}
            >
              <span className="roadmap-station-dot" aria-hidden="true">
                {isCompleted && (
                  <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 6.3 5 8.8 9.5 3.6" />
                  </svg>
                )}
              </span>

              <span className="roadmap-node-icon" aria-hidden="true">
                <MilestoneIcon index={index} />
              </span>

              <span className="roadmap-node-copy">
                <span className="roadmap-node-meta tabular-nums-mono">
                  {`${code} // 0${index + 1}`}
                </span>
                <span className="roadmap-node-title">
                  <ActionLabel>{level.title}</ActionLabel>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
