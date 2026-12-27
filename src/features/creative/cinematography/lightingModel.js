/**
 * Pure three-point lighting & color grading mathematical models for Cinematography Studio.
 * Zero DOM dependencies — independently testable in Node.
 */

export const LIGHTING_PRESETS = {
  natural: {
    id: "natural",
    key: { enabled: true, intensity: 72, angleDeg: -32, tempK: 5200 },
    fill: { enabled: true, intensity: 44 },
    back: { enabled: true, intensity: 30, accent: "tungsten" },
    monochrome: false,
  },
  goldenHour: {
    id: "goldenHour",
    key: { enabled: true, intensity: 88, angleDeg: -56, tempK: 3100 },
    fill: { enabled: true, intensity: 28 },
    back: { enabled: true, intensity: 64, accent: "tungsten" },
    monochrome: false,
  },
  studio: {
    id: "studio",
    key: { enabled: true, intensity: 84, angleDeg: -24, tempK: 5600 },
    fill: { enabled: true, intensity: 52 },
    back: { enabled: true, intensity: 48, accent: "cyan" },
    monochrome: false,
  },
  noir: {
    id: "noir",
    key: { enabled: true, intensity: 92, angleDeg: -62, tempK: 5400 },
    fill: { enabled: false, intensity: 10 },
    back: { enabled: true, intensity: 58, accent: "tungsten" },
    monochrome: true,
  },
  neon: {
    id: "neon",
    key: { enabled: true, intensity: 76, angleDeg: 42, tempK: 4200 },
    fill: { enabled: true, intensity: 24 },
    back: { enabled: true, intensity: 86, accent: "rose" },
    monochrome: false,
  },
};

export const RIM_ACCENT_COLORS = {
  tungsten: [255, 196, 126],
  cyan: [72, 224, 248],
  rose: [255, 76, 124],
  violet: [176, 132, 255],
};

export const CINEMA_FRAMINGS = [
  { id: "16:9", label: "16:9", cropPct: 0 },
  { id: "1.85:1", label: "1.85:1", cropPct: 3 },
  { id: "2.39:1", label: "2.39:1", cropPct: 12 },
];

export function clampRange(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function cloneLightingPreset(presetId = "goldenHour") {
  const src = LIGHTING_PRESETS[presetId] ?? LIGHTING_PRESETS.goldenHour;
  return {
    presetId: src.id,
    key: { ...src.key },
    fill: { ...src.fill },
    back: { ...src.back },
    monochrome: Boolean(src.monochrome),
  };
}

export function sanitizeLightingState(raw = {}) {
  const base = cloneLightingPreset(raw.presetId ?? "goldenHour");
  return {
    presetId: raw.presetId ?? base.presetId,
    monochrome: Boolean(raw.monochrome),
    key: {
      enabled: typeof raw.key?.enabled === "boolean" ? raw.key.enabled : base.key.enabled,
      intensity: Math.round(clampRange(raw.key?.intensity, 0, 100, base.key.intensity)),
      angleDeg: Math.round(clampRange(raw.key?.angleDeg, -75, 75, base.key.angleDeg)),
      tempK: Math.round(clampRange(raw.key?.tempK, 2800, 6500, base.key.tempK)),
    },
    fill: {
      enabled: typeof raw.fill?.enabled === "boolean" ? raw.fill.enabled : base.fill.enabled,
      intensity: Math.round(clampRange(raw.fill?.intensity, 0, 100, base.fill.intensity)),
    },
    back: {
      enabled: typeof raw.back?.enabled === "boolean" ? raw.back.enabled : base.back.enabled,
      intensity: Math.round(clampRange(raw.back?.intensity, 0, 100, base.back.intensity)),
      accent: RIM_ACCENT_COLORS[raw.back?.accent] ? raw.back.accent : base.back.accent,
    },
  };
}

/**
 * Converts Kelvin temperature (2800K warm tungsten -> 6500K cool daylight) into bounded RGB tint.
 */
export function kelvinToRgb(tempK = 5200) {
  const t = clampRange(tempK, 2800, 6500, 5200);
  const u = (t - 2800) / (6500 - 2800); // 0 = warm amber, 1 = crisp cool daylight
  const r = Math.round(255 - u * 34);
  const g = Math.round(186 + u * 54);
  const b = Math.round(112 + u * 143);
  return [r, g, b];
}

/**
 * Evaluates effective directional contributions (0..1) so disabled lights strictly contribute 0.
 */
export function evaluateLightingContributions(rawState) {
  const s = sanitizeLightingState(rawState);
  const keyPower = s.key.enabled ? s.key.intensity / 100 : 0;
  const fillPower = s.fill.enabled ? s.fill.intensity / 100 : 0;
  const backPower = s.back.enabled ? s.back.intensity / 100 : 0;

  const keyRad = (s.key.angleDeg * Math.PI) / 180;
  const keyDir = [Math.sin(keyRad), -0.36, Math.cos(keyRad)];
  const len = Math.hypot(keyDir[0], keyDir[1], keyDir[2]) || 1;
  const normKeyDir = [keyDir[0] / len, keyDir[1] / len, keyDir[2] / len];

  const keyRatio = fillPower > 0.02 ? Number((keyPower / fillPower).toFixed(1)) : keyPower > 0 ? 8 : 0;

  return {
    state: s,
    keyPower,
    fillPower,
    backPower,
    keyDir: normKeyDir,
    keyRgb: kelvinToRgb(s.key.tempK),
    rimRgb: RIM_ACCENT_COLORS[s.back.accent] ?? RIM_ACCENT_COLORS.tungsten,
    contrastRatioLabel: keyRatio > 0 ? `${keyRatio}:1` : "0:1",
  };
}

/* ============================================================================
 * ORIGINAL COLOR GRADING LOOKS & CSS TRANSFORM DERIVATION
 * ============================================================================ */
export const GRADING_LOOKS = {
  neutral: {
    id: "neutral",
    exposure: 0,
    contrast: 0,
    saturation: 0,
    temperature: 0,
    shadowTint: 0,
    highlightTint: 0,
  },
  warmFilm: {
    id: "warmFilm",
    exposure: 6,
    contrast: 14,
    saturation: 12,
    temperature: 26,
    shadowTint: -10,
    highlightTint: 22,
  },
  coolNight: {
    id: "coolNight",
    exposure: -8,
    contrast: 18,
    saturation: -10,
    temperature: -30,
    shadowTint: -22,
    highlightTint: -8,
  },
  softMatte: {
    id: "softMatte",
    exposure: 8,
    contrast: -16,
    saturation: -14,
    temperature: 10,
    shadowTint: 12,
    highlightTint: 8,
  },
  highContrast: {
    id: "highContrast",
    exposure: 2,
    contrast: 36,
    saturation: 16,
    temperature: 4,
    shadowTint: -8,
    highlightTint: 10,
  },
  monochrome: {
    id: "monochrome",
    exposure: 4,
    contrast: 28,
    saturation: -100,
    temperature: 0,
    shadowTint: 0,
    highlightTint: 0,
  },
};

export function sanitizeGradingState(raw = {}) {
  return {
    lookId: raw.lookId ?? "neutral",
    exposure: Math.round(clampRange(raw.exposure, -40, 40, 0)),
    contrast: Math.round(clampRange(raw.contrast, -40, 50, 0)),
    saturation: Math.round(clampRange(raw.saturation, -100, 60, 0)),
    temperature: Math.round(clampRange(raw.temperature, -50, 50, 0)),
    shadowTint: Math.round(clampRange(raw.shadowTint, -40, 40, 0)),
    highlightTint: Math.round(clampRange(raw.highlightTint, -40, 40, 0)),
  };
}

export function clampSplitPosition(pos) {
  return Math.round(clampRange(pos, 5, 95, 50));
}

export function buildGradingStyle(rawState) {
  const g = sanitizeGradingState(rawState);
  const brightness = Number((1 + g.exposure / 100).toFixed(3));
  const contrast = Number((1 + g.contrast / 100).toFixed(3));
  const saturate = Number(Math.max(0, 1 + g.saturation / 100).toFixed(3));
  const sepia = g.temperature > 0 ? Number(((g.temperature / 50) * 0.28).toFixed(3)) : 0;
  const hueRotate = g.temperature < 0 ? Math.round((g.temperature / 50) * 18) : 0;

  const filter = `brightness(${brightness}) contrast(${contrast}) saturate(${saturate}) sepia(${sepia}) hue-rotate(${hueRotate}deg)`;

  // Subtle shadow/highlight split-tone overlay gradient
  const coolAlpha = g.shadowTint < 0 ? Math.min(0.26, Math.abs(g.shadowTint) / 140) : 0;
  const warmShadowAlpha = g.shadowTint > 0 ? Math.min(0.22, g.shadowTint / 160) : 0;
  const hiWarmAlpha = g.highlightTint > 0 ? Math.min(0.24, g.highlightTint / 150) : 0;
  const hiCoolAlpha = g.highlightTint < 0 ? Math.min(0.24, Math.abs(g.highlightTint) / 150) : 0;

  const bottomTint =
    coolAlpha > 0
      ? `rgba(42, 92, 198, ${coolAlpha.toFixed(3)})`
      : warmShadowAlpha > 0
        ? `rgba(176, 84, 52, ${warmShadowAlpha.toFixed(3)})`
        : "rgba(0, 0, 0, 0)";
  const topTint =
    hiWarmAlpha > 0
      ? `rgba(255, 192, 118, ${hiWarmAlpha.toFixed(3)})`
      : hiCoolAlpha > 0
        ? `rgba(116, 212, 248, ${hiCoolAlpha.toFixed(3)})`
        : "rgba(0, 0, 0, 0)";

  return {
    state: g,
    filter,
    overlayGradient: `linear-gradient(180deg, ${topTint} 0%, rgba(0,0,0,0) 52%, ${bottomTint} 100%)`,
  };
}
