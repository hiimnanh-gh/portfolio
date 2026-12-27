/**
 * Simplified educational exposure & optics model for the Interactive Camera Simulator.
 * Pure mathematical functions — zero DOM dependencies, independently testable in Node.
 */

export const APERTURE_STOPS = [1.8, 2.8, 4, 5.6, 8, 11, 16];

export const SHUTTER_STOPS = [
  { id: "1/30", label: "1/30s", seconds: 1 / 30 },
  { id: "1/60", label: "1/60s", seconds: 1 / 60 },
  { id: "1/125", label: "1/125s", seconds: 1 / 125 },
  { id: "1/250", label: "1/250s", seconds: 1 / 250 },
  { id: "1/500", label: "1/500s", seconds: 1 / 500 },
  { id: "1/1000", label: "1/1000s", seconds: 1 / 1000 },
];

export const ISO_STOPS = [100, 200, 400, 800, 1600, 3200];

export const FOCAL_LENGTHS = [24, 35, 50, 85];

export const ASPECT_RATIOS = [
  { id: "3:2", label: "3:2", ratio: 3 / 2 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "2.39:1", label: "2.39:1", ratio: 2.39 },
];

// Reference balanced exposure: f/4, 1/125s, ISO 400 -> EV 0.0
export const DEFAULT_CAMERA_SETTINGS = {
  aperture: 4,
  shutterId: "1/125",
  iso: 400,
  focalLength: 35,
  aspectId: "16:9",
  guide: "thirds", // "none" | "thirds" | "crosshair" | "safe"
};

const REFERENCE_EXPOSURE = ((1 / 125) * 400) / (4 * 4);

export function getShutterSeconds(shutterId) {
  const match = SHUTTER_STOPS.find((s) => s.id === shutterId);
  return match ? match.seconds : 1 / 125;
}

export function clampAperture(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return DEFAULT_CAMERA_SETTINGS.aperture;
  return APERTURE_STOPS.reduce((best, cur) =>
    Math.abs(cur - n) < Math.abs(best - n) ? cur : best
  );
}

export function clampIso(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return DEFAULT_CAMERA_SETTINGS.iso;
  return ISO_STOPS.reduce((best, cur) =>
    Math.abs(cur - n) < Math.abs(best - n) ? cur : best
  );
}

export function clampFocalLength(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return DEFAULT_CAMERA_SETTINGS.focalLength;
  return FOCAL_LENGTHS.reduce((best, cur) =>
    Math.abs(cur - n) < Math.abs(best - n) ? cur : best
  );
}

/**
 * Evaluates simplified optical & display parameters:
 *   relativeExposure = ((shutterSeconds * iso) / aperture^2) / REFERENCE_EXPOSURE
 */
export function evaluateCameraModel(rawSettings = {}) {
  const aperture = clampAperture(rawSettings.aperture ?? DEFAULT_CAMERA_SETTINGS.aperture);
  const shutterId = SHUTTER_STOPS.some((s) => s.id === rawSettings.shutterId)
    ? rawSettings.shutterId
    : DEFAULT_CAMERA_SETTINGS.shutterId;
  const shutterSeconds = getShutterSeconds(shutterId);
  const iso = clampIso(rawSettings.iso ?? DEFAULT_CAMERA_SETTINGS.iso);
  const focalLength = clampFocalLength(rawSettings.focalLength ?? DEFAULT_CAMERA_SETTINGS.focalLength);
  const aspect = ASPECT_RATIOS.find((a) => a.id === rawSettings.aspectId) ?? ASPECT_RATIOS[2];

  const rawExposure = (shutterSeconds * iso) / (aperture * aperture);
  const relativeExposure = rawExposure / REFERENCE_EXPOSURE;
  const evDelta = Number(Math.log2(Math.max(0.001, relativeExposure)).toFixed(2));

  // Soft tone-mapped display brightness so extremes remain inspectable
  const toneMapped = 1 + Math.tanh(evDelta * 0.34) * 0.62;
  const displayBrightness = Number(Math.max(0.36, Math.min(1.68, toneMapped)).toFixed(3));

  // Depth-of-field blur (inversely related to f-number; subject focus plane stays 0px!)
  const bgBlurPx = Number(Math.max(0, (14.5 / aperture) - 0.85).toFixed(2));
  const fgBlurPx = Number(Math.max(0, (9.2 / aperture) - 0.55).toFixed(2));

  // Motion blur streak for moving scene subject (proportional to shutter duration)
  const motionStreakPx = Number(Math.min(34, Math.max(0, shutterSeconds * 780)).toFixed(1));

  // Bounded procedural ISO grain visibility (noticeable from ISO 400 upward)
  const grainOpacity = Number(
    Math.max(0, Math.min(0.42, (Math.log2(iso / 100) / 5) * 0.36)).toFixed(3)
  );

  // Field-of-view scale at fixed camera position (24mm wide -> 85mm tighter framing)
  const fovScale = Number((focalLength / 35).toFixed(3));

  let exposureState = "balanced";
  if (evDelta <= -1.25) exposureState = "under";
  else if (evDelta >= 1.25) exposureState = "over";

  return {
    aperture,
    shutterId,
    shutterSeconds,
    iso,
    focalLength,
    aspect,
    relativeExposure: Number(relativeExposure.toFixed(4)),
    evDelta,
    displayBrightness,
    bgBlurPx,
    fgBlurPx,
    motionStreakPx,
    grainOpacity,
    fovScale,
    exposureState,
  };
}
