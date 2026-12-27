/**
 * Pure, deterministic generative drawing algorithms for the Creative Coding Playground.
 * Zero DOM or React dependencies — independently testable in Node.
 * All loops, depths, and coordinate counts are strictly bounded.
 */

export const CREATIVE_PRESETS = ["flower", "spiral", "polygon", "tree", "lissajous"];

export const PALETTE_IDS = ["cobalt-violet", "cyan-indigo", "editorial-rose"];

export const PALETTES = {
  "cobalt-violet": {
    dark: ["#82A7FF", "#A78BFA", "#35E5F5", "#F472B6"],
    light: ["#2857B8", "#6D28D9", "#006D7A", "#C41947"],
  },
  "cyan-indigo": {
    dark: ["#35E5F5", "#60A5FA", "#818CF8", "#C084FC"],
    light: ["#006D7A", "#1D4ED8", "#4338CA", "#7C3AED"],
  },
  "editorial-rose": {
    dark: ["#82A7FF", "#FF5C82", "#A78BFA", "#35E5F5"],
    light: ["#2857B8", "#C41947", "#6D28D9", "#006D7A"],
  },
};

export const PARAM_BOUNDS = {
  flower: {
    repetitions: { min: 4, max: 48, step: 1, default: 24 },
    angle: { min: 5, max: 120, step: 1, default: 15 },
    size: { min: 40, max: 100, step: 2, default: 84 },
    fullCircle: { default: true },
    motif: { options: ["petal", "diamond", "ring"], default: "petal" },
  },
  spiral: {
    steps: { min: 12, max: 120, step: 2, default: 64 },
    angle: { min: 15, max: 145, step: 1, default: 89 },
    growth: { min: 1.2, max: 4.5, step: 0.1, default: 2.3 },
    size: { min: 40, max: 100, step: 2, default: 86 },
  },
  polygon: {
    sides: { min: 3, max: 10, step: 1, default: 6 },
    repetitions: { min: 4, max: 36, step: 1, default: 18 },
    size: { min: 40, max: 100, step: 2, default: 82 },
    rotation: { min: 3, max: 45, step: 1, default: 10 },
  },
  tree: {
    depth: { min: 2, max: 8, step: 1, default: 6 },
    branchAngle: { min: 12, max: 48, step: 1, default: 26 },
    lengthRatio: { min: 0.58, max: 0.78, step: 0.02, default: 0.7 },
    size: { min: 40, max: 100, step: 2, default: 82 },
  },
  lissajous: {
    freqA: { min: 1, max: 7, step: 1, default: 3 },
    freqB: { min: 1, max: 7, step: 1, default: 4 },
    phaseDeg: { min: 0, max: 180, step: 15, default: 90 },
    steps: { min: 60, max: 200, step: 10, default: 140 },
    size: { min: 40, max: 100, step: 2, default: 86 },
  },
};

export function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

/** Deterministic PRNG (Mulberry32) for optional seeded variation */
export function createSeededRng(seed = 2026) {
  let state = (Number(seed) >>> 0) || 1;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getDefaultParams(preset = "flower") {
  const safePreset = CREATIVE_PRESETS.includes(preset) ? preset : "flower";
  const spec = PARAM_BOUNDS[safePreset];
  const out = {};
  for (const [key, cfg] of Object.entries(spec)) {
    out[key] = cfg.default;
  }
  return out;
}

export function normalizeParams(preset, raw = {}) {
  const safePreset = CREATIVE_PRESETS.includes(preset) ? preset : "flower";
  const spec = PARAM_BOUNDS[safePreset];
  const next = {};

  for (const [key, cfg] of Object.entries(spec)) {
    if (typeof cfg.default === "boolean") {
      next[key] = typeof raw[key] === "boolean" ? raw[key] : cfg.default;
    } else if (Array.isArray(cfg.options)) {
      next[key] = cfg.options.includes(raw[key]) ? raw[key] : cfg.default;
    } else {
      const clamped = clampNumber(raw[key], cfg.min, cfg.max, cfg.default);
      const decimals = String(cfg.step).includes(".") ? String(cfg.step).split(".")[1].length : 0;
      next[key] = Number(clamped.toFixed(decimals));
    }
  }

  if (safePreset === "flower" && next.fullCircle) {
    next.angle = Number((360 / next.repetitions).toFixed(2));
  }

  return next;
}

export function getEffectiveFlowerAngle(params) {
  const safe = normalizeParams("flower", params);
  return safe.fullCircle ? Number((360 / safe.repetitions).toFixed(2)) : safe.angle;
}

/**
 * Generates deterministic, bounded geometric primitives in normalized viewport coordinates
 * centered at (0, 0) within [-1, 1] x [-1, 1].
 */
export function generateArtworkModel(preset, rawParams = {}, options = {}) {
  const safePreset = CREATIVE_PRESETS.includes(preset) ? preset : "flower";
  const params = normalizeParams(safePreset, rawParams);
  const seeded = Boolean(options.seeded);
  const rng = createSeededRng(options.seed ?? 2026);
  const jitter = (amp) => (seeded ? (rng() - 0.5) * 2 * amp : 0);

  if (safePreset === "flower") {
    const { repetitions, size, motif, fullCircle } = params;
    const angleDeg = fullCircle ? 360 / repetitions : params.angle;
    const scale = (size / 100) * 0.84;
    const items = [];
    for (let i = 0; i < repetitions; i += 1) {
      const deg = i * angleDeg + jitter(1.6);
      const rad = (deg * Math.PI) / 180;
      const rScale = scale * (1 + jitter(0.05));
      items.push({
        type: "motif",
        motif,
        stepIndex: i,
        angleDeg: deg,
        angleRad: rad,
        scale: rScale,
        t: repetitions > 1 ? i / (repetitions - 1) : 0,
      });
    }
    const totalRotationDeg = Number((repetitions * angleDeg).toFixed(1));
    return {
      preset: safePreset,
      params: { ...params, angle: Number(angleDeg.toFixed(2)) },
      totalSteps: items.length,
      items,
      meta: {
        angleDeg: Number(angleDeg.toFixed(2)),
        totalRotationDeg,
        isClosedCircle: Math.abs(totalRotationDeg % 360) < 0.25 && totalRotationDeg >= 359.75,
      },
    };
  }

  if (safePreset === "spiral") {
    const { steps, angle, growth, size } = params;
    const items = [];
    let x = 0;
    let y = 0;
    let headingDeg = -90;
    const rawSegments = [];
    let maxExtent = 0.001;

    for (let i = 0; i < steps; i += 1) {
      const len = (6 + i * growth) * (1 + jitter(0.06));
      const rad = (headingDeg * Math.PI) / 180;
      const nx = x + Math.cos(rad) * len;
      const ny = y + Math.sin(rad) * len;
      rawSegments.push({ x1: x, y1: y, x2: nx, y2: ny, stepIndex: i });
      maxExtent = Math.max(maxExtent, Math.hypot(nx, ny));
      x = nx;
      y = ny;
      headingDeg += angle + jitter(0.8);
    }

    const norm = ((size / 100) * 0.86) / maxExtent;
    for (let i = 0; i < rawSegments.length; i += 1) {
      const seg = rawSegments[i];
      items.push({
        type: "segment",
        stepIndex: i,
        x1: seg.x1 * norm,
        y1: seg.y1 * norm,
        x2: seg.x2 * norm,
        y2: seg.y2 * norm,
        t: steps > 1 ? i / (steps - 1) : 0,
      });
    }
    return {
      preset: safePreset,
      params,
      totalSteps: items.length,
      items,
      meta: {
        finalLength: Number((6 + (steps - 1) * growth).toFixed(1)),
      },
    };
  }

  if (safePreset === "polygon") {
    const { sides, repetitions, size, rotation } = params;
    const exteriorAngleDeg = Number((360 / sides).toFixed(2));
    const maxRadius = (size / 100) * 0.82;
    const items = [];

    for (let i = 0; i < repetitions; i += 1) {
      const ratio = repetitions > 1 ? i / (repetitions - 1) : 1;
      const radius = maxRadius * (0.28 + 0.72 * ratio) * (1 + jitter(0.03));
      const rotRad = ((i * rotation + jitter(1.2)) * Math.PI) / 180;
      const points = [];
      for (let s = 0; s < sides; s += 1) {
        const theta = rotRad + (s * 2 * Math.PI) / sides - Math.PI / 2;
        points.push([Math.cos(theta) * radius, Math.sin(theta) * radius]);
      }
      items.push({
        type: "polygon",
        stepIndex: i,
        sides,
        radius,
        rotationDeg: i * rotation,
        points,
        t: ratio,
      });
    }

    return {
      preset: safePreset,
      params,
      totalSteps: items.length,
      items,
      meta: {
        exteriorAngleDeg,
        interiorAngleDeg: Number((180 - exteriorAngleDeg).toFixed(2)),
      },
    };
  }

  if (safePreset === "tree") {
    const { depth, branchAngle, lengthRatio, size } = params;
    // Bounded iterative BFS generation (max depth 8 -> max 255 branches, zero stack overflow risk)
    const maxBranches = (1 << depth) - 1;
    const rootLength = (size / 100) * 0.44;
    const startY = 0.84;
    const queue = [
      { x: 0, y: startY, angleDeg: -90, length: rootLength, level: 0 },
    ];
    const items = [];
    let head = 0;

    while (head < queue.length && items.length < maxBranches) {
      const node = queue[head++];
      const rad = (node.angleDeg * Math.PI) / 180;
      const x2 = node.x + Math.cos(rad) * node.length;
      const y2 = node.y + Math.sin(rad) * node.length;
      const t = depth > 1 ? node.level / (depth - 1) : 0;

      items.push({
        type: "branch",
        stepIndex: items.length,
        level: node.level,
        depth,
        x1: node.x,
        y1: node.y,
        x2,
        y2,
        t,
      });

      if (node.level + 1 < depth) {
        const nextLen = node.length * lengthRatio * (1 + jitter(0.05));
        const spread = branchAngle + jitter(2.5);
        queue.push({
          x: x2,
          y: y2,
          angleDeg: node.angleDeg - spread,
          length: nextLen,
          level: node.level + 1,
        });
        queue.push({
          x: x2,
          y: y2,
          angleDeg: node.angleDeg + spread,
          length: nextLen,
          level: node.level + 1,
        });
      }
    }

    return {
      preset: safePreset,
      params,
      totalSteps: items.length,
      items,
      meta: {
        branchCount: items.length,
        maxDepth: depth,
      },
    };
  }

  // Preset 05 — Lissajous Harmonics
  const { freqA, freqB, phaseDeg, steps, size } = params;
  const amp = (size / 100) * 0.8;
  const phaseRad = (phaseDeg * Math.PI) / 180;
  const items = [];
  let prevX = amp * Math.sin(phaseRad);
  let prevY = 0;

  for (let i = 1; i <= steps; i += 1) {
    const tParam = (i / steps) * Math.PI * 2;
    const nx = amp * Math.sin(freqA * tParam + phaseRad + jitter(0.015));
    const ny = amp * Math.sin(freqB * tParam + jitter(0.015));
    items.push({
      type: "segment",
      stepIndex: i - 1,
      x1: prevX,
      y1: prevY,
      x2: nx,
      y2: ny,
      t: i / steps,
    });
    prevX = nx;
    prevY = ny;
  }

  return {
    preset: safePreset,
    params,
    totalSteps: items.length,
    items,
    meta: {
      ratioLabel: `${freqA}:${freqB}`,
    },
  };
}

/**
 * Generates synchronized, clearly labeled educational pseudocode lines
 * and computes the currently active line for step-by-step execution.
 */
export function buildPseudocode(model, currentStep, isPlaying) {
  const { preset, params, totalSteps } = model;
  const completed = currentStep >= totalSteps && totalSteps > 0;
  const started = currentStep > 0;

  if (preset === "flower") {
    const angleExpr = params.fullCircle
      ? `360 / ${params.repetitions}  // ${params.angle}°`
      : `${params.angle}°`;
    const lines = [
      { id: "init", text: `angle = ${angleExpr}` },
      { id: "loop", text: `repeat (${params.repetitions}) {` },
      { id: "draw", text: `  drawMotif("${params.motif}", size = ${params.size})` },
      { id: "turn", text: `  rotate(${params.angle}°)` },
      { id: "end", text: `}` },
    ];
    const activeLine = !started
      ? 0
      : completed && !isPlaying
        ? 4
        : currentStep % 2 === 1
          ? 2
          : 3;
    return { lines, activeLine };
  }

  if (preset === "spiral") {
    const lines = [
      { id: "init", text: `length = 6; angle = ${params.angle}°` },
      { id: "loop", text: `for step in 1..${params.steps}:` },
      { id: "draw", text: `  forward(length)` },
      { id: "turn", text: `  turn(${params.angle}°)` },
      { id: "grow", text: `  length = length + ${params.growth}` },
    ];
    const activeLine = !started
      ? 0
      : completed && !isPlaying
        ? 4
        : 2 + (currentStep % 3);
    return { lines, activeLine };
  }

  if (preset === "polygon") {
    const ext = Number((360 / params.sides).toFixed(1));
    const lines = [
      { id: "init", text: `exterior = 360 / ${params.sides}  // ${ext}°` },
      { id: "outer", text: `repeat (${params.repetitions}) {` },
      { id: "inner", text: `  drawPolygon(sides = ${params.sides}, size = ${params.size})` },
      { id: "turn", text: `  rotate(${params.rotation}°)` },
      { id: "end", text: `}` },
    ];
    const activeLine = !started
      ? 0
      : completed && !isPlaying
        ? 4
        : currentStep % 2 === 1
          ? 2
          : 3;
    return { lines, activeLine };
  }

  if (preset === "tree") {
    const lines = [
      { id: "fn", text: `function branch(len, depth = ${params.depth}):` },
      { id: "base", text: `  if depth == 0: return  // base case` },
      { id: "draw", text: `  drawLine(len)` },
      { id: "left", text: `  branch(len * ${params.lengthRatio}, depth - 1, -${params.branchAngle}°)` },
      { id: "right", text: `  branch(len * ${params.lengthRatio}, depth - 1, +${params.branchAngle}°)` },
    ];
    const activeLine = !started
      ? 0
      : completed && !isPlaying
        ? 1
        : 2 + (currentStep % 3);
    return { lines, activeLine };
  }

  const lines = [
    { id: "init", text: `a = ${params.freqA}, b = ${params.freqB}, δ = ${params.phaseDeg}°` },
    { id: "loop", text: `for i in 1..${params.steps}:` },
    { id: "x", text: `  x = A · sin(${params.freqA}·t + ${params.phaseDeg}°)` },
    { id: "y", text: `  y = B · sin(${params.freqB}·t)` },
    { id: "plot", text: `  lineTo(x, y)` },
  ];
  const activeLine = !started
    ? 0
    : completed && !isPlaying
      ? 4
      : 2 + (currentStep % 3);
  return { lines, activeLine };
}

function interpolatePaletteColor(stops, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  const local = scaled - idx;
  const c1 = stops[idx];
  const c2 = stops[idx + 1];
  const r1 = parseInt(c1.slice(1, 3), 16);
  const g1 = parseInt(c1.slice(3, 5), 16);
  const b1 = parseInt(c1.slice(5, 7), 16);
  const r2 = parseInt(c2.slice(1, 3), 16);
  const g2 = parseInt(c2.slice(3, 5), 16);
  const b2 = parseInt(c2.slice(5, 7), 16);
  const r = Math.round(r1 + (r2 - r1) * local);
  const g = Math.round(g1 + (g2 - g1) * local);
  const b = Math.round(b1 + (b2 - b1) * local);
  return `rgb(${r}, ${g}, ${b})`;
}

function drawMotifPath(ctx, motif, radiusPx) {
  ctx.beginPath();
  if (motif === "ring") {
    ctx.arc(0, -radiusPx * 0.56, radiusPx * 0.42, 0, Math.PI * 2);
  } else if (motif === "diamond") {
    ctx.moveTo(0, -radiusPx * 0.14);
    ctx.lineTo(-radiusPx * 0.34, -radiusPx * 0.54);
    ctx.lineTo(0, -radiusPx);
    ctx.lineTo(radiusPx * 0.34, -radiusPx * 0.54);
    ctx.closePath();
  } else {
    // Classic mathematical petal curve
    ctx.moveTo(0, -radiusPx * 0.15);
    ctx.quadraticCurveTo(-radiusPx * 0.68, -radiusPx * 0.56, 0, -radiusPx);
    ctx.quadraticCurveTo(radiusPx * 0.68, -radiusPx * 0.56, 0, -radiusPx * 0.15);
    ctx.closePath();
  }
}

/**
 * Pure Canvas 2D renderer used both for live viewport and clean offscreen PNG export.
 */
export function renderArtworkToCanvas(ctx, width, height, model, visibleSteps, options = {}) {
  const theme = options.theme === "light" ? "light" : "dark";
  const paletteId = PALETTE_IDS.includes(options.paletteId) ? options.paletteId : "cobalt-violet";
  const stops = PALETTES[paletteId][theme];
  const isDark = theme === "dark";
  const count = Math.max(0, Math.min(model.totalSteps, Math.floor(visibleSteps)));

  ctx.save();
  ctx.clearRect(0, 0, width, height);

  // Subtle calibrated drafting backdrop
  const bgGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.44,
    width * 0.06,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.72
  );
  if (isDark) {
    bgGrad.addColorStop(0, "#152040");
    bgGrad.addColorStop(0.65, "#0D1324");
    bgGrad.addColorStop(1, "#090D18");
  } else {
    bgGrad.addColorStop(0, "#FFFFFF");
    bgGrad.addColorStop(0.7, "#F4F6FC");
    bgGrad.addColorStop(1, "#EAEFF9");
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  const cx = width * 0.5;
  const cy = height * 0.5;
  const radius = Math.min(width, height) * 0.45;

  // Precision polar & axis technical guides
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = isDark ? "rgba(130, 167, 255, 0.14)" : "rgba(40, 87, 184, 0.12)";
  ctx.lineWidth = Math.max(1, width / 560);
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.moveTo(-radius * 1.04, 0);
  ctx.lineTo(radius * 1.04, 0);
  ctx.moveTo(0, -radius * 1.04);
  ctx.lineTo(0, radius * 1.04);
  ctx.stroke();

  if (model.preset !== "tree") {
    [0.32, 0.66, 0.98].forEach((ring) => {
      ctx.beginPath();
      ctx.arc(0, 0, radius * ring, 0, Math.PI * 2);
      ctx.stroke();
    });
  } else {
    ctx.beginPath();
    ctx.moveTo(-radius * 0.9, radius * 0.84);
    ctx.lineTo(radius * 0.9, radius * 0.84);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Protractor ticks around perimeter for rotational symmetry presets
  if (model.preset === "flower" || model.preset === "polygon") {
    ctx.strokeStyle = isDark ? "rgba(167, 139, 250, 0.24)" : "rgba(40, 87, 184, 0.22)";
    for (let i = 0; i < 72; i += 1) {
      const a = (i * 5 * Math.PI) / 180;
      const inner = i % 6 === 0 ? radius * 0.95 : radius * 0.98;
      const outer = radius * 1.02;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
      ctx.stroke();
    }
  }

  // Render geometric items up to visibleSteps
  const baseLineW = Math.max(1.3, width / 320);

  for (let i = 0; i < count; i += 1) {
    const item = model.items[i];
    const strokeColor = interpolatePaletteColor(stops, item.t);
    const isLatest = i === count - 1 && count < model.totalSteps;

    if (item.type === "motif") {
      ctx.save();
      ctx.rotate(item.angleRad);
      drawMotifPath(ctx, item.motif, radius * item.scale);
      ctx.fillStyle = strokeColor;
      ctx.globalAlpha = isDark ? 0.08 : 0.06;
      ctx.fill();
      ctx.globalAlpha = isLatest ? 1 : isDark ? 0.88 : 0.82;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = isLatest ? baseLineW * 1.65 : baseLineW;
      ctx.stroke();
      ctx.restore();
    } else if (item.type === "segment") {
      ctx.beginPath();
      ctx.moveTo(item.x1 * radius, item.y1 * radius);
      ctx.lineTo(item.x2 * radius, item.y2 * radius);
      ctx.strokeStyle = strokeColor;
      ctx.globalAlpha = isLatest ? 1 : isDark ? 0.9 : 0.84;
      ctx.lineWidth = isLatest ? baseLineW * 1.8 : baseLineW * 1.15;
      ctx.lineCap = "round";
      ctx.stroke();
    } else if (item.type === "polygon") {
      ctx.beginPath();
      item.points.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px * radius, py * radius);
        else ctx.lineTo(px * radius, py * radius);
      });
      ctx.closePath();
      ctx.fillStyle = strokeColor;
      ctx.globalAlpha = isDark ? 0.045 : 0.035;
      ctx.fill();
      ctx.globalAlpha = isLatest ? 1 : isDark ? 0.85 : 0.8;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = isLatest ? baseLineW * 1.6 : baseLineW;
      ctx.lineJoin = "round";
      ctx.stroke();
    } else if (item.type === "branch") {
      const depthRatio = 1 - item.level / Math.max(1, item.depth);
      ctx.beginPath();
      ctx.moveTo(item.x1 * radius, item.y1 * radius);
      ctx.lineTo(item.x2 * radius, item.y2 * radius);
      ctx.strokeStyle = strokeColor;
      ctx.globalAlpha = isLatest ? 1 : isDark ? 0.92 : 0.86;
      ctx.lineWidth = Math.max(1.1, baseLineW * (0.75 + depthRatio * 2.2));
      ctx.lineCap = "round";
      ctx.stroke();
      if (item.level === item.depth - 1) {
        ctx.beginPath();
        ctx.arc(item.x2 * radius, item.y2 * radius, Math.max(2, width / 210), 0, Math.PI * 2);
        ctx.fillStyle = strokeColor;
        ctx.globalAlpha = isDark ? 0.72 : 0.65;
        ctx.fill();
      }
    }
  }

  // Active construction cursor / origin node
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(0, model.preset === "tree" ? radius * 0.84 : 0, Math.max(3, width / 160), 0, Math.PI * 2);
  ctx.fillStyle = isDark ? "#F5F3EE" : "#11141A";
  ctx.fill();

  if (count > 0 && count < model.totalSteps) {
    const activeItem = model.items[count - 1];
    if (activeItem.type === "segment" || activeItem.type === "branch") {
      ctx.beginPath();
      ctx.arc(activeItem.x2 * radius, activeItem.y2 * radius, Math.max(4.5, width / 115), 0, Math.PI * 2);
      ctx.fillStyle = isDark ? "#35E5F5" : "#C41947";
      ctx.fill();
    }
  }

  ctx.restore();
  ctx.restore();
}
