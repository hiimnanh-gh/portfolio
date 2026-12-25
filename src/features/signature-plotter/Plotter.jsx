import { ArrowUp } from "lucide-react";
import { SectionLink } from "@/features/navigation/Navbar";
import ActionLabel from "@/shared/ui/ActionLabel";
import PlotterSurface from "./PlotterSurface";
import PlotterMechanism from "./PlotterMechanism";
import PlotterControls from "./PlotterControls";
import { usePlotter } from "./usePlotter";
import { PLOTTER_VIEWBOX, SIGNATURE_STROKES } from "./plotterGeometry";
import "./plotter.css";

export default function Plotter({ lang, note }) {
  const vi = lang === "vi";
  const {
    footerRef,
    svgRef,
    inkGroupRef,
    sketchGroupRef,
    liveStrokeRef,
    penGroupRef,
    leftCableRef,
    rightCableRef,
    leftWheelRef,
    rightWheelRef,
    telemetryCoordRef,
    telemetryStateRef,
    telemetryStrokeRef,
    state,
    actions,
  } = usePlotter({ vi });
  const isManual =
    state.mode === "sketch" ||
    state.mode === "sketch-playing" ||
    state.mode === "sketch-paused";
  const isPlaying = state.mode === "playing" || state.mode === "sketch-playing";

  return (
    <footer
      ref={footerRef}
      className="plotter"
      data-manual={isManual ? "true" : "false"}
      data-mode={state.mode}
      data-in-view={state.inView ? "true" : "false"}
      data-playing={isPlaying ? "true" : "false"}
    >
      {/* Engineering Telemetry Header */}
      <div className="plotter-head">
        <div className="plotter-head-id">
          <span className="plotter-led" aria-hidden="true" />
          <span>XY / {vi ? "Máy vẽ dây" : "Cable plotter"}</span>
        </div>

        <div className="plotter-telemetry tabular-nums-mono" aria-hidden="true">
          <span ref={telemetryStateRef} className="plotter-state-pill" data-state="complete">
            {vi ? "HOÀN TẤT" : "COMPLETE"}
          </span>
          <span ref={telemetryStrokeRef} className="plotter-stroke-readout">
            {vi ? "NÉT 06/06" : "STROKE 06/06"}
          </span>
          <output ref={telemetryCoordRef} aria-live="off" className="plotter-coord-readout">
            X 1110  Y 296
          </output>
        </div>
      </div>

      {/* Interactive XY Cable Plotter Bed */}
      <div className="plotter-stage">
        <svg
          ref={svgRef}
          className="plotter-bed"
          viewBox={`0 0 ${PLOTTER_VIEWBOX.width} ${PLOTTER_VIEWBOX.height}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={
            isManual
              ? vi
                ? "Bảng vẽ tự do của máy vẽ dây XY. Kéo trên lưới để vẽ và phát lại nét vẽ."
                : "Interactive XY cable plotter sketch pad. Drag on the grid to draw and replay your strokes."
              : vi
                ? "Máy vẽ dây XY đang vẽ chữ ký nghệ thuật Nguyên Anh bằng hai ròng rọc và dây cáp."
                : "Interactive XY cable plotter drawing the decorative Nguyên Anh lettering using dual pulleys and tension cables."
          }
        >
          <PlotterSurface manual={isManual} vi={vi} />

          {/* Original "Nguyên Anh" decorative portfolio lettering */}
          <g
            ref={inkGroupRef}
            data-ink=""
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ visibility: isManual ? "hidden" : "visible" }}
          >
            {SIGNATURE_STROKES.map((stroke) => (
              <path
                key={stroke.id}
                d={stroke.d}
                stroke={stroke.color}
                strokeWidth={stroke.width}
              />
            ))}
          </g>

          {/* Visitor manual sketch strokes (strictly ephemeral client-side memory) */}
          <g
            ref={sketchGroupRef}
            data-sketch-group=""
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ visibility: isManual ? "visible" : "hidden" }}
          >
            {state.sketchStrokes.map((stroke) => (
              <path
                key={stroke.id}
                d={stroke.d}
                stroke={stroke.color}
                strokeWidth={stroke.width}
              />
            ))}
          </g>

          {/* Active in-progress pointer stroke (direct DOM path for 60fps zero-react-render drawing) */}
          <path
            ref={liveStrokeRef}
            data-live-stroke=""
            fill="none"
            stroke={state.inkColor}
            strokeWidth={state.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ visibility: isManual ? "visible" : "hidden" }}
          />

          {/* Mechanical dual pulleys, cables, and lifting pen carriage */}
          <PlotterMechanism
            leftCableRef={leftCableRef}
            rightCableRef={rightCableRef}
            leftWheelRef={leftWheelRef}
            rightWheelRef={rightWheelRef}
            penGroupRef={penGroupRef}
          />
        </svg>

        {/* Subtle non-blocking prompt overlay when Sketch bed is empty */}
        {isManual && state.sketchStrokes.length === 0 && (
          <p className="plotter-empty-prompt tabular-nums-mono" aria-hidden="true">
            {vi
              ? "Kéo trên lưới để điều khiển đầu bút XY · Chạm để chấm nét"
              : "Drag on the blueprint bed to drive the XY pen · Tap for points"}
          </p>
        )}
      </div>

      {/* Mode Controls & Sketch Toolbar */}
      <PlotterControls
        vi={vi}
        mode={state.mode}
        inkColor={state.inkColor}
        strokeWidth={state.strokeWidth}
        sketchCount={state.sketchStrokes.length}
        onSelectColor={actions.setInkColor}
        onSelectWidth={actions.setStrokeWidth}
        onToggleSignaturePlayback={actions.toggleSignaturePlayback}
        onEnterSketchMode={actions.enterSketchMode}
        onRestoreSignature={actions.restoreSignature}
        onUndoSketch={actions.undoSketch}
        onClearSketch={actions.clearSketch}
        onToggleSketchReplay={actions.toggleSketchReplay}
        onDownloadPng={actions.downloadSketchPng}
      />

      {/* Composed Final Footer Baseline — Return to Origin */}
      <div className="plotter-colophon">
        <div className="plotter-colophon-id">
          <svg
            className="plotter-na-mark"
            viewBox="0 0 72 48"
            width="30"
            height="20"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M1 40 8 8H17L26 25 30 8H39L32 40H23L14 23 10 40Z" />
            <path d="M34 40 55 8H64L71 40H61L57 20 44 40Z" />
            <path fill="#fff4db" d="M48 40 53 32H58L59.5 40Z" />
          </svg>
          <span className="plotter-colophon-note">{note}</span>
          <span className="plotter-colophon-sep" aria-hidden="true">/</span>
          <span className="plotter-colophon-year tabular-nums-mono">2026</span>
        </div>

        <SectionLink href="#hero" className="plotter-origin-link">
          <span className="origin-brackets" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="origin-icon-box" aria-hidden="true">
            <span className="origin-code tabular-nums-mono">00</span>
            <ArrowUp size={15} strokeWidth={2.2} className="origin-arrow" />
          </span>
          <ActionLabel>{vi ? "Về đầu trang" : "Back to top"}</ActionLabel>
        </SectionLink>
      </div>
    </footer>
  );
}
