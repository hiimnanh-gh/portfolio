import { useCallback, useEffect, useRef, useState } from "react";
import ParticleControls from "./ParticleControls";
import { useParticleRenderer } from "../hooks/useParticleRenderer";

const FIGURE_LABELS = {
  vi: [
    "FIG. 01 / HÌNH HỌC THAM SỐ",
    "FIG. 02 / MẠNG PHÂN TÁN",
    "FIG. 03 / ĐIỀU KHIỂN NHÚNG",
    "FIG. 04 / GIÁO DỤC ROBOTICS",
  ],
  en: [
    "FIG. 01 / PARAMETRIC GEOMETRY",
    "FIG. 02 / DISTRIBUTED NETWORK",
    "FIG. 03 / EMBEDDED CONTROL",
    "FIG. 04 / ROBOTICS EDUCATION",
  ],
};

const FIGURE_DESCRIPTIONS = {
  vi: [
    "Điêu khắc hạt 3D dạng nút thắt tham số minh họa Web và mô phỏng 3D",
    "Điêu khắc hạt 3D dạng mạng phân tán với lõi xử lý và các nút dịch vụ kết nối",
    "Điêu khắc hạt 3D dạng vi điều khiển với chân kết nối, mạch PCB và dạng sóng PID/PWM",
    "Điêu khắc hạt 3D dạng robot giáo dục có cảm biến quang học và các khối lệnh lập trình",
  ],
  en: [
    "3D parametric knot particle sculpture representing web and 3D simulation",
    "3D distributed network particle sculpture with central core and connected service nodes",
    "3D microcontroller particle sculpture with pins, PCB traces, and PID/PWM waveforms",
    "3D educational robot particle sculpture with optical sensors and orbiting programming blocks",
  ],
};

function projectAxis(v, yaw, pitch) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const x1 = v[0] * cy + v[2] * sy;
  const z1 = -v[0] * sy + v[2] * cy;
  const y2 = v[1] * cp - z1 * sp;
  return [x1, y2];
}

export default function ParticleViewport({ vi, mode, highlightTech, activeGroupTitle }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const fullscreenBtnRef = useRef(null);
  const poseTextRef = useRef(null);
  const axisXRef = useRef(null);
  const axisYRef = useRef(null);
  const axisZRef = useRef(null);
  const labelXRef = useRef(null);
  const labelYRef = useRef(null);
  const labelZRef = useRef(null);

  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePoseDomUpdate = useCallback(({ yaw, pitch, yawDeg, pitchDeg }) => {
    if (poseTextRef.current) {
      const next = `Y ${yawDeg}° · P ${pitchDeg}°`;
      if (poseTextRef.current.textContent !== next) {
        poseTextRef.current.textContent = next;
      }
    }

    const cx = 24;
    const cy = 24;
    const len = 14;
    const [xx, xy] = projectAxis([1, 0, 0], yaw, pitch);
    const [yx, yy] = projectAxis([0, 1, 0], yaw, pitch);
    const [zx, zy] = projectAxis([0, 0, 1], yaw, pitch);

    if (axisXRef.current) {
      axisXRef.current.setAttribute("x2", (cx + xx * len).toFixed(1));
      axisXRef.current.setAttribute("y2", (cy - xy * len).toFixed(1));
    }
    if (axisYRef.current) {
      axisYRef.current.setAttribute("x2", (cx + yx * len).toFixed(1));
      axisYRef.current.setAttribute("y2", (cy - yy * len).toFixed(1));
    }
    if (axisZRef.current) {
      axisZRef.current.setAttribute("x2", (cx + zx * len).toFixed(1));
      axisZRef.current.setAttribute("y2", (cy - zy * len).toFixed(1));
    }
    if (labelXRef.current) {
      labelXRef.current.setAttribute("x", (cx + xx * (len + 6)).toFixed(1));
      labelXRef.current.setAttribute("y", (cy - xy * (len + 6) + 3).toFixed(1));
    }
    if (labelYRef.current) {
      labelYRef.current.setAttribute("x", (cx + yx * (len + 6)).toFixed(1));
      labelYRef.current.setAttribute("y", (cy - yy * (len + 6) + 3).toFixed(1));
    }
    if (labelZRef.current) {
      labelZRef.current.setAttribute("x", (cx + zx * (len + 6)).toFixed(1));
      labelZRef.current.setAttribute("y", (cy - zy * (len + 6) + 3).toFixed(1));
    }
  }, []);

  const {
    paused,
    particleCount,
    rendererType,
    isVisible,
    isDragging,
    togglePause,
    resetOrientation,
    pointerHandlers,
  } = useParticleRenderer({
    canvasRef,
    containerRef,
    mode,
    highlightTech,
    onPoseDomUpdate: handlePoseDomUpdate,
  });

  // Escape key exits fullscreen & restores focus cleanly
  useEffect(() => {
    if (!isFullscreen) return undefined;
    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsFullscreen(false);
        requestAnimationFrame(() => fullscreenBtnRef.current?.focus({ preventScroll: true }));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen]);

  const langKey = vi ? "vi" : "en";
  const figureLabel = FIGURE_LABELS[langKey][mode] ?? FIGURE_LABELS[langKey][0];
  const ariaDescription = FIGURE_DESCRIPTIONS[langKey][mode] ?? activeGroupTitle;

  return (
    <>
      {isFullscreen && (
        <div
          aria-hidden="true"
          className="particle-fs-backdrop"
          onClick={() => {
            setIsFullscreen(false);
            requestAnimationFrame(() => fullscreenBtnRef.current?.focus({ preventScroll: true }));
          }}
        />
      )}

      <div
        ref={containerRef}
        className={`particle-viewport ${isFullscreen ? "particle-viewport-fullscreen" : ""}`.trim()}
        data-in-view={isVisible ? "true" : "false"}
        data-paused={paused ? "true" : "false"}
        data-dragging={isDragging ? "true" : "false"}
        data-renderer={rendererType}
        data-mode={mode}
      >
        {/* Precision Engineering Registration Corners & Calibration Compass Rings */}
        <div className="particle-corners" aria-hidden="true">
          <i /><i /><i /><i />
        </div>
        <svg className="particle-reticle" viewBox="0 0 400 400" aria-hidden="true" fill="none">
          <circle cx="200" cy="200" r="168" stroke="rgba(255, 244, 219, 0.09)" strokeWidth="0.9" />
          <circle cx="200" cy="200" r="126" stroke="rgba(255, 104, 37, 0.14)" strokeWidth="0.8" strokeDasharray="2 7" />
          <path d="M200 18V34M200 366V382M18 200H34M366 200H382" stroke="rgba(255, 244, 219, 0.24)" strokeWidth="1" />
        </svg>

        {/* Top HUD Strip */}
        <div className="particle-hud-top">
          <div className="particle-fig-tag tabular-nums-mono">
            <span className="particle-live-dot" aria-hidden="true" />
            <span>{figureLabel}</span>
          </div>

          <div className="particle-top-right">
            {particleCount > 0 && (
              <span className="particle-count-pill tabular-nums-mono" title={vi ? "Số hạt đang render thực tế" : "Active rendered particle count"}>
                {particleCount.toLocaleString("en-US")} PTS
              </span>
            )}
            <ParticleControls
              vi={vi}
              paused={paused}
              isFullscreen={isFullscreen}
              fullscreenBtnRef={fullscreenBtnRef}
              onTogglePause={togglePause}
              onReset={resetOrientation}
              onToggleFullscreen={() => setIsFullscreen((prev) => !prev)}
            />
          </div>
        </div>

        {/* Single Persistent Interactive WebGL2 / Fallback Canvas */}
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={ariaDescription}
          className="particle-canvas"
          {...pointerHandlers}
        />

        {/* Static Accessible Fallback if WebGL2 + 2D unavailable */}
        {rendererType === "unavailable" && (
          <div className="particle-fallback" role="img" aria-label={ariaDescription}>
            <span className="tabular-nums-mono">{figureLabel}</span>
            <p>{activeGroupTitle}</p>
          </div>
        )}

        {/* Bottom HUD Strip — Real XYZ Orientation Triad & Interaction Hint */}
        <div className="particle-hud-bottom" aria-hidden="true">
          <div className="particle-triad-group">
            <svg viewBox="0 0 48 48" width="44" height="44" className="particle-triad-svg">
              <circle cx="24" cy="24" r="18" fill="none" stroke="rgba(255,244,219,0.14)" strokeWidth="0.8" />
              <line ref={axisXRef} x1="24" y1="24" x2="38" y2="24" stroke="#FF6825" strokeWidth="1.5" strokeLinecap="round" />
              <line ref={axisYRef} x1="24" y1="24" x2="24" y2="10" stroke="#7FB1CE" strokeWidth="1.5" strokeLinecap="round" />
              <line ref={axisZRef} x1="24" y1="24" x2="16" y2="33" stroke="#FFF4DB" strokeWidth="1.3" strokeLinecap="round" />
              <text ref={labelXRef} x="43" y="27" fill="#FF6825" fontSize="8" fontWeight="600" textAnchor="middle">X</text>
              <text ref={labelYRef} x="24" y="6" fill="#7FB1CE" fontSize="8" fontWeight="600" textAnchor="middle">Y</text>
              <text ref={labelZRef} x="11" y="38" fill="#FFF4DB" fontSize="8" fontWeight="600" textAnchor="middle">Z</text>
              <circle cx="24" cy="24" r="2" fill="#FFF4DB" />
            </svg>
            <span ref={poseTextRef} className="particle-pose-readout tabular-nums-mono">
              Y 24° · P -19°
            </span>
          </div>

          <span className="particle-hint tabular-nums-mono">
            {paused
              ? vi ? "Đã tạm dừng xoay" : "Rotation paused"
              : vi ? "Kéo để xoay · Nhấn tạo xung" : "Drag to orbit · Click to pulse"}
          </span>
        </div>
      </div>
    </>
  );
}
