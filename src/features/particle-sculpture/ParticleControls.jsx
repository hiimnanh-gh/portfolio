import { Maximize2, Minimize2, Pause, Play, RotateCcw } from "lucide-react";

export default function ParticleControls({
  copy,
  paused,
  isFullscreen,
  fullscreenBtnRef,
  onTogglePause,
  onReset,
  onToggleFullscreen,
}) {
  const pauseLabel = paused ? copy.resumeAuto : copy.pauseAuto;
  const resetLabel = copy.resetView;
  const fsLabel = isFullscreen ? copy.exitFs : copy.enterFs;

  return (
    <div className="particle-controls" role="group" aria-label={copy.controlsAria}>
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
