import { useId } from "react";
import { Download, Pause, Play, RotateCcw, Shuffle, StepForward } from "lucide-react";
import {
  CREATIVE_PRESETS,
  PALETTE_IDS,
  PARAM_BOUNDS,
} from "./drawingAlgorithms";

const SPEEDS = [
  { id: 0.5, label: "0.5×" },
  { id: 1, label: "1×" },
  { id: 2, label: "2×" },
];

function SliderField({ id, label, value, min, max, step, unit = "", disabled = false, onChange }) {
  const display = `${value}${unit}`;
  return (
    <div className="cc-slider-field" data-disabled={disabled ? "true" : "false"}>
      <div className="cc-slider-head">
        <label htmlFor={id} className="cc-slider-label">
          {label}
        </label>
        <output htmlFor={id} className="cc-slider-value tabular-nums-mono">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="teach-range"
      />
    </div>
  );
}

export default function DrawingControls({
  preset,
  params,
  paletteId,
  speed,
  seeded,
  isPlaying,
  isComplete,
  reducedMotion,
  copy,
  onSelectPreset,
  onParamChange,
  onPaletteChange,
  onSpeedChange,
  onToggleSeeded,
  onTogglePlay,
  onStep,
  onReset,
  onExportPng,
}) {
  const uid = useId();
  const bounds = PARAM_BOUNDS[preset];
  const primaryLabel = isPlaying
    ? copy.actions.pause
    : isComplete
      ? copy.actions.replay
      : copy.actions.run;

  return (
    <div className="cc-controls-shell">
      {/* Row 1: Preset selector */}
      <div className="cc-preset-row" role="group" aria-label={copy.presetLabel}>
        {CREATIVE_PRESETS.map((id) => (
          <button
            key={id}
            type="button"
            className="cc-preset-btn"
            aria-pressed={preset === id}
            onClick={() => onSelectPreset(id)}
          >
            {copy.presets[id].short}
          </button>
        ))}
      </div>

      {/* Row 2: Dynamic parameter sliders per preset */}
      <div className="cc-params-grid">
        {preset === "flower" && (
          <>
            <SliderField
              id={`${uid}-rep`}
              label={copy.controls.repetitions}
              value={params.repetitions}
              min={bounds.repetitions.min}
              max={bounds.repetitions.max}
              step={bounds.repetitions.step}
              onChange={(val) => onParamChange("repetitions", val)}
            />
            <SliderField
              id={`${uid}-ang`}
              label={copy.controls.angle}
              value={params.angle}
              min={bounds.angle.min}
              max={bounds.angle.max}
              step={bounds.angle.step}
              unit="°"
              disabled={params.fullCircle}
              onChange={(val) => onParamChange("angle", val)}
            />
            <SliderField
              id={`${uid}-size`}
              label={copy.controls.size}
              value={params.size}
              min={bounds.size.min}
              max={bounds.size.max}
              step={bounds.size.step}
              onChange={(val) => onParamChange("size", val)}
            />
            <div className="cc-inline-options">
              <button
                type="button"
                className="cc-toggle-chip"
                aria-pressed={params.fullCircle}
                onClick={() => onParamChange("fullCircle", !params.fullCircle)}
              >
                {copy.controls.fullCircle}
              </button>
              <div className="cc-motif-group" role="group" aria-label={copy.motifs.label}>
                {bounds.motif.options.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className="cc-mini-chip"
                    aria-pressed={params.motif === m}
                    onClick={() => onParamChange("motif", m)}
                  >
                    {copy.motifs[m]}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {preset === "spiral" && (
          <>
            <SliderField
              id={`${uid}-steps`}
              label={copy.controls.steps}
              value={params.steps}
              min={bounds.steps.min}
              max={bounds.steps.max}
              step={bounds.steps.step}
              onChange={(val) => onParamChange("steps", val)}
            />
            <SliderField
              id={`${uid}-ang`}
              label={copy.controls.angle}
              value={params.angle}
              min={bounds.angle.min}
              max={bounds.angle.max}
              step={bounds.angle.step}
              unit="°"
              onChange={(val) => onParamChange("angle", val)}
            />
            <SliderField
              id={`${uid}-growth`}
              label={copy.controls.growth}
              value={params.growth}
              min={bounds.growth.min}
              max={bounds.growth.max}
              step={bounds.growth.step}
              onChange={(val) => onParamChange("growth", val)}
            />
            <SliderField
              id={`${uid}-size`}
              label={copy.controls.size}
              value={params.size}
              min={bounds.size.min}
              max={bounds.size.max}
              step={bounds.size.step}
              onChange={(val) => onParamChange("size", val)}
            />
          </>
        )}

        {preset === "polygon" && (
          <>
            <SliderField
              id={`${uid}-sides`}
              label={copy.controls.sides}
              value={params.sides}
              min={bounds.sides.min}
              max={bounds.sides.max}
              step={bounds.sides.step}
              onChange={(val) => onParamChange("sides", val)}
            />
            <SliderField
              id={`${uid}-rep`}
              label={copy.controls.repetitions}
              value={params.repetitions}
              min={bounds.repetitions.min}
              max={bounds.repetitions.max}
              step={bounds.repetitions.step}
              onChange={(val) => onParamChange("repetitions", val)}
            />
            <SliderField
              id={`${uid}-rot`}
              label={copy.controls.rotation}
              value={params.rotation}
              min={bounds.rotation.min}
              max={bounds.rotation.max}
              step={bounds.rotation.step}
              unit="°"
              onChange={(val) => onParamChange("rotation", val)}
            />
            <SliderField
              id={`${uid}-size`}
              label={copy.controls.size}
              value={params.size}
              min={bounds.size.min}
              max={bounds.size.max}
              step={bounds.size.step}
              onChange={(val) => onParamChange("size", val)}
            />
          </>
        )}

        {preset === "tree" && (
          <>
            <SliderField
              id={`${uid}-depth`}
              label={copy.controls.depth}
              value={params.depth}
              min={bounds.depth.min}
              max={bounds.depth.max}
              step={bounds.depth.step}
              onChange={(val) => onParamChange("depth", val)}
            />
            <SliderField
              id={`${uid}-ba`}
              label={copy.controls.branchAngle}
              value={params.branchAngle}
              min={bounds.branchAngle.min}
              max={bounds.branchAngle.max}
              step={bounds.branchAngle.step}
              unit="°"
              onChange={(val) => onParamChange("branchAngle", val)}
            />
            <SliderField
              id={`${uid}-lr`}
              label={copy.controls.lengthRatio}
              value={params.lengthRatio}
              min={bounds.lengthRatio.min}
              max={bounds.lengthRatio.max}
              step={bounds.lengthRatio.step}
              onChange={(val) => onParamChange("lengthRatio", val)}
            />
            <SliderField
              id={`${uid}-size`}
              label={copy.controls.size}
              value={params.size}
              min={bounds.size.min}
              max={bounds.size.max}
              step={bounds.size.step}
              onChange={(val) => onParamChange("size", val)}
            />
          </>
        )}

        {preset === "lissajous" && (
          <>
            <SliderField
              id={`${uid}-fa`}
              label={copy.controls.freqA}
              value={params.freqA}
              min={bounds.freqA.min}
              max={bounds.freqA.max}
              step={bounds.freqA.step}
              onChange={(val) => onParamChange("freqA", val)}
            />
            <SliderField
              id={`${uid}-fb`}
              label={copy.controls.freqB}
              value={params.freqB}
              min={bounds.freqB.min}
              max={bounds.freqB.max}
              step={bounds.freqB.step}
              onChange={(val) => onParamChange("freqB", val)}
            />
            <SliderField
              id={`${uid}-phase`}
              label={copy.controls.phaseDeg}
              value={params.phaseDeg}
              min={bounds.phaseDeg.min}
              max={bounds.phaseDeg.max}
              step={bounds.phaseDeg.step}
              unit="°"
              onChange={(val) => onParamChange("phaseDeg", val)}
            />
            <SliderField
              id={`${uid}-steps`}
              label={copy.controls.steps}
              value={params.steps}
              min={bounds.steps.min}
              max={bounds.steps.max}
              step={bounds.steps.step}
              onChange={(val) => onParamChange("steps", val)}
            />
          </>
        )}
      </div>

      {/* Row 3: Style, speed, variation & primary actions */}
      <div className="cc-meta-controls">
        <div className="cc-meta-group" role="group" aria-label={copy.controls.palette}>
          {PALETTE_IDS.map((pid) => (
            <button
              key={pid}
              type="button"
              className="cc-mini-chip"
              aria-pressed={paletteId === pid}
              onClick={() => onPaletteChange(pid)}
            >
              {copy.controls.palettes[pid]}
            </button>
          ))}
        </div>

        <div className="cc-meta-group" role="group" aria-label={copy.controls.speed}>
          {SPEEDS.map((sp) => (
            <button
              key={sp.id}
              type="button"
              className="cc-mini-chip tabular-nums-mono"
              aria-pressed={speed === sp.id}
              onClick={() => onSpeedChange(sp.id)}
            >
              {sp.label}
            </button>
          ))}
          <button
            type="button"
            className="cc-mini-chip"
            aria-pressed={seeded}
            onClick={onToggleSeeded}
          >
            <Shuffle size={14} aria-hidden="true" />
            <span>{copy.controls.variation}</span>
          </button>
        </div>
      </div>

      <div className="cc-action-bar">
        <button
          type="button"
          className="teach-btn teach-btn--primary"
          onClick={onTogglePlay}
          disabled={reducedMotion && isComplete && !isPlaying}
        >
          {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          <span>{primaryLabel}</span>
        </button>

        <button type="button" className="teach-btn teach-btn--secondary" onClick={onStep}>
          <StepForward size={16} aria-hidden="true" />
          <span>{copy.actions.step}</span>
        </button>

        <button type="button" className="teach-btn teach-btn--ghost" onClick={onReset}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>{copy.actions.reset}</span>
        </button>

        <button type="button" className="teach-btn teach-btn--outline cc-export-btn" onClick={onExportPng}>
          <Download size={16} aria-hidden="true" />
          <span>{copy.actions.exportPng}</span>
        </button>
      </div>
    </div>
  );
}
