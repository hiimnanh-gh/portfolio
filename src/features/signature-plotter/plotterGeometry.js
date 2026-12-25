// Pure geometric constants, cable/pulley kinematics, lettering paths,
// visitor sketch simplification, and client-side PNG export for the XY Cable Plotter.

export const PLOTTER_VIEWBOX = {
  width: 1200,
  height: 420,
};

export const LEFT_ANCHOR = { x: 46, y: 46 };
export const RIGHT_ANCHOR = { x: 1154, y: 46 };
export const PULLEY_RADIUS = 19; // SVG coordinate units

// Dual mechanical eyelet offsets relative to the pen tip (x, y)
export const LEFT_EYELET_OFFSET = { dx: -13, dy: -22 };
export const RIGHT_EYELET_OFFSET = { dx: 13, dy: -22 };

// Safe printable area inside the bed (keeps carriage clear of pulleys and frame)
export const BED_BOUNDS = {
  minX: 34,
  maxX: 1166,
  minY: 66,
  maxY: 386,
};

export const HOME_POSITION = { x: 600, y: 206 };

// Original portfolio lettering ("Nguyên Anh" + Signal Orange finishing flourish).
// Each SVG path represents an independent pen-down stroke.
export const SIGNATURE_STROKES = [
  {
    id: "sig-0",
    d: "M68 193 C69 149 192 56 224 76 C244 90 107 281 120 251 C136 209 171 77 188 80 C210 82 192 265 223 244 C254 222 347 18 368 49 C387 78 239 241 250 234 L294 195",
    color: "#fff5df",
    width: 5,
  },
  {
    id: "sig-1",
    d: "M339 194 C324 163 256 241 289 237 Q311 235 344 187 C326 228 287 349 245 336 C208 324 311 260 381 191 C355 237 361 257 415 189 C375 273 442 218 461 186 C422 252 471 234 506 182 C481 236 431 347 394 326 C363 306 521 234 546 208 C598 158 540 178 531 214 C523 249 573 232 612 183 L584 235 Q659 155 635 202 C600 269 689 212 730 178",
    color: "#fff5df",
    width: 5,
  },
  {
    id: "sig-2",
    d: "M544 164 L580 142 L591 161",
    color: "#fff5df",
    width: 5,
  },
  {
    id: "sig-3",
    d: "M659 272 C738 190 893 24 892 62 C891 98 815 256 842 243 C863 232 902 207 920 182 L891 232 C920 204 967 157 944 201 C917 252 963 230 1004 175 C1071 85 1072 48 1046 78 Q1017 106 974 235 Q1054 151 1023 208 C990 267 1100 179 1136 196",
    color: "#fff5df",
    width: 5,
  },
  {
    id: "sig-4",
    d: "M692 210 Q770 176 940 158",
    color: "#fff5df",
    width: 5,
  },
  {
    id: "sig-5",
    d: "M147 307 C369 267 824 256 1046 251 Q1090 250 1023 268 L785 319 Q934 294 1110 296",
    color: "#ff6825",
    width: 5,
  },
];

export const INK_SWATCHES = [
  { id: "ivory", color: "#fff5df", labelVi: "Mực ngà", labelEn: "Ivory ink" },
  { id: "orange", color: "#ff6825", labelVi: "Mực cam đồng", labelEn: "Signal orange ink" },
  { id: "cyan", color: "#8ecae6", labelVi: "Mực xanh bản vẽ", labelEn: "Blueprint blue ink" },
];

export const STROKE_WIDTHS = [
  { id: "fine", value: 3.5, labelVi: "Mảnh", labelEn: "Fine" },
  { id: "medium", value: 5, labelVi: "Chuẩn", labelEn: "Medium" },
  { id: "bold", value: 7.5, labelVi: "Đậm", labelEn: "Bold" },
];

const BASE_L1 = Math.hypot(
  HOME_POSITION.x + LEFT_EYELET_OFFSET.dx - LEFT_ANCHOR.x,
  HOME_POSITION.y + LEFT_EYELET_OFFSET.dy - LEFT_ANCHOR.y
);
const BASE_L2 = Math.hypot(
  HOME_POSITION.x + RIGHT_EYELET_OFFSET.dx - RIGHT_ANCHOR.x,
  HOME_POSITION.y + RIGHT_EYELET_OFFSET.dy - RIGHT_ANCHOR.y
);
const RAD_TO_DEG = 180 / Math.PI;

export function clampBedPoint(x, y) {
  return {
    x: Math.max(BED_BOUNDS.minX, Math.min(BED_BOUNDS.maxX, x)),
    y: Math.max(BED_BOUNDS.minY, Math.min(BED_BOUNDS.maxY, y)),
  };
}

/**
 * Computes exact tension cable endpoints, Euclidean cable lengths L1/L2,
 * and pulley wheel angles derived strictly from delta-cable-length / radius.
 */
export function computePlotterKinematics(x, y) {
  const leftAttachX = x + LEFT_EYELET_OFFSET.dx;
  const leftAttachY = y + LEFT_EYELET_OFFSET.dy;
  const rightAttachX = x + RIGHT_EYELET_OFFSET.dx;
  const rightAttachY = y + RIGHT_EYELET_OFFSET.dy;

  const l1 = Math.hypot(leftAttachX - LEFT_ANCHOR.x, leftAttachY - LEFT_ANCHOR.y);
  const l2 = Math.hypot(rightAttachX - RIGHT_ANCHOR.x, rightAttachY - RIGHT_ANCHOR.y);

  // Left pulley unwinds clockwise (+) as L1 grows; right pulley mirrors (-).
  const leftAngleDeg = ((l1 - BASE_L1) / PULLEY_RADIUS) * RAD_TO_DEG;
  const rightAngleDeg = -((l2 - BASE_L2) / PULLEY_RADIUS) * RAD_TO_DEG;

  return {
    leftAttachX,
    leftAttachY,
    rightAttachX,
    rightAttachY,
    l1,
    l2,
    leftAngleDeg,
    rightAngleDeg,
  };
}

/**
 * Converts a polyline array of numeric { x, y } points into a clean SVG path.
 * Handles single-point taps with a 0.1-unit cap segment so round linecaps paint cleanly.
 */
export function pointsToSvgPath(points) {
  if (!points || points.length === 0) return "";
  const p0 = points[0];
  if (points.length === 1) {
    return `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} L${(p0.x + 0.1).toFixed(1)} ${p0.y.toFixed(1)}`;
  }
  if (points.length === 2) {
    const p1 = points[1];
    return `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} L${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }

  let d = `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const cur = points[i];
    const next = points[i + 1];
    const midX = (cur.x + next.x) * 0.5;
    const midY = (cur.y + next.y) * 0.5;
    d += ` Q${cur.x.toFixed(1)} ${cur.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/**
 * Smooth S-curve easing for pen-lift transits between disconnected strokes.
 */
export function easeInOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Client-side clean PNG export of the drawing bed and active strokes.
 * Contains ONLY sanitized numeric vector strokes and drafting grid — no webpage chrome or metadata.
 */
export function exportPlotterPng({ strokes, filename = "nguyenanh-plotter-sketch.png" }) {
  if (typeof document === "undefined" || !strokes || strokes.length === 0) return false;
  const scale = 2;
  const w = PLOTTER_VIEWBOX.width;
  const h = PLOTTER_VIEWBOX.height;

  const canvas = document.createElement("canvas");
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  ctx.scale(scale, scale);

  // Deep Technical Navy drafting bed
  ctx.fillStyle = "#0c1924";
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.56);
  grad.addColorStop(0, "rgba(25, 57, 78, 0.72)");
  grad.addColorStop(1, "rgba(12, 25, 36, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Fine minor drafting grid
  ctx.strokeStyle = "rgba(142, 202, 230, 0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let gx = 20; gx < w; gx += 20) {
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
  }
  for (let gy = 20; gy < h; gy += 20) {
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
  }
  ctx.stroke();

  // Major 100-unit grid lines
  ctx.strokeStyle = "rgba(142, 202, 230, 0.16)";
  ctx.beginPath();
  for (let gx = 100; gx < w; gx += 100) {
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
  }
  for (let gy = 100; gy < h; gy += 100) {
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
  }
  ctx.stroke();

  // Render sanitized strokes
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const stroke of strokes) {
    const pathStr = typeof stroke.d === "string" ? stroke.d : pointsToSvgPath(stroke.points);
    if (!pathStr) continue;
    ctx.strokeStyle = stroke.color || "#fff5df";
    ctx.lineWidth = Number(stroke.width) || 5;
    ctx.stroke(new Path2D(pathStr));
  }

  // Trigger user-initiated download cleanly
  const triggerDownload = (url) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (typeof canvas.toBlob === "function") {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      triggerDownload(url);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }, "image/png");
    return true;
  }

  triggerDownload(canvas.toDataURL("image/png"));
  return true;
}
