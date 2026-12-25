import { memo } from "react";
import {
  Download,
  Eraser,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Undo2,
} from "lucide-react";
import ActionLabel from "@/shared/ui/ActionLabel";
import { INK_SWATCHES, STROKE_WIDTHS } from "./plotterGeometry";
import { formatTemplate } from "@/content";

export default memo(function PlotterControls({
  copy,
  mode,
  inkColor,
  strokeWidth,
  sketchCount,
  onSelectColor,
  onSelectWidth,
  onToggleSignaturePlayback,
  onEnterSketchMode,
  onRestoreSignature,
  onUndoSketch,
  onClearSketch,
  onToggleSketchReplay,
  onDownloadPng,
}) {
  const isManual =
    mode === "sketch" || mode === "sketch-playing" || mode === "sketch-paused";
  const isSigPlaying = mode === "playing";
  const isSigPaused = mode === "paused";
  const isSketchPlaying = mode === "sketch-playing";
  const isSketchPaused = mode === "sketch-paused";
  const hasSketch = sketchCount > 0;

  if (!isManual) {
    const primaryLabel = isSigPlaying
      ? copy.buttons.pause
      : isSigPaused
        ? copy.buttons.resume
        : copy.buttons.replaySignature;

    return (
      <div className="plotter-bar">
        <p className="plotter-hint">
          {isSigPlaying
            ? copy.hints.playing
            : isSigPaused
              ? copy.hints.paused
              : copy.hints.done}
        </p>

        <div className="plotter-actions">
          <button
            type="button"
            className="plotter-btn plotter-btn-secondary"
            data-action={isSigPlaying ? "pause" : isSigPaused ? "resume" : "replay"}
            onClick={onToggleSignaturePlayback}
          >
            <span className="plotter-btn-icon" aria-hidden="true">
              {isSigPlaying ? <Pause size={16} /> : isSigPaused ? <Play size={16} /> : <RotateCcw size={16} />}
            </span>
            <ActionLabel>{primaryLabel}</ActionLabel>
          </button>

          <button
            type="button"
            className="plotter-btn plotter-btn-primary"
            onClick={onEnterSketchMode}
          >
            <span className="plotter-btn-icon" aria-hidden="true">
              <PenLine size={16} />
            </span>
            <ActionLabel>{copy.buttons.sketch}</ActionLabel>
          </button>
        </div>
      </div>
    );
  }

  const replayLabel = isSketchPlaying
    ? copy.buttons.pause
    : isSketchPaused
      ? copy.buttons.resume
      : copy.buttons.replaySketch;

  return (
    <div className="plotter-bar plotter-bar-sketch">
      <div className="plotter-sketch-tools" role="toolbar" aria-label={copy.toolbarAria}>
        <div className="plotter-tool-group" role="group" aria-label={copy.inkColorAria}>
          {INK_SWATCHES.map((swatch) => {
            const active = inkColor === swatch.color;
            const swatchLabel = copy.swatches[swatch.id] ?? swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                className="plotter-swatch-btn"
                aria-pressed={active}
                aria-label={swatchLabel}
                title={swatchLabel}
                onClick={() => onSelectColor(swatch.color)}
              >
                <span className="plotter-swatch-dot" style={{ background: swatch.color }} />
              </button>
            );
          })}
        </div>

        <div className="plotter-tool-group" role="group" aria-label={copy.strokeWidthAria}>
          {STROKE_WIDTHS.map((preset) => {
            const active = strokeWidth === preset.value;
            const widthLabel = copy.widths[preset.id] ?? preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                className="plotter-width-btn"
                aria-pressed={active}
                aria-label={formatTemplate(copy.strokeWidthLabelTemplate, { label: widthLabel })}
                title={widthLabel}
                onClick={() => onSelectWidth(preset.value)}
              >
                <span
                  className="plotter-width-sample"
                  style={{ height: `${Math.max(2, preset.value * 0.65)}px` }}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="plotter-actions plotter-actions-sketch">
        <button
          type="button"
          className="plotter-btn plotter-btn-ghost"
          disabled={!hasSketch}
          onClick={onUndoSketch}
        >
          <Undo2 size={15} aria-hidden="true" />
          <span>{copy.buttons.undo}</span>
        </button>

        <button
          type="button"
          className="plotter-btn plotter-btn-ghost"
          disabled={!hasSketch}
          onClick={onClearSketch}
        >
          <Eraser size={15} aria-hidden="true" />
          <span>{copy.buttons.clear}</span>
        </button>

        <button
          type="button"
          className="plotter-btn plotter-btn-primary"
          disabled={!hasSketch}
          onClick={onToggleSketchReplay}
        >
          <span className="plotter-btn-icon" aria-hidden="true">
            {isSketchPlaying ? <Pause size={15} /> : <Play size={15} />}
          </span>
          <ActionLabel>{replayLabel}</ActionLabel>
        </button>

        <button
          type="button"
          className="plotter-btn plotter-btn-ghost"
          disabled={!hasSketch}
          onClick={onDownloadPng}
          aria-label={copy.downloadPngAria}
        >
          <Download size={15} aria-hidden="true" />
          <span>{copy.buttons.png}</span>
        </button>

        <button
          type="button"
          className="plotter-btn plotter-btn-secondary"
          onClick={onRestoreSignature}
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>{copy.buttons.restore}</span>
        </button>
      </div>
    </div>
  );
});
