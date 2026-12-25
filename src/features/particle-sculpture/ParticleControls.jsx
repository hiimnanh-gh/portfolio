import { Maximize2, Minimize2, Pause, Play, RotateCcw } from "lucide-react";

export default function ParticleControls({
  vi,
  paused,
  isFullscreen,
  fullscreenBtnRef,
  onTogglePause,
  onReset,
  onToggleFullscreen,
}) {
  const pauseLabel = paused
    ? vi ? "Tiếp tục xoay tự động" : "Resume auto-rotation"
    : vi ? "Tạm dừng xoay tự động" : "Pause auto-rotation";
  const resetLabel = vi ? "Đặt lại góc nhìn" : "Reset orientation";
  const fsLabel = isFullscreen
    ? vi ? "Thoát toàn màn hình" : "Exit fullscreen"
    : vi ? "Mở toàn màn hình" : "Fullscreen visualization";

  return (
    <div className="particle-controls" role="group" aria-label={vi ? "Điều khiển mô hình 3D" : "3D sculpture controls"}>
      <button
        type="button"
        className="pctrl-btn pctrl-pause"
        aria-pressed={paused}
        aria-label={pauseLabel}
        title={pauseLabel}
        onClick={onTogglePause}
      >
        <span className="pctrl-ring" aria-hidden="true" />
        <span className="pctrl-icon" aria-hidden="true">
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </span>
      </button>

      <button
        type="button"
        className="pctrl-btn pctrl-reset"
        aria-label={resetLabel}
        title={resetLabel}
        onClick={onReset}
      >
        <span className="pctrl-ring" aria-hidden="true" />
        <span className="pctrl-icon" aria-hidden="true">
          <RotateCcw size={15} />
        </span>
      </button>

      <button
        ref={fullscreenBtnRef}
        type="button"
        className="pctrl-btn pctrl-fs"
        aria-pressed={isFullscreen}
        aria-label={fsLabel}
        title={fsLabel}
        onClick={onToggleFullscreen}
      >
        <span className="pctrl-ring" aria-hidden="true" />
        <span className="pctrl-icon" aria-hidden="true">
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </span>
      </button>
    </div>
  );
}
