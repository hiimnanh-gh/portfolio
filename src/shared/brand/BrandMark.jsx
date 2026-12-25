import { BRAND_NODE, BRAND_PATHS, BRAND_VIEWBOX } from "./brandGeometry";
import "./brand.css";

/**
 * Pure, router-agnostic geometric NA brand mark.
 *
 * @param {object} props
 * @param {number} [props.width=46]
 * @param {number} [props.height=32]
 * @param {boolean} [props.interactive=false] - Enables mechanical NA -> Home choreography on parent hover/focus
 * @param {"brand"|"monochrome"} [props.tone="brand"]
 * @param {string} [props.className=""]
 */
export default function BrandMark({
  width = 46,
  height = 32,
  interactive = false,
  tone = "brand",
  className = "",
}) {
  return (
    <svg
      viewBox={BRAND_VIEWBOX}
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-interactive={interactive ? "true" : "false"}
      data-tone={tone}
      className={`na-brand-mark ${className}`.trim()}
    >
      {/* Letter N structural segments (pillars transform into Home walls) */}
      <g className="na-mark-n">
        <path
          className="na-seg na-seg-n-left"
          d={BRAND_PATHS.nLeftPillar}
        />
        <path
          className="na-seg na-seg-n-diag"
          d={BRAND_PATHS.nDiagonal}
        />
        <path
          className="na-seg na-seg-n-right"
          d={BRAND_PATHS.nRightPillar}
        />
      </g>

      {/* Letter A pitched gable (translates to x=32 to become Home roof) */}
      <path
        className="na-seg na-seg-a-gable"
        d={BRAND_PATHS.aGable}
      />

      {/* Precision Electric Cyan contact node (A crossbar -> Home center origin) */}
      <rect
        className="na-seg na-seg-node"
        x={BRAND_NODE.x}
        y={BRAND_NODE.y}
        width={BRAND_NODE.width}
        height={BRAND_NODE.height}
        rx={BRAND_NODE.rx}
      />

      {/* Phase 02 & 04 interactive confirmation traces (rendered only when interactive) */}
      {interactive && (
        <g className="na-mark-signals">
          <path
            className="na-signal-roof"
            pathLength="1"
            d={BRAND_PATHS.roofSignalTrace}
          />
          <path
            className="na-signal-base"
            pathLength="1"
            d={BRAND_PATHS.homeThreshold}
          />
        </g>
      )}
    </svg>
  );
}
