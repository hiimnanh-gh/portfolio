import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ChevronRight,
  CornerUpLeft,
  CornerUpRight,
  OctagonX,
  Pause,
  Play,
  Plus,
  Repeat,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  StepForward,
  Trash2,
} from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { formatTemplate } from "@/content";
import {
  MAX_COMMANDS,
  MAX_REPEAT_COUNT,
  MIN_REPEAT_COUNT,
  VALID_REPEAT_ACTIONS,
  VISUAL_LEVELS,
  executeVisualProgram,
  getLevelById,
} from "./programExecutor";

const PALETTE_COMMANDS = [
  { type: "move", icon: ArrowRight, tone: "motion" },
  { type: "turnLeft", icon: CornerUpLeft, tone: "turn" },
  { type: "turnRight", icon: CornerUpRight, tone: "turn" },
  { type: "repeat", icon: Repeat, tone: "loop" },
  { type: "ifWallTurnRight", icon: ShieldAlert, tone: "logic" },
  { type: "stop", icon: OctagonX, tone: "control" },
];

const DIR_ANGLES = [0, 90, 180, -90];

function cloneProgram(list, prefix = "cmd") {
  return list.map((item, idx) => ({ ...item, id: `${prefix}-${idx}-${item.type}` }));
}

export default function BlockWorkspace({ copy, persisted, onPersist }) {
  const rootRef = useRef(null);
  const { isActive } = useAnimationVisibility(rootRef);
  const { reducedMotion } = useAdaptiveMotion();
  const idCounterRef = useRef(100);

  const [levelId, setLevelId] = useState(() => persisted?.levelId ?? VISUAL_LEVELS[0].id);
  const [commands, setCommands] = useState(() =>
    persisted?.commands ?? cloneProgram(getLevelById(persisted?.levelId ?? VISUAL_LEVELS[0].id).starterProgram, "init")
  );
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);

  const level = useMemo(() => getLevelById(levelId), [levelId]);
  const trace = useMemo(() => executeVisualProgram(level, commands), [level, commands]);
  const safeFrameIndex = Math.min(frameIndex, trace.frames.length - 1);
  const activeFrame = trace.frames[safeFrameIndex] ?? trace.frames[0];
  const wallSet = useMemo(() => new Set(level.walls.map(([x, y]) => `${x},${y}`)), [level.walls]);

  useEffect(() => {
    onPersist?.({ levelId, commands });
  }, [levelId, commands, onPersist]);

  useEffect(() => {
    if (!isPlaying || !isActive || reducedMotion) return undefined;
    if (safeFrameIndex >= trace.frames.length - 1) return undefined;

    const timer = window.setTimeout(() => {
      const next = safeFrameIndex + 1;
      setFrameIndex(next);
      if (next >= trace.frames.length - 1) {
        setIsPlaying(false);
      }
    }, 360);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isActive, reducedMotion, safeFrameIndex, trace.frames.length]);

  function stopAndResetCursor() {
    setIsPlaying(false);
    setFrameIndex(0);
  }

  function selectLevel(nextId) {
    const nextLvl = getLevelById(nextId);
    setLevelId(nextLvl.id);
    setCommands(cloneProgram(nextLvl.starterProgram, nextLvl.id));
    stopAndResetCursor();
  }

  function addCommand(type) {
    if (commands.length >= MAX_COMMANDS) return;
    idCounterRef.current += 1;
    const item =
      type === "repeat"
        ? { id: `u-${idCounterRef.current}`, type: "repeat", count: 3, action: "move" }
        : { id: `u-${idCounterRef.current}`, type };
    setCommands((prev) => [...prev, item]);
    stopAndResetCursor();
  }

  function removeCommand(index) {
    setCommands((prev) => prev.filter((_, idx) => idx !== index));
    stopAndResetCursor();
  }

  function moveCommand(fromIdx, toIdx) {
    if (toIdx < 0 || toIdx >= commands.length || fromIdx === toIdx) return;
    setCommands((prev) => {
      const copyList = [...prev];
      const [item] = copyList.splice(fromIdx, 1);
      copyList.splice(toIdx, 0, item);
      return copyList;
    });
    stopAndResetCursor();
  }

  function updateRepeat(index, patch) {
    setCommands((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
    stopAndResetCursor();
  }

  function handleRun() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (commands.length === 0) {
      setFrameIndex(0);
      return;
    }
    if (reducedMotion) {
      setFrameIndex(trace.frames.length - 1);
      setIsPlaying(false);
      return;
    }
    setFrameIndex(safeFrameIndex >= trace.frames.length - 1 ? 0 : safeFrameIndex);
    setIsPlaying(true);
  }

  function handleStep() {
    setIsPlaying(false);
    if (trace.frames.length <= 1) return;
    setFrameIndex((prev) => (prev >= trace.frames.length - 1 ? 1 : prev + 1));
  }

  function handleLoadSuggested() {
    setCommands(cloneProgram(level.suggestedProgram, `sol-${level.id}`));
    stopAndResetCursor();
  }

  function handleResetWorkspace() {
    setCommands(cloneProgram(level.starterProgram, `rst-${level.id}`));
    stopAndResetCursor();
  }

  const levelIndex = VISUAL_LEVELS.findIndex((l) => l.id === level.id);
  const nextLevel = VISUAL_LEVELS[(levelIndex + 1) % VISUAL_LEVELS.length];
  const levelCopy = copy.levels[level.id];

  const feedbackKey = commands.length === 0 ? "empty" : activeFrame.feedbackKey;
  const feedbackText = formatTemplate(copy.feedback[feedbackKey] ?? copy.feedback.ready, {
    steps: trace.stepCount,
    commands: commands.length,
  });

  const isError =
    activeFrame.outcome === "wall" ||
    activeFrame.outcome === "boundary" ||
    activeFrame.outcome === "invalid" ||
    activeFrame.outcome === "step_limit";
  const isSuccess = activeFrame.outcome === "success";

  // SVG Grid geometry
  const cell = 54;
  const pad = 18;
  const svgW = level.cols * cell + pad * 2;
  const svgH = level.rows * cell + pad * 2;
  const centerOf = (gx, gy) => [pad + gx * cell + cell * 0.5, pad + gy * cell + cell * 0.5];
  const pathPoints = activeFrame.path.map(([px, py]) => centerOf(px, py).join(",")).join(" ");
  const [rx, ry] = centerOf(activeFrame.x, activeFrame.y);
  const [gx, gy] = centerOf(level.goal.x, level.goal.y);

  return (
    <div ref={rootRef} className="vp-workspace">
      {/* Level selector */}
      <div className="vp-level-bar">
        <div className="vp-level-pills" role="group" aria-label={copy.levelLabel}>
          {VISUAL_LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              className="cc-mini-chip"
              aria-pressed={lvl.id === level.id}
              onClick={() => selectLevel(lvl.id)}
            >
              {copy.levels[lvl.id].title}
            </button>
          ))}
        </div>
        <p className="vp-level-hint">{levelCopy.hint}</p>
      </div>

      <div className="vp-grid-layout">
        {/* Left: Command palette + editable sequence */}
        <div className="vp-builder">
          <div className="vp-palette">
            <h4 className="vp-subhead tabular-nums-mono">{copy.paletteHeading}</h4>
            <div className="vp-palette-btns">
              {PALETTE_COMMANDS.map(({ type, icon: Icon, tone }) => (
                <button
                  key={type}
                  type="button"
                  className="vp-palette-block"
                  data-tone={tone}
                  disabled={commands.length >= MAX_COMMANDS}
                  onClick={() => addCommand(type)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{copy.commands[type]}</span>
                  <Plus size={14} className="vp-block-plus" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <div className="vp-sequence">
            <div className="vp-seq-head">
              <h4 className="vp-subhead tabular-nums-mono">
                {formatTemplate(copy.sequenceHeading, {
                  count: commands.length,
                  max: MAX_COMMANDS,
                })}
              </h4>
              <button
                type="button"
                className="vp-text-action"
                onClick={handleLoadSuggested}
              >
                <Sparkles size={14} aria-hidden="true" />
                <span>{copy.actions.loadExample}</span>
              </button>
            </div>

            {commands.length === 0 ? (
              <p className="vp-empty-msg">{copy.emptySequence}</p>
            ) : (
              <ol className="vp-seq-list">
                {commands.map((cmd, idx) => {
                  const isCurrent = activeFrame.commandId === cmd.id;
                  const isErrCmd = activeFrame.errorCommandId === cmd.id;
                  return (
                    <li
                      key={cmd.id}
                      className="vp-seq-item"
                      data-active={isCurrent ? "true" : "false"}
                      data-error={isErrCmd ? "true" : "false"}
                      draggable
                      onDragStart={() => setDragIndex(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragIndex !== null) moveCommand(dragIndex, idx);
                        setDragIndex(null);
                      }}
                      onDragEnd={() => setDragIndex(null)}
                    >
                      <span className="vp-seq-idx tabular-nums-mono">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="vp-seq-body">
                        <span className="vp-seq-name">{copy.commands[cmd.type]}</span>
                        {cmd.type === "repeat" && (
                          <div className="vp-repeat-inputs">
                            <label className="vp-inline-select">
                              <span className="sr-only">{copy.repeatCountLabel}</span>
                              <select
                                value={cmd.count}
                                aria-label={copy.repeatCountLabel}
                                onChange={(e) =>
                                  updateRepeat(idx, {
                                    count: Math.max(
                                      MIN_REPEAT_COUNT,
                                      Math.min(MAX_REPEAT_COUNT, Number(e.target.value))
                                    ),
                                  })
                                }
                              >
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                  <option key={n} value={n}>
                                    {n}×
                                  </option>
                                ))}
                              </select>
                            </label>
                            <label className="vp-inline-select">
                              <span className="sr-only">{copy.repeatActionLabel}</span>
                              <select
                                value={cmd.action}
                                aria-label={copy.repeatActionLabel}
                                onChange={(e) => updateRepeat(idx, { action: e.target.value })}
                              >
                                {VALID_REPEAT_ACTIONS.map((act) => (
                                  <option key={act} value={act}>
                                    {copy.commands[act]}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </div>
                        )}
                      </div>

                      <div className="vp-seq-controls">
                        <button
                          type="button"
                          className="vp-icon-btn"
                          disabled={idx === 0}
                          onClick={() => moveCommand(idx, idx - 1)}
                          aria-label={copy.moveUpAria}
                          title={copy.moveUpAria}
                        >
                          <ArrowUp size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="vp-icon-btn"
                          disabled={idx === commands.length - 1}
                          onClick={() => moveCommand(idx, idx + 1)}
                          aria-label={copy.moveDownAria}
                          title={copy.moveDownAria}
                        >
                          <ArrowDown size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="vp-icon-btn vp-icon-btn--danger"
                          onClick={() => removeCommand(idx)}
                          aria-label={copy.removeAria}
                          title={copy.removeAria}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>

        {/* Right: Original Geometric Grid Explorer */}
        <div className="vp-stage-panel">
          <div className="vp-stage-head tabular-nums-mono">
            <span>
              {formatTemplate(copy.stepBadge, {
                step: activeFrame.step,
                total: Math.max(0, trace.frames.length - 1),
              })}
            </span>
            <span>
              {formatTemplate(copy.commandCountBadge, { count: commands.length })}
            </span>
          </div>

          <svg
            className="vp-grid-svg"
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={formatTemplate(copy.gridAria, {
              cols: level.cols,
              rows: level.rows,
              x: activeFrame.x,
              y: activeFrame.y,
            })}
          >
            {/* Grid tiles */}
            {Array.from({ length: level.rows }, (_, row) =>
              Array.from({ length: level.cols }, (_, col) => {
                const blocked = wallSet.has(`${col},${row}`);
                const isGoal = col === level.goal.x && row === level.goal.y;
                const isStart = col === level.start.x && row === level.start.y;
                return (
                  <g key={`${col}-${row}`}>
                    <rect
                      x={pad + col * cell + 2}
                      y={pad + row * cell + 2}
                      width={cell - 4}
                      height={cell - 4}
                      rx="6"
                      className={
                        blocked
                          ? "vp-cell vp-cell--wall"
                          : isGoal
                            ? "vp-cell vp-cell--goal"
                            : isStart
                              ? "vp-cell vp-cell--start"
                              : "vp-cell"
                      }
                    />
                    {blocked && (
                      <path
                        d={`M ${pad + col * cell + 12} ${pad + row * cell + 12} L ${pad + (col + 1) * cell - 12} ${pad + (row + 1) * cell - 12} M ${pad + (col + 1) * cell - 12} ${pad + row * cell + 12} L ${pad + col * cell + 12} ${pad + (row + 1) * cell - 12}`}
                        className="vp-wall-cross"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              })
            )}

            {/* Traversed path */}
            {activeFrame.path.length > 1 && (
              <polyline
                points={pathPoints}
                fill="none"
                className="vp-path-line"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Target Beacon */}
            <g transform={`translate(${gx}, ${gy})`}>
              <circle r="13" className="vp-goal-ring" fill="none" strokeWidth="2" strokeDasharray="3 3" />
              <polygon points="0,-7 6,0 0,7 -6,0" className="vp-goal-core" />
            </g>

            {/* Original NA Explorer Bot */}
            <g transform={`translate(${rx}, ${ry}) rotate(${DIR_ANGLES[activeFrame.dir]})`} className="vp-bot">
              <rect x="-15" y="-12" width="28" height="24" rx="7" className="vp-bot-body" />
              <polygon points="17,0 7,-7 7,7" className="vp-bot-nose" />
              <circle cx="-2" cy="0" r="3.5" className="vp-bot-eye" />
            </g>
          </svg>

          <div className="vp-action-bar">
            <button
              type="button"
              className="teach-btn teach-btn--primary"
              onClick={handleRun}
              disabled={commands.length === 0}
            >
              {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              <span>{isPlaying ? copy.actions.pause : copy.actions.run}</span>
            </button>

            <button
              type="button"
              className="teach-btn teach-btn--secondary"
              onClick={handleStep}
              disabled={commands.length === 0}
            >
              <StepForward size={16} aria-hidden="true" />
              <span>{copy.actions.step}</span>
            </button>

            <button
              type="button"
              className="teach-btn teach-btn--ghost"
              onClick={handleResetWorkspace}
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>{copy.actions.reset}</span>
            </button>

            {isSuccess && (
              <button
                type="button"
                className="teach-btn teach-btn--outline"
                onClick={() => selectLevel(nextLevel.id)}
              >
                <span>{copy.actions.nextLevel}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live educational feedback */}
      <div
        className="lab-feedback-bar"
        data-tone={isSuccess ? "success" : isError ? "danger" : "info"}
        role="status"
        aria-live="polite"
      >
        {feedbackText}
      </div>
    </div>
  );
}
