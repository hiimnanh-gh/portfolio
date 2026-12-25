/**
 * Canonical geometry for the NA — Connected Identity geometric monogram.
 *
 * ViewBox: 0 0 64 44 (optical center: x=32, y=22).
 * Built purely from precision geometric vector paths (zero fonts, zero raster).
 *
 * Connected Home transformation geometry:
 * - N left pillar (x=6..11.5)   -> transforms into Home left wall (x=19.5..24.2)
 * - N right pillar (x=23.5..29) -> transforms into Home right wall (x=39.8..44.5)
 * - A gable peak (x=34..59)     -> shifts -14.5px to center (x=32) and opens into Home pitched roof
 * - Cyan contact node (x=46.5)  -> shifts -14.5px to center (x=32, y=29.5) as origin hearth beacon
 * - Signal trace & threshold baseline draw cleanly during hover/focus-visible
 */

export const BRAND_VIEWBOX = "0 0 64 44";

export const BRAND_PATHS = {
  // Letter N — architectural upright pillars with subtle 45-deg top-left chamfer
  nLeftPillar: "M6 9 L9 6 H11.5 V38 H6 Z",
  nDiagonal: "M11.5 6 L23.5 29.5 V38 L11.5 14.5 Z",
  nRightPillar: "M23.5 6 H29 V38 H23.5 Z",

  // Letter A — symmetrical architectural gable with flat 5px precision apex
  aGable: "M34 38 L44 6 H49 L59 38 H53.2 L46.5 16.5 L39.8 38 Z",

  // Home transformation signal & confirmation strokes (pathLength="1")
  roofSignalTrace: "M14.5 23 L32 6.8 L49.5 23",
  homeThreshold: "M19.5 36.2 H44.5",
};

export const BRAND_NODE = {
  x: 43.2,
  y: 28.4,
  width: 6.6,
  height: 4.4,
  rx: 1.1,
};
