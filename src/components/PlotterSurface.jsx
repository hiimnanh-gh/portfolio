import { memo } from "react";
import { PLOTTER_VIEWBOX } from "../utils/plotterGeometry";

const { width: W, height: H } = PLOTTER_VIEWBOX;

/**
 * Deep Technical Navy plotting bed with fine minor/major blueprint grids,
 * graduated axis ticks, registration crosshairs, and SVG coordinate markers.
 * Coordinates use SVG drafting units (0..1200 × 0..420) — never fabricated physical units.
 */
export default memo(function PlotterSurface({ manual, vi }) {
  return (
    <>
      <defs>
        <linearGradient id="plotter-steel" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#9aa7b4" />
          <stop offset="28%" stopColor="#f4f2e8" />
          <stop offset="56%" stopColor="#5e6d7b" />
          <stop offset="84%" stopColor="#ced6dd" />
          <stop offset="100%" stopColor="#778694" />
        </linearGradient>

        <linearGradient id="plotter-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#263949" />
          <stop offset="50%" stopColor="#162634" />
          <stop offset="100%" stopColor="#0f1c27" />
        </linearGradient>

        <linearGradient id="plotter-orange" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#ff8b4d" />
          <stop offset="48%" stopColor="#ff6825" />
          <stop offset="100%" stopColor="#c7440b" />
        </linearGradient>

        <radialGradient id="plotter-bed-glow" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#1c4057" stopOpacity="0.62" />
          <stop offset="68%" stopColor="#102534" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0c1924" stopOpacity="0" />
        </radialGradient>

        <pattern id="plotter-grid-minor" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="#8ecae6" strokeOpacity="0.085" fill="none" strokeWidth="1" />
        </pattern>

        <pattern id="plotter-grid-major" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M100 0H0V100" stroke="#8ecae6" strokeOpacity="0.18" fill="none" strokeWidth="1" />
        </pattern>

        <pattern id="plotter-ticks-bottom" width="60" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M1 14V2M11 14V9M21 14V9M31 14V6M41 14V9M51 14V9"
            stroke="#8ecae6"
            strokeOpacity="0.42"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Base blueprint surface */}
      <rect width={W} height={H} fill="#0c1924" />
      <rect width={W} height={H} fill="url(#plotter-bed-glow)" />
      <rect width={W} height={H} fill="url(#plotter-grid-minor)" />
      <rect width={W} height={H} fill="url(#plotter-grid-major)" />

      {/* Center axis crosshairs & safe bed boundary */}
      <g stroke="#8ecae6" strokeOpacity="0.24" strokeWidth="1">
        <line x1="0" y1="210" x2={W} y2="210" strokeDasharray="3 9" />
        <line x1="600" y1="0" x2="600" y2="398" strokeDasharray="3 9" />
      </g>

      {/* Center origin reticle */}
      <g stroke="#ff6825" strokeOpacity="0.45" strokeWidth="1" fill="none">
        <circle cx="600" cy="210" r="10" strokeDasharray="2 4" />
        <line x1="586" y1="210" x2="594" y2="210" />
        <line x1="606" y1="210" x2="614" y2="210" />
        <line x1="600" y1="196" x2="600" y2="204" />
        <line x1="600" y1="216" x2="600" y2="224" />
      </g>

      {/* Bottom graduated measurement scale (SVG coordinate units) */}
      <rect y={H - 16} width={W} height="14" fill="url(#plotter-ticks-bottom)" />
      <g
        fill="#8ecae6"
        fillOpacity="0.54"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="9.5"
        letterSpacing="0.06em"
      >
        {[200, 400, 600, 800, 1000].map((mark) => (
          <text key={mark} x={mark + 4} y={H - 19}>
            {String(mark).padStart(4, "0")}
          </text>
        ))}
        <text x="106" y="24">
          {manual
            ? vi ? "CHẾ ĐỘ TỰ VẼ // ĐƠN VỊ SVG" : "MANUAL SKETCH // SVG UNITS"
            : "XY BED // 1200 × 420 UNITS"}
        </text>
      </g>

      {/* Bottom registration corner brackets */}
      <g stroke="#ff6825" strokeOpacity="0.48" strokeWidth="1.4" fill="none">
        <path d="M16 388 V404 H32" />
        <path d="M1184 388 V404 H1168" />
      </g>
    </>
  );
});
