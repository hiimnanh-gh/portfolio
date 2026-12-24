import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const HOVER_DWELL_MS = 135;

function CapabilityIcon({ index }) {
  if (index === 0) {
    // 01 — Web & 3D Simulation: isometric parametric cube / mesh
    return (
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 2.5 17 6.3v7.4L10 17.5 3 13.7V6.3L10 2.5Z" />
        <path d="M3 6.3 10 10.1 17 6.3M10 10.1v7.4" />
      </svg>
    );
  }
  if (index === 1) {
    // 02 — Backend & Distributed Systems: connected network nodes
    return (
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="2.4" />
        <circle cx="4" cy="5.5" r="1.7" />
        <circle cx="16" cy="5.5" r="1.7" />
        <circle cx="4" cy="14.5" r="1.7" />
        <circle cx="16" cy="14.5" r="1.7" />
        <path d="M5.6 6.7 8 8.6M14.4 6.7 12 8.6M5.6 13.3 8 11.4M14.4 13.3 12 11.4" />
      </svg>
    );
  }
  if (index === 2) {
    // 03 — Embedded C11 / STM32F4: microprocessor chip with perimeter pins
    return (
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5.5" y="5.5" width="9" height="9" rx="1.4" />
        <rect x="8.2" y="8.2" width="3.6" height="3.6" rx="0.6" />
        <path d="M8 2.5v3M12 2.5v3M8 14.5v3M12 14.5v3M2.5 8h3M2.5 12h3M14.5 8h3M14.5 12h3" />
      </svg>
    );
  }
  // 04 — Pedagogy & Tooling: educational robot visor + antenna
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 6V3M7.5 3h5" />
      <rect x="3.5" y="6" width="13" height="10" rx="2.5" />
      <circle cx="7.7" cy="10.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12.3" cy="10.8" r="1.1" fill="currentColor" stroke="none" />
      <path d="M7.5 13.6h5" />
    </svg>
  );
}

export default function CapabilitySelector({
  vi,
  groups,
  activeMode,
  highlightTech,
  onSelectMode,
  onHighlightTech,
}) {
  const hoverTimerRef = useRef(null);
  const buttonRefs = useRef([]);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => clearHoverTimer, []);

  function commitSelection(index) {
    clearHoverTimer();
    onHighlightTech(-1);
    onSelectMode(index);
  }

  function handlePointerMove(event, index) {
    if (event.pointerType !== "mouse") return;
    // Prevent stationary pointer from overriding keyboard navigation during page scroll
    if (!event.movementX && !event.movementY) return;
    if (activeMode === index) {
      clearHoverTimer();
      return;
    }
    if (hoverTimerRef.current) return;
    hoverTimerRef.current = setTimeout(() => {
      hoverTimerRef.current = null;
      onHighlightTech(-1);
      onSelectMode(index);
    }, HOVER_DWELL_MS);
  }

  function handleKeyDown(event, index) {
    let next = null;
    if (event.key === "ArrowDown") next = (index + 1) % groups.length;
    else if (event.key === "ArrowUp") next = (index - 1 + groups.length) % groups.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    if (next !== null) {
      event.preventDefault();
      commitSelection(next);
      buttonRefs.current[next]?.focus();
    }
  }

  return (
    <div
      className="cap-selector"
      role="group"
      aria-label={vi ? "Nhóm năng lực chuyên môn" : "Capability discipline groups"}
    >
      {groups.map(({ id, title, skills }, index) => {
        const isActive = activeMode === index;

        return (
          <div
            key={id}
            className="cap-row"
            data-selected={isActive ? "true" : "false"}
            onPointerLeave={clearHoverTimer}
          >
            <span className="cap-row-indicator" aria-hidden="true" />
            <svg className="cap-row-trace" viewBox="0 0 320 6" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M0 5H42L48 1H272L278 5H320" />
            </svg>

            <h3 className="cap-row-heading">
              <button
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                type="button"
                className="cap-row-trigger"
                aria-pressed={isActive}
                onPointerMove={(e) => handlePointerMove(e, index)}
                onClick={() => commitSelection(index)}
                onFocus={() => commitSelection(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                <span className="cap-index-slot" aria-hidden="true">
                  <b>0{index + 1}</b>
                  <CapabilityIcon index={index} />
                </span>

                <span className="cap-title-wrap">
                  <span className="cap-title-roll">
                    <span className="cap-title-base">{title}</span>
                    <span className="cap-title-clone" aria-hidden="true">{title}</span>
                  </span>
                </span>

                <span className="cap-arrow-slot" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </button>
            </h3>

            <ul className="cap-tech-list" aria-label={title}>
              {skills.map((skill, skillIdx) => {
                const isTechHot = isActive && highlightTech === skillIdx;
                return (
                  <li key={skill} className="cap-tech-item">
                    <button
                      type="button"
                      className="cap-tech-btn tabular-nums-mono"
                      data-hot={isTechHot ? "true" : "false"}
                      aria-label={`${title}: ${skill}`}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "mouse") return;
                        if (!isActive) commitSelection(index);
                        onHighlightTech(skillIdx);
                      }}
                      onPointerLeave={() => onHighlightTech(-1)}
                      onFocus={() => {
                        if (!isActive) commitSelection(index);
                        onHighlightTech(skillIdx);
                      }}
                      onBlur={() => onHighlightTech(-1)}
                      onClick={() => {
                        if (!isActive) commitSelection(index);
                        onHighlightTech(isTechHot ? -1 : skillIdx);
                      }}
                    >
                      <span className="cap-tech-dot" aria-hidden="true" />
                      <span>{skill}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
