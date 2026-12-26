import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, CodeXml, Database, Play, RotateCcw, Server } from "lucide-react";
import { getProjectById, localizeProject } from "@/content";
import { getProjectPath } from "@/shared/routes/routePaths";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";

const LAYERS = [
  {
    id: "frontend",
    index: "01",
    tag: "UI",
    Icon: CodeXml,
    projectId: "ems-cad",
    tech: ["React", "JavaScript", "HTML / CSS", "Next.js"],
  },
  {
    id: "backend",
    index: "02",
    tag: "API",
    Icon: Server,
    projectId: "bsms",
    tech: ["Java / Spring Boot", "C# / .NET", "Node.js", "Python"],
  },
  {
    id: "data",
    index: "03",
    tag: "SQL",
    Icon: Database,
    projectId: "cinema-management",
    tech: ["MySQL", "SQL Server", "EF Core", "REST / WS"],
  },
];

// 6-stage request lifecycle simulation for GET /api/projects (purely local illustration)
const FLOW_STAGES = [
  { id: "ui-action", layerIdx: 0, progress: 0.12 },
  { id: "api-route", layerIdx: 1, progress: 0.36 },
  { id: "db-query", layerIdx: 2, progress: 0.54 },
  { id: "api-response", layerIdx: 1, progress: 0.78 },
  { id: "ui-render", layerIdx: 0, progress: 1.0 },
];

function LayerDiagram({ layer }) {
  if (layer === "frontend") {
    return (
      <g strokeWidth="2.8">
        <rect x="-94" y="-86" width="188" height="168" rx="9" />
        <path d="M-94 -54 H94 M-44 -54 V82 M-82 -34 h26 m-26 16 h22 m-26 16 h26" />
        {[-78, -65, -52].map((cx) => (
          <circle key={cx} cx={cx} cy="-70" r="3" fill="currentColor" stroke="none" />
        ))}
        {/* Component grid cards inside browser viewport */}
        <rect x="-28" y="-36" width="104" height="36" rx="5" strokeOpacity="0.82" />
        <rect x="-28" y="12" width="48" height="52" rx="5" strokeOpacity="0.72" />
        <rect x="28" y="12" width="48" height="52" rx="5" strokeOpacity="0.72" />
        <path d="M-12 -18 h46 M-12 -10 h28" strokeWidth="3.5" />
      </g>
    );
  }
  if (layer === "backend") {
    return (
      <g strokeWidth="2.8">
        <path d="M-108 0 H108 M0 -108 V108 M-78 -108 v48 l40 40 M78 -108 v48 L38 -20 M-78 108 V60 l40 -40 M78 108 V60 L38 20" />
        <rect x="-40" y="-40" width="80" height="80" rx="10" fill="var(--arch-plate)" />
        <path d="M-18 0 h36 M0 -18 v36" strokeWidth="5.5" />
        {[
          [-78, -60],
          [78, -60],
          [-78, 60],
          [78, 60],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill="var(--arch-plate)" strokeWidth="2.8" />
        ))}
      </g>
    );
  }
  return (
    <g strokeWidth="2.8">
      {/* Connected relational tables & storage bars */}
      {[-74, -18, 38].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="-94" width="188" height="40" rx="6" fill="var(--arch-plate)" />
          <path d="M-76 20 h64 M42 20 h10 m12 0 h10" strokeWidth="5" />
        </g>
      ))}
      <path d="M-60 -34 V-18 M60 22 V38" strokeWidth="2.4" strokeDasharray="4 4" />
    </g>
  );
}

export default function ArchitectureExplorer({ lang, copy, reducedMotion }) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef(null);
  const { isActive } = useAnimationVisibility(containerRef, {
    threshold: 0,
    rootMargin: "100px 0px",
  });

  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [flowStep, setFlowStep] = useState(-1); // -1 idle, 0..4 active stages, 5 completed
  const timerRef = useRef(null);
  const tabRefs = useRef([]);

  const clearFlowTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearFlowTimer, [clearFlowTimer]);

  // Suspend active flow progression when offscreen or hidden tab
  useEffect(() => {
    if (!isActive && flowStep >= 0 && flowStep < FLOW_STAGES.length) {
      clearFlowTimer();
    }
  }, [isActive, flowStep, clearFlowTimer]);

  // Step through request lifecycle cleanly
  useEffect(() => {
    if (!isActive) return undefined;
    if (flowStep < 0 || flowStep >= FLOW_STAGES.length) return undefined;

    const stepDuration = reducedMotion ? 260 : 620;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setFlowStep((prev) => {
        if (prev < 0) return -1;
        return prev + 1;
      });
    }, stepDuration);

    return clearFlowTimer;
  }, [flowStep, isActive, reducedMotion, clearFlowTimer]);

  const startSimulation = useCallback(() => {
    clearFlowTimer();
    setHovered(null);
    setFlowStep(0);
  }, [clearFlowTimer]);

  const resetSimulation = useCallback(() => {
    clearFlowTimer();
    setFlowStep(-1);
  }, [clearFlowTimer]);

  const isSimulating = flowStep >= 0 && flowStep < FLOW_STAGES.length;
  const isCompleted = flowStep === FLOW_STAGES.length;
  const activeFlowStage = isSimulating ? FLOW_STAGES[flowStep] : null;

  // During simulation, highlight the layer currently handling the packet;
  // otherwise respect hover preview on fine pointers, falling back to selected layer.
  const effectiveIndex = activeFlowStage
    ? activeFlowStage.layerIdx
    : hovered !== null
      ? hovered
      : selected;
  const activeLayer = LAYERS[effectiveIndex] ?? LAYERS[0];
  const layerCopy = copy.layers[activeLayer.id];
  const projectEntry = getProjectById(activeLayer.projectId);
  const project = projectEntry ? localizeProject(projectEntry, lang) : null;

  const flowLabel = isSimulating
    ? copy.flow.stages[activeFlowStage.id]
    : isCompleted
      ? copy.flow.completed
      : copy.flow.idle;

  function handleTabKeyDown(event, idx) {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % LAYERS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (idx - 1 + LAYERS.length) % LAYERS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = LAYERS.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      resetSimulation();
      setSelected(next);
      tabRefs.current[next]?.focus();
    }
  }

  // Signal coordinates on the SVG isometric spine (x=300, y: 126 frontend, 255 backend, 384 database)
  const packetY =
    flowStep === 0
      ? 144
      : flowStep === 1
        ? 255
        : flowStep === 2
          ? 384
          : flowStep === 3
            ? 255
            : flowStep >= 4
              ? 126
              : 126;

  return (
    <div
      ref={containerRef}
      className="arch-panel"
      data-in-view={isActive ? "true" : "false"}
      data-simulating={isSimulating ? "true" : "false"}
    >
      {/* Top interactive bar: layer tabs + local request lifecycle trigger */}
      <div className="arch-toolbar">
        <div
          className="arch-tabs"
          role="group"
          aria-label={copy.layerGroupAria}
        >
          {LAYERS.map(({ id, index, Icon }, i) => {
            const isPressed = effectiveIndex === i;
            return (
              <button
                key={id}
                ref={(node) => {
                  tabRefs.current[i] = node;
                }}
                type="button"
                className="arch-tab"
                data-layer={id}
                aria-pressed={isPressed}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && !isSimulating) setHovered(i);
                }}
                onPointerLeave={() => setHovered(null)}
                onClick={() => {
                  resetSimulation();
                  setHovered(null);
                  setSelected(i);
                }}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
              >
                <span className="arch-tab-num tabular-nums-mono">{index}</span>
                <Icon size={15} aria-hidden="true" />
                <span>{copy.layers[id].label}</span>
              </button>
            );
          })}
        </div>

        <div className="arch-sim-controls">
          <button
            type="button"
            className="arch-sim-btn"
            aria-pressed={isSimulating}
            onClick={startSimulation}
          >
            <Play size={14} aria-hidden="true" />
            <span>{isCompleted ? copy.flow.replay : copy.flow.start}</span>
          </button>

          {(isSimulating || isCompleted) && (
            <button
              type="button"
              className="arch-reset-btn"
              aria-label={copy.flow.reset}
              title={copy.flow.reset}
              onClick={resetSimulation}
            >
              <RotateCcw size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Isometric 3-layer exploded software architecture SVG */}
      <div className="arch-stage">
        <div className="arch-stage-meta tabular-nums-mono" aria-hidden="true">
          <span>GET /api/projects</span>
          <span>{copy.flow.simBadge}</span>
        </div>

        <svg
          className="arch-svg"
          viewBox="0 0 600 520"
          role="img"
          aria-label={copy.diagramAria}
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <defs>
            <pattern id={`arch-mesh-${uid}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path stroke="currentColor" opacity="0.22" d="M20 0 H0 V20" />
            </pattern>
            {LAYERS.map(({ id }) => (
              <linearGradient key={id} id={`arch-glass-${id}-${uid}`} x2="1" y2="1">
                <stop stopColor="currentColor" stopOpacity="0.38" />
                <stop offset="0.48" stopColor="currentColor" stopOpacity="0.04" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0.24" />
              </linearGradient>
            ))}
          </defs>

          {/* Architectural alignment projection guides */}
          <g stroke="var(--color-text-muted)" strokeDasharray="3 6" opacity="0.45">
            <path d="M74 128 V390 M526 128 V390 M300 22 V496 M28 364 L564 118 M28 152 L564 398" />
          </g>

          {/* Vertical request/response spine connecting all 3 layers */}
          <line
            x1="300"
            y1="126"
            x2="300"
            y2="384"
            stroke="var(--color-link)"
            strokeOpacity={isSimulating || isCompleted ? "0.75" : "0.22"}
            strokeWidth={isSimulating ? "2.4" : "1.4"}
            strokeDasharray="5 5"
          />

          {/* Three exploded isometric architectural plates (rendered bottom-to-top for proper painter overlap) */}
          {LAYERS.map(({ id, index, tag }, i) => {
            const isLayerActive = effectiveIndex === i;
            return (
              <g
                key={id}
                transform={`translate(300 ${126 + i * 129})`}
                className="arch-layer-group"
                data-layer={id}
                data-active={isLayerActive ? "true" : "false"}
                onClick={() => {
                  resetSimulation();
                  setSelected(i);
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && !isSimulating) setHovered(i);
                }}
                onPointerLeave={() => setHovered(null)}
              >
                <g className="arch-sheet" stroke="currentColor">
                  <path
                    d="M-223 0 V11 L0 114 223 11 V0 L0 103 Z"
                    fill="currentColor"
                    fillOpacity="0.32"
                  />
                  <g transform="matrix(.94 .43 -.94 .43 0 0)">
                    <rect
                      x="-120"
                      y="-120"
                      width="240"
                      height="240"
                      rx="8"
                      fill="var(--arch-plate)"
                    />
                    <rect
                      x="-120"
                      y="-120"
                      width="240"
                      height="240"
                      rx="8"
                      fill={`url(#arch-glass-${id}-${uid})`}
                      strokeWidth="2"
                    />
                    <rect
                      x="-114"
                      y="-114"
                      width="228"
                      height="228"
                      rx="6"
                      fill={`url(#arch-mesh-${uid})`}
                    />
                    <LayerDiagram layer={id} />
                    {[-104, 104].map((cx) => (
                      <path key={cx} d={`M${cx} -104 h1 M${cx} 104 h1`} strokeWidth="6" />
                    ))}
                  </g>

                  {/* Contextual right callout leader */}
                  <path d="M170 -36 l30 -30 h58" strokeWidth="1.6" />
                  <circle cx="170" cy="-36" r="4" fill="currentColor" />
                  <text
                    x="202"
                    y="-74"
                    stroke="none"
                    fill="currentColor"
                    className="arch-callout-text"
                  >
                    {index} / {tag}
                  </text>
                </g>
              </g>
            );
          }).reverse()}

          {/* Animated request/response data packet travelling between Frontend, Backend & DB */}
          {(isSimulating || isCompleted) && (
            <g
              className="arch-packet"
              style={{ transform: `translate3d(300px, ${packetY}px, 0)` }}
            >
              <circle
                r="17"
                fill="var(--color-link)"
                fillOpacity="0.22"
                stroke="var(--color-link)"
                strokeWidth="1.6"
              />
              <circle r="6.5" fill="var(--color-brand)" stroke="var(--color-surface)" strokeWidth="2" />
            </g>
          )}
        </svg>

        {/* Live request status readout strip */}
        <div
          className="arch-flow-readout tabular-nums-mono"
          role="status"
          aria-live="polite"
          data-state={isSimulating ? "running" : isCompleted ? "done" : "idle"}
        >
          <span className="arch-flow-dot" aria-hidden="true" />
          <span className="arch-flow-text">{flowLabel}</span>
          <span className="arch-flow-steps" aria-hidden="true">
            {FLOW_STAGES.map((stage, idx) => (
              <i
                key={stage.id}
                data-reached={flowStep >= idx ? "true" : "false"}
                data-current={flowStep === idx ? "true" : "false"}
              />
            ))}
          </span>
        </div>
      </div>

      {/* Stable contextual layer detail panel (fixed rhythm, zero page shift) */}
      <div className="arch-detail" data-layer={activeLayer.id}>
        <div className="arch-detail-head">
          <span className="arch-detail-code tabular-nums-mono">
            {activeLayer.index} / {layerCopy.label}
          </span>
          {project && (
            <Link to={getProjectPath(project.slug)} className="arch-detail-link">
              <span>{project.shortTitle}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>

        <p className="arch-detail-story">{layerCopy.story}</p>

        <ul className="arch-detail-tech tabular-nums-mono" aria-label={layerCopy.label}>
          {activeLayer.tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
