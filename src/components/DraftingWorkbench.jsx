import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Box, RotateCcw } from "lucide-react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

const DEFAULTS = {
  rotX: 24,
  rotY: -36,
  explode: 0,
};

const LIMITS = {
  rotXMin: -62,
  rotXMax: 72,
  orbitMin: -180,
  orbitMax: 180,
  explodeMin: 0,
  explodeMax: 100,
};

const EPSILON = 0.001;
const DEG2RAD = Math.PI / 180;
const GROUND_Y = -0.96;

const COLORS = {
  sheet: "#FAF8F4",
  inkPrimary: "#161614",
  inkSecondary: "#47453F",
  inkMuted: "#636058",
  hairline: "#D6D0C4",
  gridLine: "rgba(22, 22, 20, 0.055)",
  gridRing: "rgba(22, 22, 20, 0.11)",
  gridAxis: "rgba(22, 22, 20, 0.16)",
  groundShadow: "rgba(22, 22, 20, 0.075)",
  blueprint: "#1B4965",
  wireFill: "rgba(27, 73, 101, 0.06)",
  wireBack: "rgba(27, 73, 101, 0.34)",
  signal: "#B54624",
  signalSoft: "rgba(181, 70, 36, 0.42)",
  guideLine: "rgba(71, 69, 63, 0.55)",
  holeFill: "rgba(22, 22, 20, 0.16)",
};

// Studio 2-light directional setup (normalized right-handed camera space)
const KEY_LIGHT = normalize3([-0.42, 0.78, 0.47]);
const FILL_LIGHT = normalize3([0.62, -0.22, 0.75]);

function createMediaStore(query) {
  function subscribe(notify) {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return () => {};
    }
    const media = window.matchMedia(query);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
  }

  function getSnapshot() {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return false;
    }
    return window.matchMedia(query).matches;
  }

  return { subscribe, getSnapshot, getServerSnapshot: () => false };
}

const reducedMotionStore = createMediaStore(REDUCED_MOTION_QUERY);
const finePointerStore = createMediaStore(FINE_POINTER_QUERY);

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function wrapAngleDeg(deg) {
  let wrapped = ((deg + 180) % 360 + 360) % 360 - 180;
  if (wrapped <= -180) wrapped += 360;
  return wrapped;
}

function normalize3(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function shadeRgb(rgb, factor) {
  const r = clamp(Math.round(rgb[0] * factor), 0, 255);
  const g = clamp(Math.round(rgb[1] * factor), 0, 255);
  const b = clamp(Math.round(rgb[2] * factor), 0, 255);
  return `rgb(${r}, ${g}, ${b})`;
}

// Create a right-handed outward-CCW 3D box mesh centered at (0,0,0)
function createBoxGeometry(w, h, d) {
  const hx = w * 0.5;
  const hy = h * 0.5;
  const hz = d * 0.5;
  const vertices = [
    [-hx, -hy, -hz], // 0: back-bottom-left
    [hx, -hy, -hz],  // 1: back-bottom-right
    [hx, hy, -hz],   // 2: back-top-right
    [-hx, hy, -hz],  // 3: back-top-left
    [-hx, -hy, hz],  // 4: front-bottom-left
    [hx, -hy, hz],   // 5: front-bottom-right
    [hx, hy, hz],    // 6: front-top-right
    [-hx, hy, hz],   // 7: front-top-left
  ];
  // Strict outward CCW winding for right-handed coordinates (+X right, +Y up, +Z out)
  const faces = [
    [4, 5, 6, 7], // +Z front
    [1, 0, 3, 2], // -Z back
    [5, 1, 2, 6], // +X right
    [0, 4, 7, 3], // -X left
    [7, 6, 2, 3], // +Y top
    [0, 1, 5, 4], // -Y bottom
  ];
  return { vertices, faces, halfExtents: [hx, hy, hz] };
}

// Create a right-handed outward-CCW regular N-sided prism aligned along Z axis (snap pin / collar)
function createZPrismGeometry(radius, depth, sides = 8) {
  const hz = depth * 0.5;
  const vertices = [];
  for (let i = 0; i < sides; i += 1) {
    const a = ((i + 0.5) / sides) * Math.PI * 2;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    vertices.push([x, y, hz]);  // front ring: 0..sides-1
  }
  for (let i = 0; i < sides; i += 1) {
    const a = ((i + 0.5) / sides) * Math.PI * 2;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    vertices.push([x, y, -hz]); // back ring: sides..2*sides-1
  }

  const faces = [];
  // Front cap (+Z, CCW)
  const frontCap = [];
  for (let i = 0; i < sides; i += 1) frontCap.push(i);
  faces.push(frontCap);

  // Back cap (-Z, CCW looking from -Z means reverse order)
  const backCap = [];
  for (let i = sides - 1; i >= 0; i -= 1) backCap.push(sides + i);
  faces.push(backCap);

  // Side quads (outward CCW)
  for (let i = 0; i < sides; i += 1) {
    const next = (i + 1) % sides;
    faces.push([i, sides + i, sides + next, next]);
  }

  return { vertices, faces, halfExtents: [radius, radius, hz] };
}

// Procedural 6-part Stick'Em Modular Robotic Joint centered cleanly around (0, 0, 0)
// All sub-parts meet at clean 0.02 machining seams (zero interpenetration -> glitch-free Painter's sort)
function buildAssemblyParts() {
  const armTilt = -16 * DEG2RAD;
  const sinA = Math.sin(armTilt);
  const cosA = Math.cos(armTilt);

  // World visual recentering offset so assembled + exploded silhouette balances inside 4:3 viewport
  const worldShift = [0.22, -0.22, 0];

  const rawParts = [
    {
      id: "hub",
      geometry: createBoxGeometry(0.62, 0.56, 0.64),
      center: [0, 0, 0],
      rotZ: 0,
      color: hexToRgb("#3A3935"), // Deep graphite connector hub
      explodeVec: [0, 0, 0],
      guideAnchor: null,
      showObb: true,
      holes: [],
    },
    {
      id: "main_beam",
      geometry: createBoxGeometry(1.36, 0.34, 0.38),
      center: [-1.01, 0, 0],
      rotZ: 0,
      color: hexToRgb("#EAE5DA"), // Warm drafting stone horizontal structural beam
      explodeVec: [-0.72, 0, 0],
      guideAnchor: [-0.31, 0, 0],
      showObb: true,
      // Subtle Stick'Em socket holes on front (+Z) & back (-Z) faces
      holes: [
        { pos: [-0.42, 0, 0.191], normal: [0, 0, 1], r: 0.068 },
        { pos: [0.0, 0, 0.191], normal: [0, 0, 1], r: 0.068 },
        { pos: [0.42, 0, 0.191], normal: [0, 0, 1], r: 0.068 },
        { pos: [-0.42, 0, -0.191], normal: [0, 0, -1], r: 0.068 },
        { pos: [0.0, 0, -0.191], normal: [0, 0, -1], r: 0.068 },
        { pos: [0.42, 0, -0.191], normal: [0, 0, -1], r: 0.068 },
      ],
    },
    {
      id: "side_collar",
      geometry: createBoxGeometry(0.56, 0.38, 0.44),
      center: [0.61, 0, 0],
      rotZ: 0,
      color: hexToRgb("#D9D2C4"), // Secondary stone collar/clip
      explodeVec: [0.68, 0, 0],
      guideAnchor: [0.31, 0, 0],
      showObb: true,
      holes: [
        { pos: [0.04, 0, 0.221], normal: [0, 0, 1], r: 0.065 },
        { pos: [0.04, 0, -0.221], normal: [0, 0, -1], r: 0.065 },
      ],
    },
    {
      id: "linkage_arm",
      geometry: createBoxGeometry(0.32, 1.08, 0.36),
      // Lowest rotated corner sits cleanly above hub top (y = +0.28)
      center: [-sinA * 0.56, 0.36 + cosA * 0.56, 0],
      rotZ: armTilt,
      color: hexToRgb("#1B4965"), // Blueprint Cobalt angled linkage arm
      explodeVec: [-sinA * 0.78, cosA * 0.78, 0],
      guideAnchor: [0, 0.28, 0],
      showObb: true,
      holes: [
        { pos: [0, 0.28, 0.181], normal: [0, 0, 1], r: 0.066 },
        { pos: [0, -0.24, 0.181], normal: [0, 0, 1], r: 0.066 },
        { pos: [0, 0.28, -0.181], normal: [0, 0, -1], r: 0.066 },
        { pos: [0, -0.24, -0.181], normal: [0, 0, -1], r: 0.066 },
      ],
    },
    {
      id: "snap_pin",
      geometry: createZPrismGeometry(0.21, 0.26, 8),
      center: [0, 0, 0.47],
      rotZ: 0,
      color: hexToRgb("#B54624"), // Signal Vermilion actuator cap / snap pin
      explodeVec: [0, 0, 0.78],
      guideAnchor: [0, 0, 0.32],
      showObb: true,
      holes: [{ pos: [0, 0, 0.131], normal: [0, 0, 1], r: 0.078 }],
    },
    {
      id: "rear_collar",
      geometry: createZPrismGeometry(0.22, 0.2, 8),
      center: [0, 0, -0.44],
      rotZ: 0,
      color: hexToRgb("#54524C"), // Graphite rear locking collar
      explodeVec: [0, 0, -0.68],
      guideAnchor: [0, 0, -0.32],
      showObb: false,
      holes: [],
    },
  ];

  return rawParts.map((part) => ({
    ...part,
    center: [
      part.center[0] + worldShift[0],
      part.center[1] + worldShift[1],
      part.center[2] + worldShift[2],
    ],
    guideAnchor: part.guideAnchor
      ? [
          part.guideAnchor[0] + worldShift[0],
          part.guideAnchor[1] + worldShift[1],
          part.guideAnchor[2] + worldShift[2],
        ]
      : null,
  }));
}

const ASSEMBLY_PARTS = buildAssemblyParts();

const OBB_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

function createCameraTransform(rotXDeg, rotYDeg, explode, width, height) {
  const rx = rotXDeg * DEG2RAD;
  const ry = rotYDeg * DEG2RAD;
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);

  // Pull back smoothly as parts explode so full silhouette stays generously framed
  const camDist = 6.0 + explode * 1.45;
  const fovScale = Math.min(width, height) * 1.58;
  const cx = width * 0.5;
  const cy = height * 0.51;

  function toView(p) {
    // Rotate Y (turntable yaw), then X (pitch)
    const x1 = p[0] * cosY + p[2] * sinY;
    const z1 = -p[0] * sinY + p[2] * cosY;
    const y2 = p[1] * cosX - z1 * sinX;
    const z2 = p[1] * sinX + z1 * cosX;
    return [x1, y2, z2];
  }

  function projectView(vp) {
    const denom = Math.max(0.6, camDist - vp[2]);
    const k = fovScale / denom;
    return {
      x: cx + vp[0] * k,
      y: cy - vp[1] * k,
      z: vp[2],
      scale: k,
    };
  }

  function projectWorld(p) {
    return projectView(toView(p));
  }

  return { toView, projectView, projectWorld, camDist };
}

function transformLocalPoint(p, part, explode) {
  let x = p[0];
  let y = p[1];
  const z = p[2];
  if (part.rotZ !== 0) {
    const c = Math.cos(part.rotZ);
    const s = Math.sin(part.rotZ);
    const rx = x * c - y * s;
    const ry = x * s + y * c;
    x = rx;
    y = ry;
  }
  return [
    x + part.center[0] + part.explodeVec[0] * explode,
    y + part.center[1] + part.explodeVec[1] * explode,
    z + part.center[2] + part.explodeVec[2] * explode,
  ];
}

function drawDraftingBackdrop(ctx, width, height) {
  ctx.fillStyle = COLORS.sheet;
  ctx.fillRect(0, 0, width, height);

  const step = 24;
  ctx.strokeStyle = COLORS.gridLine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = step; x < width; x += step) {
    const px = Math.floor(x) + 0.5;
    ctx.moveTo(px, 0);
    ctx.lineTo(px, height);
  }
  for (let y = step; y < height; y += step) {
    const py = Math.floor(y) + 0.5;
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
  }
  ctx.stroke();

  // Corner drafting brackets
  const m = 8.5;
  const tick = 7;
  ctx.strokeStyle = COLORS.hairline;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(m, m + tick);
  ctx.lineTo(m, m);
  ctx.lineTo(m + tick, m);
  ctx.moveTo(width - m - tick, m);
  ctx.lineTo(width - m, m);
  ctx.lineTo(width - m, m + tick);
  ctx.moveTo(m, height - m - tick);
  ctx.lineTo(m, height - m);
  ctx.lineTo(m + tick, height - m);
  ctx.moveTo(width - m - tick, height - m);
  ctx.lineTo(width - m, height - m);
  ctx.lineTo(width - m, height - m - tick);
  ctx.stroke();
}

function drawIsometricGround(ctx, cam, explode, isSolid) {
  const ringRadius = 1.65 + explode * 0.45;
  const segments = 48;

  ctx.save();
  // Outer isometric calibration ring
  ctx.strokeStyle = COLORS.gridRing;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    const pt = cam.projectWorld([Math.cos(a) * ringRadius, GROUND_Y, Math.sin(a) * ringRadius]);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();

  // Inner reference ring
  const innerR = ringRadius * 0.52;
  ctx.setLineDash([3, 4]);
  ctx.beginPath();
  for (let i = 0; i <= segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    const pt = cam.projectWorld([Math.cos(a) * innerR, GROUND_Y, Math.sin(a) * innerR]);
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Crossed X / Z datum axes on ground plane
  const ax = ringRadius * 1.1;
  const xNeg = cam.projectWorld([-ax, GROUND_Y, 0]);
  const xPos = cam.projectWorld([ax, GROUND_Y, 0]);
  const zNeg = cam.projectWorld([0, GROUND_Y, -ax]);
  const zPos = cam.projectWorld([0, GROUND_Y, ax]);
  ctx.strokeStyle = COLORS.gridAxis;
  ctx.beginPath();
  ctx.moveTo(xNeg.x, xNeg.y);
  ctx.lineTo(xPos.x, xPos.y);
  ctx.moveTo(zNeg.x, zNeg.y);
  ctx.lineTo(zPos.x, zPos.y);
  ctx.stroke();

  // Projected ground contact shadows beneath each part in Solid mode
  if (isSolid) {
    ctx.fillStyle = COLORS.groundShadow;
    for (let i = 0; i < ASSEMBLY_PARTS.length; i += 1) {
      const part = ASSEMBLY_PARTS[i];
      const verts = part.geometry.vertices;
      let minX = Infinity;
      let maxX = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;
      for (let v = 0; v < verts.length; v += 1) {
        const w = transformLocalPoint(verts[v], part, explode);
        if (w[0] < minX) minX = w[0];
        if (w[0] > maxX) maxX = w[0];
        if (w[2] < minZ) minZ = w[2];
        if (w[2] > maxZ) maxZ = w[2];
      }
      const padS = 0.03;
      const corners = [
        [minX - padS, GROUND_Y, minZ - padS],
        [maxX + padS, GROUND_Y, minZ - padS],
        [maxX + padS, GROUND_Y, maxZ + padS],
        [minX - padS, GROUND_Y, maxZ + padS],
      ].map((p) => cam.projectWorld(p));
      ctx.beginPath();
      ctx.moveTo(corners[0].x, corners[0].y);
      for (let j = 1; j < corners.length; j += 1) ctx.lineTo(corners[j].x, corners[j].y);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawExplodeGuides(ctx, cam, explode) {
  if (explode <= 0.015) return;

  ctx.save();
  ctx.strokeStyle = COLORS.guideLine;
  ctx.lineWidth = 1.1;
  ctx.setLineDash([4, 4]);

  for (let i = 0; i < ASSEMBLY_PARTS.length; i += 1) {
    const part = ASSEMBLY_PARTS[i];
    if (!part.guideAnchor) continue;
    const partCenter = transformLocalPoint([0, 0, 0], part, explode);
    const pStart = cam.projectWorld(part.guideAnchor);
    const pEnd = cam.projectWorld(partCenter);

    ctx.beginPath();
    ctx.moveTo(pStart.x, pStart.y);
    ctx.lineTo(pEnd.x, pEnd.y);
    ctx.stroke();

    // Small endpoint alignment ticks
    ctx.setLineDash([]);
    ctx.fillStyle = COLORS.blueprint;
    ctx.beginPath();
    ctx.arc(pStart.x, pStart.y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.setLineDash([4, 4]);
  }
  ctx.restore();
}

function drawObbBounds(ctx, cam, explode) {
  const pad = 0.055;
  ctx.save();

  for (let pIdx = 0; pIdx < ASSEMBLY_PARTS.length; pIdx += 1) {
    const part = ASSEMBLY_PARTS[pIdx];
    if (!part.showObb) continue;

    const [hx, hy, hz] = part.geometry.halfExtents;
    const px = hx + pad;
    const py = hy + pad;
    const pz = hz + pad;

    const localCorners = [
      [-px, -py, -pz],
      [px, -py, -pz],
      [px, py, -pz],
      [-px, py, -pz],
      [-px, -py, pz],
      [px, -py, pz],
      [px, py, pz],
      [-px, py, pz],
    ];

    const worldCorners = localCorners.map((c) => transformLocalPoint(c, part, explode));
    const viewCorners = worldCorners.map((w) => cam.toView(w));
    const screenCorners = viewCorners.map((v) => cam.projectView(v));

    // Average Z to slightly fade back edges vs crisp front edges
    let avgZ = 0;
    for (let i = 0; i < viewCorners.length; i += 1) avgZ += viewCorners[i][2];
    avgZ /= viewCorners.length;

    // Dashed OBB edges
    ctx.lineWidth = 1.15;
    ctx.setLineDash([4, 3]);
    for (let e = 0; e < OBB_EDGES.length; e += 1) {
      const [i0, i1] = OBB_EDGES[e];
      const edgeZ = (viewCorners[i0][2] + viewCorners[i1][2]) * 0.5;
      ctx.strokeStyle = edgeZ >= avgZ ? COLORS.signal : COLORS.signalSoft;
      ctx.beginPath();
      ctx.moveTo(screenCorners[i0].x, screenCorners[i0].y);
      ctx.lineTo(screenCorners[i1].x, screenCorners[i1].y);
      ctx.stroke();
    }

    // Crisp solid corner brackets along each edge endpoint
    ctx.setLineDash([]);
    ctx.strokeStyle = COLORS.signal;
    ctx.lineWidth = 1.75;
    const frac = 0.16;
    ctx.beginPath();
    for (let e = 0; e < OBB_EDGES.length; e += 1) {
      const [i0, i1] = OBB_EDGES[e];
      const a = screenCorners[i0];
      const b = screenCorners[i1];
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + (b.x - a.x) * frac, a.y + (b.y - a.y) * frac);
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x + (a.x - b.x) * frac, b.y + (a.y - b.y) * frac);
    }
    ctx.stroke();
  }

  ctx.restore();
}

const PART_NAMES = {
  main_beam: "Main Beam", hub: "Central Hub", linkage_arm: "Linkage Arm",
  snap_pin: "Actuator Pin", side_collar: "Side Collar", rear_collar: "Rear Collar",
};

// Projected convex faces have consistent winding. Test nearest visible faces first.
function pickPart(faces, point) {
  if (!point) return null;
  for (let i = faces.length - 1; i >= 0; i--) {
    const { pts, facingCamera, part } = faces[i];
    if (!facingCamera) continue;
    let side = 0;
    for (let j = 0; j < pts.length; j++) {
      const a = pts[j];
      const b = pts[(j + 1) % pts.length];
      const cross = (b.x - a.x) * (point.y - a.y) - (b.y - a.y) * (point.x - a.x);
      if (cross * side < 0) { side = 0; break; }
      if (cross) side = Math.sign(cross);
    }
    if (side) return part;
  }
  return null;
}

function drawCallout(ctx, point, part, width, height) {
  const label = PART_NAMES[part.id];
  ctx.save();
  ctx.font = '500 11px "JetBrains Mono", monospace';
  const w = Math.ceil(ctx.measureText(label).width) + 18;
  const right = point.x < width / 2;
  const x = right ? width - w - 14 : 14;
  const y = Math.round(point.y < height / 2 ? height - 39 : 43);
  const end = right ? x : x + w;
  ctx.strokeStyle = COLORS.signal;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(point.x, point.y);
  ctx.lineTo(end + (right ? -16 : 16), y + 11);
  ctx.lineTo(end, y + 11);
  ctx.stroke();
  ctx.fillStyle = COLORS.sheet;
  ctx.fillRect(x, y, w, 22);
  ctx.strokeRect(x + 0.5, y + 0.5, w, 22);
  ctx.beginPath();
  ctx.arc(point.x, point.y, 3, 0, 2 * Math.PI);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = COLORS.inkPrimary;
  ctx.fillText(label, x + 9, y + 15);
  ctx.restore();
}

function drawAssembly3D(ctx, width, height, state, renderMode, showObb, pointer) {
  drawDraftingBackdrop(ctx, width, height);

  const isSolid = renderMode === "solid";
  const cam = createCameraTransform(state.rotX, state.rotY, state.explode, width, height);

  // 1. Isometric ground grid & soft shadow projection
  drawIsometricGround(ctx, cam, state.explode, isSolid);

  // 2. Dashed exploded assembly alignment guides
  drawExplodeGuides(ctx, cam, state.explode);

  // 3. Collect all polygons across all 6 parts for Painter's algorithm Z-sorting
  const drawList = [];
  const wireNodes = isSolid ? null : [];

  for (let pIdx = 0; pIdx < ASSEMBLY_PARTS.length; pIdx += 1) {
    const part = ASSEMBLY_PARTS[pIdx];
    const { vertices, faces } = part.geometry;

    const viewVerts = vertices.map((v) => cam.toView(transformLocalPoint(v, part, state.explode)));
    const projVerts = viewVerts.map((v) => cam.projectView(v));

    if (!isSolid) {
      for (let i = 0; i < projVerts.length; i += 1) wireNodes.push(projVerts[i]);
    }

    // Precompute transformed mounting holes for this part (Solid mode only)
    const partHoles =
      isSolid && part.holes.length > 0
        ? part.holes.map((hole) => {
            const worldCenter = transformLocalPoint(hole.pos, part, state.explode);
            const worldNormalTip = transformLocalPoint(
              [
                hole.pos[0] + hole.normal[0],
                hole.pos[1] + hole.normal[1],
                hole.pos[2] + hole.normal[2],
              ],
              part,
              state.explode
            );
            const vc = cam.toView(worldCenter);
            const vnTip = cam.toView(worldNormalTip);
            const vn = normalize3([vnTip[0] - vc[0], vnTip[1] - vc[1], vnTip[2] - vc[2]]);
            return { hole, vc, vn, worldCenter };
          })
        : null;

    for (let fIdx = 0; fIdx < faces.length; fIdx += 1) {
      const idxList = faces[fIdx];
      const v0 = viewVerts[idxList[0]];
      const v1 = viewVerts[idxList[1]];
      const v2 = viewVerts[idxList[2]];

      // Face outward normal via cross product
      const e1x = v1[0] - v0[0];
      const e1y = v1[1] - v0[1];
      const e1z = v1[2] - v0[2];
      const e2x = v2[0] - v0[0];
      const e2y = v2[1] - v0[1];
      const e2z = v2[2] - v0[2];

      const nx = e1y * e2z - e1z * e2y;
      const ny = e1z * e2x - e1x * e2z;
      const nz = e1x * e2y - e1y * e2x;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const fnx = nx / nLen;
      const fny = ny / nLen;
      const fnz = nz / nLen;

      // Face centroid in view space
      let cx = 0;
      let cy = 0;
      let cz = 0;
      for (let k = 0; k < idxList.length; k += 1) {
        const vv = viewVerts[idxList[k]];
        cx += vv[0];
        cy += vv[1];
        cz += vv[2];
      }
      const invCount = 1 / idxList.length;
      cx *= invCount;
      cy *= invCount;
      cz *= invCount;

      // Vector from face centroid to camera (0, 0, camDist)
      const vx = -cx;
      const vy = -cy;
      const vz = cam.camDist - cz;
      const facingCamera = fnx * vx + fny * vy + fnz * vz > 0;

      if (isSolid && !facingCamera) continue;

      // Radial distance squared from camera for accurate perspective Painter's sort
      const distSq = cx * cx + cy * cy + vz * vz;

      let fillStyle = COLORS.wireFill;
      if (isSolid) {
        const keyDot = Math.max(0, fnx * KEY_LIGHT[0] + fny * KEY_LIGHT[1] + fnz * KEY_LIGHT[2]);
        const fillDot = Math.max(0, fnx * FILL_LIGHT[0] + fny * FILL_LIGHT[1] + fnz * FILL_LIGHT[2]);
        const shade = 0.62 + keyDot * 0.44 + fillDot * 0.14;
        fillStyle = shadeRgb(part.color, shade);
      }

      // Attach any mounting holes lying on this visible face
      let faceHoles = null;
      if (partHoles && facingCamera) {
        for (let hIdx = 0; hIdx < partHoles.length; hIdx += 1) {
          const item = partHoles[hIdx];
          if (item.vn[0] * fnx + item.vn[1] * fny + item.vn[2] * fnz > 0.96) {
            if (!faceHoles) faceHoles = [];
            faceHoles.push({ part, hole: item.hole });
          }
        }
      }

      drawList.push({
        part,
        pts: idxList.map((idx) => projVerts[idx]),
        distSq,
        facingCamera,
        fillStyle,
        faceHoles,
      });
    }
  }

  // Painter's algorithm: draw farthest faces first (descending camera distance)
  drawList.sort((a, b) => b.distSq - a.distSq);

  ctx.save();
  const hovered = pickPart(drawList, pointer);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  for (let i = 0; i < drawList.length; i += 1) {
    const face = drawList[i];
    const pts = face.pts;
    const selected = hovered === face.part;

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let k = 1; k < pts.length; k += 1) ctx.lineTo(pts[k].x, pts[k].y);
    ctx.closePath();

    if (isSolid) {
      ctx.fillStyle = face.fillStyle;
      ctx.fill();
      ctx.strokeStyle = selected ? COLORS.signal : COLORS.inkPrimary;
      ctx.lineWidth = selected ? 2 : 1.25;
      ctx.stroke();

      // Clip a narrow highlight to the lit, upper-left bevel.
      if (!selected) {
        ctx.save();
        ctx.clip();
        ctx.beginPath();
        for (let j = 0; j < pts.length; j++) {
          const a = pts[j];
          const b = pts[(j + 1) % pts.length];
          if (b.y - a.y > b.x - a.x) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
        ctx.strokeStyle = "rgba(255, 252, 238, 0.54)";
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.restore();
      }

      // Render crisp projected Stick'Em mounting hole sockets on visible faces
      if (face.faceHoles) {
        for (let h = 0; h < face.faceHoles.length; h += 1) {
          const { part, hole } = face.faceHoles[h];
          const ringSteps = 12;
          ctx.beginPath();
          for (let s = 0; s <= ringSteps; s += 1) {
            const ang = (s / ringSteps) * Math.PI * 2;
            const lx = hole.pos[0] + Math.cos(ang) * hole.r;
            const ly = hole.pos[1] + Math.sin(ang) * hole.r;
            const lz = hole.pos[2];
            const sp = cam.projectWorld(transformLocalPoint([lx, ly, lz], part, state.explode));
            if (s === 0) ctx.moveTo(sp.x, sp.y);
            else ctx.lineTo(sp.x, sp.y);
          }
          ctx.closePath();
          ctx.fillStyle = COLORS.holeFill;
          ctx.fill();
          ctx.strokeStyle = COLORS.inkPrimary;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    } else {
      ctx.fillStyle = COLORS.wireFill;
      ctx.fill();
      if (face.facingCamera) {
        ctx.setLineDash([]);
        ctx.strokeStyle = selected ? COLORS.signal : COLORS.blueprint;
        ctx.lineWidth = selected ? 2 : 1.15;
      } else {
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = COLORS.wireBack;
        ctx.lineWidth = 0.75;
      }
      ctx.stroke();
    }
  }

  // Visible vertex nodes in Wireframe mode
  if (!isSolid && wireNodes) {
    ctx.setLineDash([]);
    ctx.fillStyle = COLORS.blueprint;
    for (let i = 0; i < wireNodes.length; i += 1) {
      const node = wireNodes[i];
      ctx.beginPath();
      ctx.arc(node.x, node.y, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // 4. Optional 3D Compound OBB Bounding Box Overlay
  if (showObb) {
    drawObbBounds(ctx, cam, state.explode);
  }
  if (hovered) drawCallout(ctx, pointer, hovered, width, height);
}

export default function DraftingWorkbench({ workbench, phase }) {
  const uid = useId();
  const [manualMode, setRenderMode] = useState(null);
  const [manualBounds, setShowObb] = useState(null);
  const renderMode = manualMode ?? (phase === 1 ? "wireframe" : "solid");
  const showObb = manualBounds ?? (phase > 0);

  const reducedMotion = useSyncExternalStore(
    reducedMotionStore.subscribe,
    reducedMotionStore.getSnapshot,
    reducedMotionStore.getServerSnapshot
  );
  const hasFinePointer = useSyncExternalStore(
    finePointerStore.subscribe,
    finePointerStore.getSnapshot,
    finePointerStore.getServerSnapshot
  );

  const containerRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const canvasRef = useRef(null);
  const solidTabRef = useRef(null);
  const wireframeTabRef = useRef(null);

  // Direct DOM refs — zero React setState during pointer drag or rAF frames
  const coordRef = useRef(null);
  const statusPillRef = useRef(null);
  const explodeInputRef = useRef(null);
  const explodeValueRef = useRef(null);
  const orbitInputRef = useRef(null);
  const orbitValueRef = useRef(null);

  // Mutable 3D engine & animation state (accessed only in effects, handlers, rAF)
  const targetRef = useRef({ ...DEFAULTS });
  const currentRef = useRef({ ...DEFAULTS });
  const velocityRef = useRef({ x: 0, y: 0 });
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const renderModeRef = useRef("solid");
  const showObbRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const isVisibleRef = useRef(false);
  const driftRef = useRef(0);
  const hoverRef = useRef(null);
  const rafIdRef = useRef(null);
  const lastFrameRef = useRef(0);
  const dragRef = useRef({
    active: false,
    isTouch: false,
    touchAxis: null,
    pointerId: null,
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    lastTime: 0,
  });
  const requestDrawRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvasWrap = canvasWrapRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvasWrap || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    function cancelLoop() {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      lastFrameRef.current = 0;
    }

    const story = container.closest(".joint-story") ?? container;
    let progress = 0;
    let targetProgress = 0;
    let scrollDirty = true;
    function markScroll() {
      scrollDirty = true;
      hoverRef.current = null;
    }

    function write(node, value) {
      if (node && node.textContent !== value) node.textContent = value;
    }

    function syncReadoutsDom(view) {
      const orbit = Math.round(wrapAngleDeg(targetRef.current.rotY));
      const pct = Math.round(targetRef.current.explode * 100);
      const effective = Math.round(view.explode * 100);
      write(coordRef.current, `RX ${Math.round(view.rotX)}° · RY ${Math.round(wrapAngleDeg(view.rotY))}°`);
      const input = orbitInputRef.current;
      if (input && input !== document.activeElement && input.valueAsNumber !== orbit) {
        input.value = String(orbit);
      }
      write(orbitValueRef.current, `${orbit}°`);
      write(explodeValueRef.current, `${pct}%`);
      write(statusPillRef.current, effective ? `${ASSEMBLY_PARTS.length}P · ${effective}%` : `${ASSEMBLY_PARTS.length} PARTS`);
    }

    function drawFrame() {
      const { width, height, dpr } = sizeRef.current;
      if (width <= 0 || height <= 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const base = currentRef.current;
      const view = {
        rotX: base.rotX,
        rotY: base.rotY + driftRef.current + 72 * progress,
        explode: Math.min(1, base.explode + 0.74 * Math.pow(Math.sin(Math.PI * progress), 2)),
      };
      drawAssembly3D(ctx, width, height, view, renderModeRef.current, showObbRef.current, hoverRef.current);
      syncReadoutsDom(view);
    }

    function snapCurrentToTarget() {
      currentRef.current.rotX = targetRef.current.rotX;
      currentRef.current.rotY = targetRef.current.rotY;
      currentRef.current.explode = targetRef.current.explode;
      velocityRef.current.x = 0;
      velocityRef.current.y = 0;
    }

    function tick(now) {
      rafIdRef.current = null;
      if (!isVisibleRef.current || reducedMotionRef.current) {
        lastFrameRef.current = 0;
        return;
      }

      const dt = lastFrameRef.current
        ? clamp((now - lastFrameRef.current) / 1000, 0.004, 0.05)
        : 1 / 60;
      lastFrameRef.current = now;
      const frameScale = dt * 60;

      const t = targetRef.current;
      const c = currentRef.current;
      const v = velocityRef.current;

      if (scrollDirty) {
        const rect = story.getBoundingClientRect();
        targetProgress = clamp((window.innerHeight * 0.5 - rect.top) / rect.height, 0, 1);
        scrollDirty = false;
      }
      progress += (targetProgress - progress) * (1 - Math.exp(-dt * 12));
      if (!dragRef.current.active && !orbitInputRef.current?.matches(":active")) {
        driftRef.current = wrapAngleDeg(driftRef.current + 0.0022 * frameScale / DEG2RAD);
      }

      // Inertial decay after pointer release
      if (!dragRef.current.active && (Math.abs(v.x) >= EPSILON || Math.abs(v.y) >= EPSILON)) {
        t.rotY += v.x * frameScale;
        t.rotX = clamp(t.rotX + v.y * frameScale, LIMITS.rotXMin, LIMITS.rotXMax);
        const decay = Math.pow(0.92, frameScale);
        v.x *= decay;
        v.y *= decay;
        if (Math.abs(v.x) < EPSILON) v.x = 0;
        if (Math.abs(v.y) < EPSILON) v.y = 0;
      }

      const alpha = 1 - Math.exp(-dt * 16);
      c.rotX += (t.rotX - c.rotX) * alpha;
      c.rotY += (t.rotY - c.rotY) * alpha;
      c.explode += (t.explode - c.explode) * alpha;

      drawFrame();
      rafIdRef.current = requestAnimationFrame(tick);
    }

    function requestDraw(immediate = false) {
      if (reducedMotionRef.current || immediate) {
        cancelLoop();
        snapCurrentToTarget();
        drawFrame();
      }
      if (!isVisibleRef.current || reducedMotionRef.current) return;

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    }

    // Reduced motion uses a single on-demand frame for pointer input.
    requestDrawRef.current = (immediate = false) => {
      if (!reducedMotion || immediate) return requestDraw(immediate);
      if (isVisibleRef.current && rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null;
          requestDraw();
        });
      }
    };

    function syncCanvasSize() {
      const rect = canvasWrap.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (
        sizeRef.current.width !== width ||
        sizeRef.current.height !== height ||
        sizeRef.current.dpr !== dpr
      ) {
        markScroll();
        sizeRef.current = { width, height, dpr };
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        drawFrame();
      }
    }

    const resizeObserver = new ResizeObserver(() => syncCanvasSize());
    resizeObserver.observe(canvasWrap);

    reducedMotionRef.current = reducedMotion;
    if (reducedMotion) driftRef.current = 0;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisibleRef.current = entry.isIntersecting;
      markScroll();
      if (entry.isIntersecting) {
        if (!reducedMotion) window.addEventListener("scroll", markScroll, { passive: true });
        requestDraw();
      } else {
        window.removeEventListener("scroll", markScroll);
        velocityRef.current.x = 0;
        velocityRef.current.y = 0;
        cancelLoop();
      }
    });
    intersectionObserver.observe(canvasWrap);

    syncCanvasSize();
    drawFrame();

    return () => {
      cancelLoop();
      requestDrawRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("scroll", markScroll);
      isVisibleRef.current = false;
    };
  }, [reducedMotion]);

  useEffect(() => {
    renderModeRef.current = renderMode;
    showObbRef.current = showObb;
    reducedMotionRef.current = reducedMotion;
    requestDrawRef.current?.(true);
  }, [renderMode, showObb, reducedMotion]);

  function handleExplodeChange(event) {
    const pct = Number(event.target.value);
    targetRef.current.explode = clamp(pct / 100, 0, 1);
    if (explodeValueRef.current) explodeValueRef.current.textContent = `${Math.round(pct)}%`;
    requestDrawRef.current?.(false);
  }

  function handleOrbitChange(event) {
    currentRef.current.rotY += driftRef.current;
    driftRef.current = 0;
    const deg = Number(event.target.value);
    velocityRef.current.x = 0;
    velocityRef.current.y = 0;
    // Align current yaw to closest equivalent revolution to avoid 360-degree jumps
    const currentWrapped = wrapAngleDeg(currentRef.current.rotY);
    currentRef.current.rotY = currentWrapped;
    targetRef.current.rotY = deg;
    if (orbitValueRef.current) orbitValueRef.current.textContent = `${Math.round(deg)}°`;
    requestDrawRef.current?.(false);
  }

  function handleReset() {
    setRenderMode(null);
    setShowObb(null);
    currentRef.current.rotY += driftRef.current;
    driftRef.current = 0;
    velocityRef.current.x = 0;
    velocityRef.current.y = 0;
    currentRef.current.rotY = wrapAngleDeg(currentRef.current.rotY);
    targetRef.current.rotX = DEFAULTS.rotX;
    targetRef.current.rotY = DEFAULTS.rotY;
    targetRef.current.explode = DEFAULTS.explode;
    if (explodeInputRef.current) explodeInputRef.current.value = String(DEFAULTS.explode * 100);
    if (orbitInputRef.current) orbitInputRef.current.value = String(DEFAULTS.rotY);
    requestDrawRef.current?.(false);
  }

  function handleTabKeyDown(event) {
    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowLeft" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      const next =
        event.key === "Home"
          ? "solid"
          : event.key === "End"
            ? "wireframe"
            : renderMode === "solid"
              ? "wireframe"
              : "solid";
      setRenderMode(next);
      (next === "solid" ? solidTabRef.current : wireframeTabRef.current)?.focus();
    }
  }

  function handlePointerDown(event) {
    const canvas = canvasRef.current;
    if (!canvas) return;

    hoverRef.current = null;
    const isTouch = event.pointerType === "touch";
    velocityRef.current.x = 0;
    velocityRef.current.y = 0;

    dragRef.current = {
      active: true,
      isTouch,
      touchAxis: null,
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      lastTime: performance.now(),
    };

    if (!isTouch && hasFinePointer) {
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(event.pointerId);
    }
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;
    if (!drag.active && hasFinePointer && event.pointerType !== "touch") {
      hoverRef.current = { x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY };
      if (reducedMotion) requestDrawRef.current?.();
      return;
    }
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const now = performance.now();
    const dx = event.clientX - drag.lastX;
    const dy = event.clientY - drag.lastY;

    // On touch devices, never block vertical scrolling: only honor clear horizontal swipe
    if (drag.isTouch) {
      if (!drag.touchAxis) {
        const totalX = Math.abs(event.clientX - drag.startX);
        const totalY = Math.abs(event.clientY - drag.startY);
        if (totalX < 6 && totalY < 6) return;
        drag.touchAxis = totalX > totalY * 1.35 ? "x" : "y";
      }
      if (drag.touchAxis !== "x") return;

      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.lastTime = now;
      targetRef.current.rotY += dx * 0.55;
      requestDrawRef.current?.(false);
      return;
    }

    const dtMs = Math.max(8, now - drag.lastTime);
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    drag.lastTime = now;

    const deltaRotY = dx * 0.58;
    const deltaRotX = dy * 0.45;
    targetRef.current.rotY += deltaRotY;
    targetRef.current.rotX = clamp(
      targetRef.current.rotX + deltaRotX,
      LIMITS.rotXMin,
      LIMITS.rotXMax
    );

    if (!reducedMotionRef.current) {
      const frameNorm = 16.67 / dtMs;
      velocityRef.current.x = clamp(deltaRotY * frameNorm, -6, 6);
      velocityRef.current.y = clamp(deltaRotX * frameNorm, -4.5, 4.5);
    }

    requestDrawRef.current?.(false);
  }

  function handlePointerEnd(event) {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    drag.active = false;
    drag.pointerId = null;
    drag.touchAxis = null;

    const canvas = canvasRef.current;
    if (canvas && !drag.isTouch && hasFinePointer) {
      canvas.style.cursor = "grab";
      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    }

    // Kick inertial coasting if pointer was moving right before release
    if (!reducedMotionRef.current && !drag.isTouch) {
      if (performance.now() - drag.lastTime > 60) {
        velocityRef.current.x = 0;
        velocityRef.current.y = 0;
      }
      requestDrawRef.current?.(false);
    }
  }

  const sliderClass =
    "h-11 w-full cursor-pointer appearance-none bg-transparent " +
    "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-hairline " +
    "[&::-webkit-slider-thumb]:-mt-[5px] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none " +
    "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-sheet " +
    "[&::-webkit-slider-thumb]:bg-blueprint [&::-webkit-slider-thumb]:shadow-[0_1px_3px_rgba(22,22,20,0.28)] " +
    "[&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 hover:[&::-webkit-slider-thumb]:scale-110 " +
    "[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-hairline " +
    "[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 " +
    "[&::-moz-range-thumb]:border-sheet [&::-moz-range-thumb]:bg-blueprint";

  const solidTabId = `${uid}-tab-solid`;
  const wireTabId = `${uid}-tab-wire`;
  const panelId = `${uid}-panel`;
  const explodeInputId = `${uid}-explode`;
  const orbitInputId = `${uid}-orbit`;

  const solidLabel = workbench.modes?.solid ?? "Solid";
  const wireframeLabel = workbench.modes?.wireframe ?? "Wireframe";

  return (
    <div ref={containerRef} className="flex flex-col">
      {/* Top Instrument Bar */}
      <div className="flex min-h-[60px] flex-wrap items-center justify-between gap-2 border-b border-hairline bg-recessed/55 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Solid / Wireframe segmented switch */}
          <div
            role="tablist"
            aria-label="3D shading mode"
            onKeyDown={handleTabKeyDown}
            className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-studio-sm border border-hairline bg-recessed p-0.5"
          >
            <button
              ref={solidTabRef}
              id={solidTabId}
              type="button"
              role="tab"
              aria-selected={renderMode === "solid"}
              aria-controls={panelId}
              tabIndex={renderMode === "solid" ? 0 : -1}
              onClick={() => setRenderMode("solid")}
              className={`tabular-nums-mono inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] px-2.5 text-[11px] font-medium transition-colors sm:min-h-[36px] sm:text-xs ${
                renderMode === "solid"
                  ? "border border-hairline bg-sheet text-ink-primary shadow-[0_1px_2px_rgba(22,22,20,0.06)]"
                  : "border border-transparent text-ink-muted hover:text-ink-primary"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  renderMode === "solid" ? "bg-blueprint" : "bg-hairline"
                }`}
              />
              {solidLabel}
            </button>
            <button
              ref={wireframeTabRef}
              id={wireTabId}
              type="button"
              role="tab"
              aria-selected={renderMode === "wireframe"}
              aria-controls={panelId}
              tabIndex={renderMode === "wireframe" ? 0 : -1}
              onClick={() => setRenderMode("wireframe")}
              className={`tabular-nums-mono inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] px-2.5 text-[11px] font-medium transition-colors sm:min-h-[36px] sm:text-xs ${
                renderMode === "wireframe"
                  ? "border border-hairline bg-sheet text-ink-primary shadow-[0_1px_2px_rgba(22,22,20,0.06)]"
                  : "border border-transparent text-ink-muted hover:text-ink-primary"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  renderMode === "wireframe" ? "bg-blueprint" : "bg-hairline"
                }`}
              />
              {wireframeLabel}
            </button>
          </div>

          {/* 3D Compound OBB Bounds toggle */}
          <button
            type="button"
            aria-pressed={showObb}
            onClick={() => setShowObb(!showObb)}
            className={`tabular-nums-mono inline-flex min-h-[44px] items-center gap-1.5 rounded-studio-sm border px-2.5 text-[11px] font-medium transition-colors sm:min-h-[36px] sm:text-xs ${
              showObb
                ? "border-signal/45 bg-signal/10 text-signal"
                : "border-hairline bg-sheet text-ink-secondary hover:bg-recessed hover:text-ink-primary"
            }`}
          >
            <Box size={13} aria-hidden="true" />
            {workbench.obbLabel}
          </button>
        </div>

        {/* Part / Explode Status Pill */}
        <span
          ref={statusPillRef}
          aria-live="polite"
          className="tabular-nums-mono inline-flex shrink-0 items-center rounded-studio-sm border border-hairline bg-sheet px-2 py-1 text-[10px] font-medium text-ink-muted"
        />
      </div>

      {/* 3D Canvas Viewport */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={renderMode === "solid" ? solidTabId : wireTabId}
        ref={canvasWrapRef}
        className="surface-drafting-grid relative aspect-[4/3] w-full min-h-[240px] select-none bg-sheet"
      >
        <canvas
          ref={canvasRef}
          aria-label="Stick'Em 3D robotic joint interactive assembly viewer"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            hoverRef.current = null;
            if (reducedMotion) requestDrawRef.current?.();
          }}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`block h-full w-full touch-pan-y ${
            hasFinePointer ? "cursor-grab" : "cursor-default"
          }`}
        />

        {/* Direct DOM-ref 3D Rotation Readout (0 React re-renders during drag/rAF) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2 rounded-studio-sm border border-hairline/80 bg-sheet/90 px-2 py-0.5 text-[10px] text-ink-muted"
        >
          <span ref={coordRef} className="tabular-nums-mono" />
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="min-h-[134px] border-t border-hairline bg-sheet px-3.5 py-3">
        <div className="space-y-1">
          <div className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label htmlFor={explodeInputId} className="font-medium text-ink-secondary">
                  {workbench.explodeLabel}
                </label>
                <span ref={explodeValueRef} className="tabular-nums-mono text-ink-primary" />
              </div>
              <input
                ref={explodeInputRef}
                id={explodeInputId}
                type="range"
                min={LIMITS.explodeMin}
                max={LIMITS.explodeMax}
                step={1}
                defaultValue={DEFAULTS.explode * 100}
                onChange={handleExplodeChange}
                className={sliderClass}
              />
            </div>

            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label htmlFor={orbitInputId} className="font-medium text-ink-secondary">
                  {workbench.orbitLabel}
                </label>
                <span ref={orbitValueRef} className="tabular-nums-mono text-ink-primary" />
              </div>
              <input
                ref={orbitInputRef}
                id={orbitInputId}
                type="range"
                min={LIMITS.orbitMin}
                max={LIMITS.orbitMax}
                step={1}
                defaultValue={DEFAULTS.rotY}
                onChange={handleOrbitChange}
                className={sliderClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <p className="min-w-0 text-xs leading-snug text-ink-muted">
              {reducedMotion
                ? workbench.reducedMotionNote
                : hasFinePointer
                  ? workbench.hintDesktop
                  : workbench.hintTouch}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="tabular-nums-mono inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-studio-sm border border-hairline bg-sheet px-2.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-recessed hover:text-ink-primary"
            >
              <RotateCcw size={13} aria-hidden="true" />
              {workbench.resetLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
