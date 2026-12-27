import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Plus, RotateCcw, Trash2 } from "lucide-react";
import { formatTemplate } from "@/content";
import {
  AI_PRESET_DATASETS,
  ALLOWED_K_VALUES,
  MAX_AI_SAMPLES,
  addSamplePoint,
  clampCoord,
  classifyNearestNeighbors,
} from "./nearestNeighbors";

const MODES = ["query", "addA", "addB"];

export default function ClassificationLab({ copy, persisted, onPersist }) {
  const svgRef = useRef(null);
  const [presetId, setPresetId] = useState(() => persisted?.presetId ?? "clusters");
  const [samples, setSamples] = useState(
    () => persisted?.samples ?? AI_PRESET_DATASETS.clusters.samples.map((p) => ({ ...p }))
  );
  const [query, setQuery] = useState(() => persisted?.query ?? { ...AI_PRESET_DATASETS.clusters.query });
  const [k, setK] = useState(() => persisted?.k ?? 3);
  const [mode, setMode] = useState("query");

  useEffect(() => {
    onPersist?.({ presetId, samples, query, k });
  }, [presetId, samples, query, k, onPersist]);

  const result = useMemo(() => classifyNearestNeighbors(samples, query, k), [samples, query, k]);
  const neighborIds = useMemo(() => new Set(result.neighbors.map((n) => n.id)), [result.neighbors]);

  function loadPreset(id) {
    const data = AI_PRESET_DATASETS[id] ?? AI_PRESET_DATASETS.clusters;
    setPresetId(data.id);
    setSamples(data.samples.map((p) => ({ ...p })));
    setQuery({ ...data.query });
  }

  function handleFieldClick(event) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = clampCoord(((event.clientX - rect.left) / rect.width) * 100, 50);
    const ny = clampCoord(((event.clientY - rect.top) / rect.height) * 100, 50);

    if (mode === "addA") {
      setSamples((prev) => addSamplePoint(prev, { x: nx, y: ny, label: "A" }));
    } else if (mode === "addB") {
      setSamples((prev) => addSamplePoint(prev, { x: nx, y: ny, label: "B" }));
    } else {
      setQuery({ x: nx, y: ny });
    }
  }

  function nudgeQuery(dx, dy) {
    setQuery((prev) => ({
      x: clampCoord(prev.x + dx, prev.x),
      y: clampCoord(prev.y + dy, prev.y),
    }));
  }

  function addQuickSample(label) {
    const slotsA = [
      { x: 14, y: 24 },
      { x: 34, y: 16 },
      { x: 40, y: 48 },
      { x: 16, y: 54 },
      { x: 44, y: 28 },
    ];
    const slotsB = [
      { x: 86, y: 74 },
      { x: 70, y: 84 },
      { x: 58, y: 62 },
      { x: 84, y: 44 },
      { x: 62, y: 86 },
    ];
    const pool = label === "A" ? slotsA : slotsB;
    const pick = pool[samples.length % pool.length];
    setSamples((prev) => addSamplePoint(prev, { ...pick, label }));
  }

  const predictionLabel =
    result.prediction === "A"
      ? copy.predictionA
      : result.prediction === "B"
        ? copy.predictionB
        : result.prediction === "tie"
          ? copy.predictionTie
          : copy.predictionNone;

  // SVG viewport: 0..320 mapped from 0..100 coordinates
  const toPx = (c) => (c / 100) * 320;
  const qx = toPx(result.query.x);
  const qy = toPx(result.query.y);
  const ringR = toPx(result.radius);

  return (
    <div className="ai-workspace">
      <div className="ai-intro-strip">
        <p className="ai-intro-lead">{copy.intro}</p>
        <p className="ai-method-note">{copy.methodNote}</p>
      </div>

      {/* Controls top bar */}
      <div className="ai-toolbar">
        <div className="ai-group" role="group" aria-label={copy.modeLabel}>
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              className="cc-mini-chip"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {copy.modes[m]}
            </button>
          ))}
        </div>

        <div className="ai-group" role="group" aria-label={copy.kLabel}>
          <span className="ai-group-label tabular-nums-mono">{copy.kLabel}</span>
          {ALLOWED_K_VALUES.map((val) => (
            <button
              key={val}
              type="button"
              className="cc-mini-chip tabular-nums-mono"
              aria-pressed={k === val}
              onClick={() => setK(val)}
            >
              k = {val}
            </button>
          ))}
        </div>

        <div className="ai-group" role="group" aria-label={copy.datasetLabel}>
          {Object.keys(AI_PRESET_DATASETS).map((pid) => (
            <button
              key={pid}
              type="button"
              className="cc-mini-chip"
              aria-pressed={presetId === pid}
              onClick={() => loadPreset(pid)}
            >
              {copy.datasets[pid]}
            </button>
          ))}
        </div>
      </div>

      <div className="ai-layout">
        {/* Left: 2D Synthetic Coordinate Field */}
        <div className="ai-plot-col">
          <div className="cc-panel-bar">
            <span className="cc-panel-kicker tabular-nums-mono">
              Q ({result.query.x}, {result.query.y})
            </span>
            <span className="tabular-nums-mono ai-sample-count">
              {formatTemplate(copy.samplesCounter, {
                total: result.counts.total,
                max: MAX_AI_SAMPLES,
              })}
            </span>
          </div>

          <svg
            ref={svgRef}
            className="ai-svg"
            viewBox="0 0 320 320"
            role="img"
            aria-label={formatTemplate(copy.plotAria, {
              total: result.counts.total,
              x: result.query.x,
              y: result.query.y,
              prediction: predictionLabel,
            })}
            onClick={handleFieldClick}
          >
            {/* Coordinate grid */}
            {[20, 40, 60, 80].map((v) => {
              const p = toPx(v);
              return (
                <g key={v}>
                  <line x1={p} y1="0" x2={p} y2="320" className="ai-grid-line" />
                  <line x1="0" y1={p} x2="320" y2={p} className="ai-grid-line" />
                </g>
              );
            })}

            {/* Enclosing radius of k nearest neighbors */}
            {result.effectiveK > 0 && ringR > 1 && (
              <circle
                cx={qx}
                cy={qy}
                r={ringR}
                className="ai-neighbor-ring"
                fill="none"
                strokeDasharray="4 4"
              />
            )}

            {/* Vector lines connecting query to its k nearest neighbors */}
            {result.neighbors.map((nb) => (
              <line
                key={`line-${nb.id}`}
                x1={qx}
                y1={qy}
                x2={toPx(nb.x)}
                y2={toPx(nb.y)}
                className={`ai-neighbor-link ai-neighbor-link--${nb.label.toLowerCase()}`}
                strokeWidth="1.8"
                strokeDasharray="3 3"
              />
            ))}

            {/* Sample points: Distinct shapes (Circle = A, Diamond = B) */}
            {samples.map((pt) => {
              const px = toPx(pt.x);
              const py = toPx(pt.y);
              const isNb = neighborIds.has(pt.id);
              if (pt.label === "A") {
                return (
                  <g key={pt.id} transform={`translate(${px}, ${py})`}>
                    {isNb && <circle r="11" className="ai-pt-halo ai-pt-halo--a" fill="none" />}
                    <circle r="6.5" className="ai-pt-a" />
                  </g>
                );
              }
              return (
                <g key={pt.id} transform={`translate(${px}, ${py})`}>
                  {isNb && <polygon points="0,-13 13,0 0,13 -13,0" className="ai-pt-halo ai-pt-halo--b" fill="none" />}
                  <polygon points="0,-8 8,0 0,8 -8,0" className="ai-pt-b" />
                </g>
              );
            })}

            {/* Query point reticle */}
            <g transform={`translate(${qx}, ${qy})`} className="ai-query-node">
              <circle r="11" className="ai-query-outer" fill="none" strokeWidth="2" />
              <circle r="4.2" className="ai-query-core" />
              <line x1="-15" y1="0" x2="-8" y2="0" strokeWidth="1.6" />
              <line x1="8" y1="0" x2="15" y2="0" strokeWidth="1.6" />
              <line x1="0" y1="-15" x2="0" y2="-8" strokeWidth="1.6" />
              <line x1="0" y1="8" x2="0" y2="15" strokeWidth="1.6" />
            </g>
          </svg>

          {/* Keyboard-accessible controls for moving Q & adding points without a mouse */}
          <div className="ai-kbd-controls">
            <div className="ai-nudge-group">
              <button type="button" className="vp-icon-btn" onClick={() => nudgeQuery(-8, 0)} aria-label={copy.actions.nudgeLeft} title={copy.actions.nudgeLeft}>
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <button type="button" className="vp-icon-btn" onClick={() => nudgeQuery(0, -8)} aria-label={copy.actions.nudgeUp} title={copy.actions.nudgeUp}>
                <ArrowUp size={15} aria-hidden="true" />
              </button>
              <button type="button" className="vp-icon-btn" onClick={() => nudgeQuery(0, 8)} aria-label={copy.actions.nudgeDown} title={copy.actions.nudgeDown}>
                <ArrowDown size={15} aria-hidden="true" />
              </button>
              <button type="button" className="vp-icon-btn" onClick={() => nudgeQuery(8, 0)} aria-label={copy.actions.nudgeRight} title={copy.actions.nudgeRight}>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="ai-quick-add">
              <button
                type="button"
                className="cc-mini-chip"
                disabled={samples.length >= MAX_AI_SAMPLES}
                onClick={() => addQuickSample("A")}
              >
                <Plus size={13} aria-hidden="true" />
                <span>{copy.actions.addQuickA}</span>
              </button>
              <button
                type="button"
                className="cc-mini-chip"
                disabled={samples.length >= MAX_AI_SAMPLES}
                onClick={() => addQuickSample("B")}
              >
                <Plus size={13} aria-hidden="true" />
                <span>{copy.actions.addQuickB}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Prediction, Voting Proportion, Nearest Neighbors & Equation */}
        <div className="ai-result-col">
          <div className="ai-prediction-card" data-pred={result.prediction}>
            <span className="vp-subhead tabular-nums-mono">{copy.predictionHeading}</span>
            <p className="ai-prediction-title" role="status" aria-live="polite">
              {predictionLabel}
            </p>

            {result.counts.total === 0 ? (
              <p className="ai-warning-msg">{copy.emptyNotice}</p>
            ) : result.insufficientSamples ? (
              <p className="ai-warning-msg">
                {formatTemplate(copy.insufficientNotice, {
                  total: result.counts.total,
                  requestedK: result.requestedK,
                  effectiveK: result.effectiveK,
                })}
              </p>
            ) : null}

            <div className="ai-votes">
              <p className="ai-votes-label tabular-nums-mono">
                {formatTemplate(copy.voteProportionLabel, { k: result.effectiveK })}
              </p>
              <div className="ai-vote-row">
                <span>{copy.groupA}</span>
                <div className="ai-vote-track">
                  <div
                    className="ai-vote-fill ai-vote-fill--a"
                    style={{ width: `${Math.round(result.voteRatio.A * 100)}%` }}
                  />
                </div>
                <span className="tabular-nums-mono">
                  {result.votes.A}/{result.effectiveK}
                </span>
              </div>
              <div className="ai-vote-row">
                <span>{copy.groupB}</span>
                <div className="ai-vote-track">
                  <div
                    className="ai-vote-fill ai-vote-fill--b"
                    style={{ width: `${Math.round(result.voteRatio.B * 100)}%` }}
                  />
                </div>
                <span className="tabular-nums-mono">
                  {result.votes.B}/{result.effectiveK}
                </span>
              </div>
            </div>
          </div>

          <div className="ai-neighbors-box">
            <h4 className="vp-subhead tabular-nums-mono">
              {formatTemplate(copy.neighborsHeading, { k: result.effectiveK })}
            </h4>
            {result.neighbors.length > 0 && (
              <ol className="ai-neighbors-list tabular-nums-mono">
                {result.neighbors.map((nb, idx) => (
                  <li key={nb.id} data-group={nb.label}>
                    <span>#{idx + 1}</span>
                    <span>{nb.label === "A" ? copy.groupA : copy.groupB}</span>
                    <span>({nb.x}, {nb.y})</span>
                    <span>d = {nb.distance}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="cc-equation-box">
            <div className="cc-equation-concept tabular-nums-mono">{copy.formulaTitle}</div>
            <div className="cc-equation-math">{copy.formulaExpr}</div>
            <p className="cc-equation-legend">{copy.formulaLegend}</p>
          </div>

          <div className="vp-action-bar">
            <button type="button" className="teach-btn teach-btn--ghost" onClick={() => loadPreset(presetId)}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>{copy.actions.reset}</span>
            </button>
            <button type="button" className="teach-btn teach-btn--outline" onClick={() => setSamples([])}>
              <Trash2 size={15} aria-hidden="true" />
              <span>{copy.actions.clear}</span>
            </button>
          </div>
        </div>
      </div>

      <p className="ai-privacy-foot tabular-nums-mono">{copy.privacyNote}</p>
    </div>
  );
}
