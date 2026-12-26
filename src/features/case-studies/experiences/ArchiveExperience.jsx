import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  FolderTree,
  Layers,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";

/**
 * Interactive Compact Experiences for the 5 Archive / Engineering Case Studies:
 * - jenkins-dotnet: Verified declarative Jenkinsfile pipeline stage simulator
 * - portfolio: Behind-the-Portfolio 6-layer codebase explorer + live NA Design System tokens (NO recursive iframe)
 * - hms: Hotel Management System (Angular 17) 3-portal workflow switcher (Guest / Staff / Admin)
 * - bsms: Book Store Management API (.NET 9) REST controller & JWT route inspector
 * - sims: Student Information Management System (.NET 8 MVC) Identity & Razor layer inspector
 */
export default function ArchiveExperience({ projectId, copy, reducedMotion }) {
  if (projectId === "jenkins-dotnet") {
    return <JenkinsPipelineSim copy={copy} reducedMotion={reducedMotion} />;
  }
  if (projectId === "portfolio") {
    return <PortfolioArchitectureExplorer copy={copy} />;
  }
  return <ModuleInspectorExperience projectId={projectId} copy={copy} />;
}

/* ============================================================================
 * 1. Jenkins .NET 8 CI/CD Pipeline Simulator (verified Jenkinsfile stages)
 * ============================================================================ */
function JenkinsPipelineSim({ copy, reducedMotion }) {
  const rootRef = useRef(null);
  const { isActive } = useAnimationVisibility(rootRef, {
    threshold: 0,
    rootMargin: "100px 0px",
  });

  const stages = copy.stages ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [runStep, setRunStep] = useState(-1); // -1 idle, 0..N-1 active, N done
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  // Suspend timer cleanly when offscreen or hidden tab
  useEffect(() => {
    if (!isActive && runStep >= 0 && runStep < stages.length) {
      clearTimer();
    }
  }, [isActive, runStep, stages.length, clearTimer]);

  useEffect(() => {
    if (!isActive) return undefined;
    if (runStep < 0 || runStep >= stages.length) return undefined;

    const delay = reducedMotion ? 140 : 480;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setRunStep((prev) => (prev < 0 ? -1 : prev + 1));
    }, delay);

    return clearTimer;
  }, [runStep, isActive, stages.length, reducedMotion, clearTimer]);

  const handleRun = useCallback(() => {
    clearTimer();
    setSelectedIdx(stages.length - 1);
    if (reducedMotion) {
      setRunStep(stages.length);
    } else {
      setRunStep(0);
    }
  }, [clearTimer, reducedMotion, stages.length]);

  const handleReset = useCallback(() => {
    clearTimer();
    setRunStep(-1);
    setSelectedIdx(0);
  }, [clearTimer]);

  const isRunning = runStep >= 0 && runStep < stages.length;
  const isDone = runStep === stages.length;
  const inspectedIdx = isRunning ? runStep : selectedIdx;
  const activeStage = stages[inspectedIdx] ?? stages[0];

  return (
    <div
      ref={rootRef}
      className="cs-exp cs-exp--archive"
      data-archive="jenkins-dotnet"
      data-run-state={isRunning ? "running" : isDone ? "done" : "idle"}
      data-in-view={isActive ? "true" : "false"}
    >
      <div className="cs-exp-bar">
        <span className="cs-exp-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBanner}
        </span>

        <div className="cs-exp-controls">
          <button
            type="button"
            className="cs-ctrl-btn cs-ctrl-btn--primary"
            aria-pressed={isRunning}
            onClick={handleRun}
          >
            <Play size={14} aria-hidden="true" />
            <span>{isDone ? copy.replayBtn : copy.runBtn}</span>
          </button>
          {(isRunning || isDone) && (
            <button
              type="button"
              className="cs-ctrl-btn"
              onClick={handleReset}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>{copy.resetBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Horizontal / Wrappable Declarative Pipeline Track */}
      <div className="cs-pipe-wrap">
        <ol
          className="cs-pipe-track"
          aria-label={copy.pipelineAria}
        >
          {stages.map((stage, idx) => {
            const status =
              runStep === -1
                ? "idle"
                : idx < runStep
                  ? "passed"
                  : idx === runStep
                    ? "running"
                    : "queued";
            const isSelected = inspectedIdx === idx;
            return (
              <li key={stage.id} className="cs-pipe-item">
                <button
                  type="button"
                  className="cs-pipe-stage"
                  data-status={status}
                  aria-pressed={isSelected}
                  onClick={() => {
                    if (!isRunning) setSelectedIdx(idx);
                  }}
                >
                  <span className="cs-pipe-step tabular-nums-mono">
                    {status === "passed" ? (
                      <CheckCircle2 size={13} aria-hidden="true" />
                    ) : (
                      `0${idx + 1}`
                    )}
                  </span>
                  <strong className="cs-pipe-name">{stage.label}</strong>
                  <span className="cs-pipe-tool tabular-nums-mono">{stage.tool}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {activeStage && (
          <div className="cs-pipe-inspector" role="status" aria-live="polite">
            <div className="cs-pipe-inspector-head tabular-nums-mono">
              <span className="inline-flex items-center gap-1.5">
                <Terminal size={14} aria-hidden="true" />
                <span>{activeStage.stageRef}</span>
              </span>
              <span className="cs-pipe-status-pill" data-done={isDone ? "true" : "false"}>
                {isRunning
                  ? copy.statusRunning
                  : isDone
                    ? copy.statusDone
                    : copy.statusIdle}
              </span>
            </div>
            <p className="cs-pipe-detail">{activeStage.detail}</p>
            <code className="cs-pipe-cmd tabular-nums-mono">{activeStage.command}</code>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. Behind-the-Portfolio Architecture & Live Design System Explorer
 *    (NEVER renders a recursive iframe of the site itself)
 * ============================================================================ */
function PortfolioArchitectureExplorer({ copy }) {
  const layers = copy.layers ?? [];
  const [selectedId, setSelectedId] = useState(layers[0]?.id ?? "app");
  const activeLayer = layers.find((item) => item.id === selectedId) ?? layers[0];

  const liveSwatches = [
    { token: "--color-bg", label: "bg" },
    { token: "--color-surface", label: "surface" },
    { token: "--color-accent", label: "accent" },
    { token: "--color-link", label: "link" },
    { token: "--color-text", label: "ink" },
  ];

  return (
    <div className="cs-exp cs-exp--archive" data-archive="portfolio">
      <div className="cs-exp-bar">
        <span className="cs-exp-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBanner}
        </span>
        <span className="cs-exp-footnote tabular-nums-mono">
          {copy.metricsNote}
        </span>
      </div>

      <div className="cs-port-grid">
        <div className="cs-port-tree" role="group" aria-label={copy.layersAria}>
          {layers.map((layer, idx) => {
            const isSelected = layer.id === selectedId;
            return (
              <button
                key={layer.id}
                type="button"
                className="cs-port-layer-btn"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(layer.id)}
              >
                <span className="cs-port-layer-num tabular-nums-mono">
                  <FolderTree size={13} aria-hidden="true" />
                  0{idx + 1}
                </span>
                <strong className="tabular-nums-mono">{layer.path}</strong>
                <span>{layer.shortRole}</span>
              </button>
            );
          })}
        </div>

        {activeLayer && (
          <div className="cs-port-inspector" role="status" aria-live="polite">
            <div className="cs-port-inspector-head">
              <span className="tabular-nums-mono">{activeLayer.path}</span>
              <h3>{activeLayer.title}</h3>
            </div>
            <p className="cs-port-inspector-desc">{activeLayer.description}</p>

            <ul className="cs-port-files tabular-nums-mono">
              {activeLayer.examples.map((file) => (
                <li key={file}>{file}</li>
              ))}
            </ul>

            <div className="cs-port-tokens">
              <span className="cs-port-tokens-label tabular-nums-mono">
                {copy.liveTokensLabel}
              </span>
              <div className="cs-token-strip">
                {liveSwatches.map((swatch) => (
                  <div key={swatch.token} className="cs-token-chip tabular-nums-mono">
                    <span
                      className="cs-token-dot"
                      style={{ backgroundColor: `var(${swatch.token})` }}
                      aria-hidden="true"
                    />
                    <span>{swatch.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. Compact Verified Module / Portal / Controller Inspector (HMS, BSMS, SIMS)
 * ============================================================================ */
function ModuleInspectorExperience({ projectId, copy }) {
  const modules = copy.modules ?? [];
  const [selectedId, setSelectedId] = useState(modules[0]?.id ?? "");
  const active = modules.find((item) => item.id === selectedId) ?? modules[0];

  const IconComponent =
    projectId === "bsms"
      ? Server
      : projectId === "sims"
        ? ShieldCheck
        : Layers;

  return (
    <div className="cs-exp cs-exp--archive" data-archive={projectId}>
      <div className="cs-exp-bar">
        <span className="cs-exp-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBanner}
        </span>
        <span className="cs-exp-footnote tabular-nums-mono">
          {copy.verifiedTag}
        </span>
      </div>

      <div className="cs-mod-layout">
        <div
          className="cs-mod-tabs"
          role="tablist"
          aria-label={copy.selectorAria}
        >
          {modules.map((mod, idx) => (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={active?.id === mod.id}
              className="cs-mod-tab"
              onClick={() => setSelectedId(mod.id)}
            >
              <span className="cs-mod-tab-code tabular-nums-mono">
                0{idx + 1} · {mod.tag}
              </span>
              <strong>{mod.label}</strong>
            </button>
          ))}
        </div>

        {active && (
          <div className="cs-mod-detail" role="tabpanel">
            <div className="cs-mod-detail-head">
              <span className="cs-mod-icon" aria-hidden="true">
                <IconComponent size={16} />
              </span>
              <div>
                <p className="cs-mod-detail-tag tabular-nums-mono">{active.routeOrLayer}</p>
                <h3 className="cs-mod-detail-title">{active.heading}</h3>
              </div>
            </div>
            <p className="cs-mod-detail-summary">{active.summary}</p>
            <ul className="cs-mod-points">
              {active.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
