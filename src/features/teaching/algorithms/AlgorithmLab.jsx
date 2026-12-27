import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Pause, Play, RefreshCw, RotateCcw, StepBack, StepForward } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { formatTemplate } from "@/content";
import {
  SORTING_ALGORITHMS,
  buildSampleDataset,
  runSortingAlgorithm,
} from "./sortingAlgorithms";
import {
  SEARCH_ALGORITHMS,
  runSearchAlgorithm,
} from "./searchAlgorithms";

const ALGO_LIST = ["bubble", "insertion", "selection", "linear", "binary"];
const DATA_PRESETS = ["balanced", "nearlySorted", "reversed", "duplicates"];
const SPEEDS = [
  { id: 0.5, label: "0.5×" },
  { id: 1, label: "1×" },
  { id: 2, label: "2×" },
];

export default function AlgorithmLab({ copy, persisted, onPersist }) {
  const uid = useId();
  const rootRef = useRef(null);
  const { isActive } = useAnimationVisibility(rootRef);
  const { reducedMotion } = useAdaptiveMotion();

  const [algoId, setAlgoId] = useState(() => persisted?.algoId ?? "bubble");
  const [dataPreset, setDataPreset] = useState(() => persisted?.dataPreset ?? "balanced");
  const [seed, setSeed] = useState(() => persisted?.seed ?? 1);
  const [speed, setSpeed] = useState(() => persisted?.speed ?? 1);
  const [targetChoice, setTargetChoice] = useState(() => persisted?.targetChoice ?? "present");
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const isSearching = algoId === "linear" || algoId === "binary";
  const algoMeta = isSearching ? SEARCH_ALGORITHMS[algoId] : SORTING_ALGORITHMS[algoId];

  const baseArray = useMemo(() => buildSampleDataset(dataPreset, 9, seed), [dataPreset, seed]);
  const targetOptions = useMemo(() => {
    const unique = Array.from(new Set(baseArray));
    return unique.slice(0, 6);
  }, [baseArray]);

  const effectiveTarget = useMemo(() => {
    if (targetChoice === "missing") return 99;
    if (typeof targetChoice === "number" && baseArray.includes(targetChoice)) {
      return targetChoice;
    }
    return baseArray[Math.floor(baseArray.length * 0.65)] ?? 42;
  }, [targetChoice, baseArray]);

  const execution = useMemo(() => {
    if (isSearching) {
      return runSearchAlgorithm(algoId, baseArray, effectiveTarget);
    }
    return runSortingAlgorithm(algoId, baseArray);
  }, [algoId, isSearching, baseArray, effectiveTarget]);

  const safeStepIdx = Math.min(stepIdx, execution.steps.length - 1);
  const currentStep = execution.steps[safeStepIdx] ?? execution.steps[0];
  const maxVal = useMemo(
    () => Math.max(10, ...currentStep.array.map((v) => Math.abs(v))),
    [currentStep.array]
  );

  useEffect(() => {
    onPersist?.({ algoId, dataPreset, seed, speed, targetChoice });
  }, [algoId, dataPreset, seed, speed, targetChoice, onPersist]);

  useEffect(() => {
    if (!isPlaying || !isActive || reducedMotion) return undefined;
    if (safeStepIdx >= execution.steps.length - 1) return undefined;

    const ms = Math.max(90, Math.round(420 / speed));
    const timer = window.setTimeout(() => {
      const next = safeStepIdx + 1;
      setStepIdx(next);
      if (next >= execution.steps.length - 1) {
        setIsPlaying(false);
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isActive, reducedMotion, safeStepIdx, execution.steps.length, speed]);

  function resetPlayback() {
    setIsPlaying(false);
    setStepIdx(0);
  }

  function handleSelectAlgo(nextAlgo) {
    setAlgoId(nextAlgo);
    resetPlayback();
  }

  function handleSelectPreset(nextPreset) {
    setDataPreset(nextPreset);
    resetPlayback();
  }

  function handleRegenerate() {
    setDataPreset("balanced");
    setSeed((s) => s + 1);
    resetPlayback();
  }

  function handleTogglePlay() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (reducedMotion) {
      setStepIdx(execution.steps.length - 1);
      setIsPlaying(false);
      return;
    }
    setStepIdx(safeStepIdx >= execution.steps.length - 1 ? 0 : safeStepIdx);
    setIsPlaying(true);
  }

  const noteText = formatTemplate(
    copy.notes[currentStep.noteKey] ?? copy.notes.ready,
    currentStep.noteParams ?? {}
  );

  const rangeLabel = currentStep.searchRange
    ? `[${currentStep.searchRange[0]}..${currentStep.searchRange[1]}]`
    : "—";

  const isFound = isSearching && currentStep.foundIndex !== null && currentStep.foundIndex >= 0;
  const isNotFound = isSearching && currentStep.foundIndex === -1;

  return (
    <div ref={rootRef} className="alg-workspace">
      {/* Algorithm selector */}
      <div className="alg-selector-row" role="group" aria-label={copy.groupSorting}>
        {ALGO_LIST.map((id) => (
          <button
            key={id}
            type="button"
            className="cc-preset-btn"
            aria-pressed={algoId === id}
            onClick={() => handleSelectAlgo(id)}
          >
            {copy.names[id]}
          </button>
        ))}
      </div>

      <p className="alg-desc">
        {copy.descriptions[algoId]}
        {algoId === "binary" && (
          <span className="alg-req-pill tabular-nums-mono">{copy.sortedRequirement}</span>
        )}
      </p>

      {algoId === "binary" && execution.wasAutoSorted && (
        <p className="alg-autosort-note">{copy.autoSortedNotice}</p>
      )}

      <div className="alg-layout">
        {/* Left: Visualization + Controls */}
        <div className="alg-stage-col">
          {/* Array bars / cells */}
          <div className="alg-bars-stage" aria-label={copy.names[algoId]}>
            {currentStep.array.map((val, idx) => {
              const isComparing = isSearching
                ? currentStep.inspecting === idx
                : currentStep.comparing?.includes(idx);
              const isSwapping =
                !isSearching &&
                (currentStep.swapping?.includes(idx) || currentStep.writing?.includes(idx));
              const isMarker = isSearching
                ? currentStep.mid === idx
                : currentStep.minIndex === idx || currentStep.keyIndex === idx;
              const isDone = isSearching
                ? currentStep.foundIndex === idx
                : currentStep.sorted?.includes(idx);
              const isEliminated = isSearching && currentStep.eliminated?.includes(idx);
              const isLow = isSearching && currentStep.searchRange?.[0] === idx;
              const isHigh = isSearching && currentStep.searchRange?.[1] === idx;

              let state = "default";
              let badge = "";
              if (isDone) {
                state = "done";
                badge = "✓";
              } else if (isSwapping) {
                state = "swap";
                badge = "S";
              } else if (isComparing) {
                state = "compare";
                badge = "C";
              } else if (isMarker) {
                state = "marker";
                badge = "M";
              } else if (isEliminated) {
                state = "dim";
              }

              const heightPct = Math.max(18, Math.round((Math.abs(val) / maxVal) * 100));

              return (
                <div key={idx} className="alg-bar-col" data-state={state}>
                  <span className="alg-bar-badge tabular-nums-mono" aria-hidden="true">
                    {badge || (isLow && isHigh ? "L/H" : isLow ? "L" : isHigh ? "H" : "")}
                  </span>
                  <div className="alg-bar-track">
                    <div className="alg-bar-fill" style={{ height: `${heightPct}%` }}>
                      <span className="alg-bar-val tabular-nums-mono">{val}</span>
                    </div>
                  </div>
                  <span className="alg-bar-idx tabular-nums-mono">{idx}</span>
                </div>
              );
            })}
          </div>

          {/* Accessible non-color legend */}
          <div className="alg-legend tabular-nums-mono">
            <span data-state="compare">{copy.legend.compare}</span>
            <span data-state="swap">{copy.legend.swap}</span>
            <span data-state="marker">{copy.legend.marker}</span>
            <span data-state="done">{copy.legend.done}</span>
          </div>

          {/* Dataset & target options */}
          <div className="alg-config-row">
            <div className="alg-config-group" role="group" aria-label={copy.dataPresetLabel}>
              {DATA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="cc-mini-chip"
                  aria-pressed={dataPreset === preset}
                  onClick={() => handleSelectPreset(preset)}
                >
                  {copy.dataPresets[preset]}
                </button>
              ))}
            </div>

            {isSearching && (
              <label className="alg-target-select tabular-nums-mono" htmlFor={`${uid}-target`}>
                <span>{copy.targetLabel}</span>
                <select
                  id={`${uid}-target`}
                  value={targetChoice === "missing" ? "missing" : String(effectiveTarget)}
                  onChange={(e) => {
                    const raw = e.target.value;
                    setTargetChoice(raw === "missing" ? "missing" : Number(raw));
                    resetPlayback();
                  }}
                >
                  {targetOptions.map((val) => (
                    <option key={val} value={String(val)}>
                      {val}
                    </option>
                  ))}
                  <option value="missing">{copy.targetMissingOption}</option>
                </select>
              </label>
            )}

            <div className="alg-config-group" role="group" aria-label={copy.speedLabel}>
              {SPEEDS.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  className="cc-mini-chip tabular-nums-mono"
                  aria-pressed={speed === sp.id}
                  onClick={() => setSpeed(sp.id)}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Playback controls */}
          <div className="vp-action-bar">
            <button type="button" className="teach-btn teach-btn--primary" onClick={handleTogglePlay}>
              {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              <span>
                {isPlaying
                  ? copy.actions.pause
                  : safeStepIdx > 0 && safeStepIdx < execution.steps.length - 1
                    ? copy.actions.resume
                    : copy.actions.run}
              </span>
            </button>

            <button
              type="button"
              className="teach-btn teach-btn--secondary"
              disabled={safeStepIdx <= 0}
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((prev) => Math.max(0, prev - 1));
              }}
            >
              <StepBack size={16} aria-hidden="true" />
              <span>{copy.actions.stepBack}</span>
            </button>

            <button
              type="button"
              className="teach-btn teach-btn--secondary"
              disabled={safeStepIdx >= execution.steps.length - 1}
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((prev) => Math.min(execution.steps.length - 1, prev + 1));
              }}
            >
              <StepForward size={16} aria-hidden="true" />
              <span>{copy.actions.stepForward}</span>
            </button>

            <button type="button" className="teach-btn teach-btn--ghost" onClick={resetPlayback}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{copy.actions.reset}</span>
            </button>

            <button type="button" className="teach-btn teach-btn--outline" onClick={handleRegenerate}>
              <RefreshCw size={15} aria-hidden="true" />
              <span>{copy.actions.regenerate}</span>
            </button>
          </div>
        </div>

        {/* Right: Synchronized Pseudocode, Live Counters & Complexity */}
        <div className="alg-meta-col">
          <pre className="cc-code-pre tabular-nums-mono" aria-label={copy.names[algoId]}>
            <code>
              {algoMeta.pseudocode.map((line, i) => (
                <span
                  key={i}
                  className="cc-code-line"
                  data-active={currentStep.activeLine === i ? "true" : "false"}
                >
                  <span className="cc-code-ln" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="cc-code-text">{line}</span>
                </span>
              ))}
            </code>
          </pre>

          <dl className="alg-stats-grid tabular-nums-mono">
            <div>
              <dt>{copy.stats.step}</dt>
              <dd>
                {safeStepIdx}/{Math.max(0, execution.steps.length - 1)}
              </dd>
            </div>
            <div>
              <dt>{copy.stats.comparisons}</dt>
              <dd>{currentStep.stats.comparisons}</dd>
            </div>
            {isSearching ? (
              <div>
                <dt>{copy.stats.interval}</dt>
                <dd>{rangeLabel}</dd>
              </div>
            ) : (
              <>
                <div>
                  <dt>{copy.stats.swaps}</dt>
                  <dd>{currentStep.stats.swaps}</dd>
                </div>
                <div>
                  <dt>{copy.stats.writes}</dt>
                  <dd>{currentStep.stats.writes}</dd>
                </div>
              </>
            )}
          </dl>

          <div className="alg-complexity-box">
            <h4 className="vp-subhead tabular-nums-mono">{copy.complexityTitle}</h4>
            <dl className="alg-complexity-grid tabular-nums-mono">
              <div>
                <dt>{copy.complexityLabels.best}</dt>
                <dd>{algoMeta.complexity.best}</dd>
              </div>
              <div>
                <dt>{copy.complexityLabels.average}</dt>
                <dd>{algoMeta.complexity.average}</dd>
              </div>
              <div>
                <dt>{copy.complexityLabels.worst}</dt>
                <dd>{algoMeta.complexity.worst}</dd>
              </div>
              <div>
                <dt>{copy.complexityLabels.space}</dt>
                <dd>{algoMeta.complexity.space}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div
        className="lab-feedback-bar"
        data-tone={isFound || currentStep.noteKey === "done" ? "success" : isNotFound ? "warning" : "info"}
        role="status"
        aria-live="polite"
      >
        {noteText}
      </div>
    </div>
  );
}
