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

export default memo(function PlotterControls({
  vi,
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
      ? vi ? "Tạm dừng" : "Pause"
      : isSigPaused
        ? vi ? "Tiếp tục" : "Resume"
        : vi ? "Vẽ lại" : "Replay";

    return (
      <div className="plotter-bar">
        <p className="plotter-hint">
          {isSigPlaying
            ? vi
              ? "Máy đang vẽ chữ ký Nguyên Anh theo tọa độ cáp XY."
              : "Plotting Nguyên Anh lettering along XY cable coordinates."
            : isSigPaused
              ? vi
                ? "Đã tạm dừng — chọn Tiếp tục để hoàn tất nét vẽ."
                : "Paused — select Resume to continue plotting."
              : vi
                ? "Chữ ký hoàn tất — bấm Vẽ lại hoặc chuyển sang Tự vẽ để điều khiển đầu bút."
                : "Lettering complete — replay or switch to Sketch to drive the pen."}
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
            <ActionLabel>{vi ? "Tự vẽ" : "Sketch"}</ActionLabel>
          </button>
        </div>
      </div>
    );
  }

  const replayLabel = isSketchPlaying
    ? vi ? "Tạm dừng" : "Pause"
    : isSketchPaused
      ? vi ? "Tiếp tục" : "Resume"
      : vi ? "Phát lại nét vẽ" : "Replay sketch";

  return (
    <div className="plotter-bar plotter-bar-sketch">
      <div className="plotter-sketch-tools" role="toolbar" aria-label={vi ? "Công cụ vẽ tay" : "Sketch tools"}>
        {/* Ink color swatches */}
        <div className="plotter-tool-group" role="group" aria-label={vi ? "Màu mực" : "Ink color"}>
          {INK_SWATCHES.map((swatch) => {
            const active = inkColor === swatch.color;
            return (
              <button
                key={swatch.id}
                type="button"
                className="plotter-swatch-btn"
                aria-pressed={active}
                aria-label={vi ? swatch.labelVi : swatch.labelEn}
                title={vi ? swatch.labelVi : swatch.labelEn}
                onClick={() => onSelectColor(swatch.color)}
              >
                <span className="plotter-swatch-dot" style={{ background: swatch.color }} />
              </button>
            );
          })}
        </div>

        {/* Stroke thickness presets */}
        <div className="plotter-tool-group" role="group" aria-label={vi ? "Độ dày nét" : "Stroke width"}>
          {STROKE_WIDTHS.map((preset) => {
            const active = strokeWidth === preset.value;
            return (
              <button
                key={preset.id}
                type="button"
                className="plotter-width-btn"
                aria-pressed={active}
                aria-label={vi ? `Nét ${preset.labelVi}` : `${preset.labelEn} stroke`}
                title={vi ? preset.labelVi : preset.labelEn}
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
          <span>{vi ? "Hoàn tác" : "Undo"}</span>
        </button>

        <button
          type="button"
          className="plotter-btn plotter-btn-ghost"
          disabled={!hasSketch}
          onClick={onClearSketch}
        >
          <Eraser size={15} aria-hidden="true" />
          <span>{vi ? "Xóa nét" : "Clear"}</span>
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
          aria-label={vi ? "Tải ảnh PNG bản vẽ của bạn" : "Download your sketch as PNG"}
        >
          <Download size={15} aria-hidden="true" />
          <span>PNG</span>
        </button>

        <button
          type="button"
          className="plotter-btn plotter-btn-secondary"
          onClick={onRestoreSignature}
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>{vi ? "Khôi phục" : "Restore"}</span>
        </button>
      </div>
    </div>
  );
});
