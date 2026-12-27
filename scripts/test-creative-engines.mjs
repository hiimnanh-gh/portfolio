import assert from "node:assert/strict";
import test from "node:test";

import {
  GUITAR_FRET_COUNT,
  GUITAR_STRINGS,
  buildPianoKeys,
  getGuitarNote,
  midiToFrequency,
} from "../src/features/creative/music/audio/noteFrequencies.js";

import {
  APERTURE_STOPS,
  DEFAULT_CAMERA_SETTINGS,
  ISO_STOPS,
  SHUTTER_STOPS,
  evaluateCameraModel,
} from "../src/features/creative/photography/exposureModel.js";

import {
  GRADING_LOOKS,
  LIGHTING_PRESETS,
  buildGradingStyle,
  clampSplitPosition,
  cloneLightingPreset,
  evaluateLightingContributions,
  kelvinToRgb,
} from "../src/features/creative/cinematography/lightingModel.js";

import { CREATIVE_STUDIO_LOCALES } from "../src/content/locales/creativeStudio.js";

test("Music math: A4 = 440 Hz, octave doubling, piano ordering & standard guitar tuning", () => {
  assert.equal(midiToFrequency(69), 440);
  assert.equal(midiToFrequency(81), 880);
  assert.equal(midiToFrequency(57), 220);

  const desktopPiano = buildPianoKeys(4, false);
  assert.equal(desktopPiano.keys[0].asciiLabel, "C4");
  assert.equal(desktopPiano.keys[12].asciiLabel, "C5");
  assert.ok(Math.abs(desktopPiano.keys[12].frequency - desktopPiano.keys[0].frequency * 2) < 0.002);
  assert.equal(desktopPiano.whiteCount, 10);

  const mobilePiano = buildPianoKeys(4, true);
  assert.equal(mobilePiano.keys.length, 13);
  assert.equal(mobilePiano.whiteCount, 8);

  // Verify exact standard guitar tuning E4-B3-G3-D3-A2-E2 & fret semitone ratio
  assert.deepEqual(
    GUITAR_STRINGS.map((s) => s.name),
    ["E4", "B3", "G3", "D3", "A2", "E2"]
  );
  const lowEOpen = getGuitarNote(40, 0);
  const lowE12 = getGuitarNote(40, 12);
  assert.equal(lowEOpen.label, "E2");
  assert.equal(lowE12.label, "E3");
  assert.ok(Math.abs(lowE12.frequency - lowEOpen.frequency * 2) < 0.01);
  assert.ok(GUITAR_FRET_COUNT >= 5);
});

test("Camera optical model: EV math, aperture/shutter/ISO directions & finite bounds", () => {
  const base = evaluateCameraModel(DEFAULT_CAMERA_SETTINGS);
  assert.equal(base.evDelta, 0);
  assert.equal(base.relativeExposure, 1);

  // Doubling ISO doubles relative exposure (+1 EV)
  const doubleIso = evaluateCameraModel({ ...DEFAULT_CAMERA_SETTINGS, iso: 800 });
  assert.equal(doubleIso.relativeExposure, 2);
  assert.equal(doubleIso.evDelta, 1);

  // Doubling shutter duration (1/125 -> ~1/60) increases exposure and motion blur
  const slowerShutter = evaluateCameraModel({ ...DEFAULT_CAMERA_SETTINGS, shutterId: "1/60" });
  assert.ok(slowerShutter.relativeExposure > base.relativeExposure);
  assert.ok(slowerShutter.motionStreakPx > base.motionStreakPx);

  // Increasing f-number (f/4 -> f/8) decreases exposure (1/4) and reduces background blur
  const narrowAperture = evaluateCameraModel({ ...DEFAULT_CAMERA_SETTINGS, aperture: 8 });
  assert.equal(narrowAperture.relativeExposure, 0.25);
  assert.equal(narrowAperture.evDelta, -2);
  assert.ok(narrowAperture.bgBlurPx < base.bgBlurPx);

  // Sweep all stop combinations for zero NaN / Infinity
  for (const aperture of APERTURE_STOPS) {
    for (const shutter of SHUTTER_STOPS) {
      for (const iso of ISO_STOPS) {
        const res = evaluateCameraModel({ aperture, shutterId: shutter.id, iso });
        assert.equal(Number.isFinite(res.displayBrightness), true);
        assert.equal(Number.isFinite(res.bgBlurPx), true);
        assert.equal(Number.isFinite(res.motionStreakPx), true);
        assert.equal(Number.isFinite(res.grainOpacity), true);
      }
    }
  }
});

test("Cinematography lighting & color grading: bounds, zero disabled contribution & presets", () => {
  for (const id of Object.keys(LIGHTING_PRESETS)) {
    const preset = cloneLightingPreset(id);
    const evaluated = evaluateLightingContributions(preset);
    assert.ok(evaluated.keyPower >= 0 && evaluated.keyPower <= 1);
    assert.ok(evaluated.fillPower >= 0 && evaluated.fillPower <= 1);
    assert.ok(evaluated.backPower >= 0 && evaluated.backPower <= 1);
    assert.equal(evaluated.keyRgb.length, 3);
  }

  // Disabled lights strictly contribute 0
  const allOff = evaluateLightingContributions({
    key: { enabled: false, intensity: 100, angleDeg: 0, tempK: 5000 },
    fill: { enabled: false, intensity: 100 },
    back: { enabled: false, intensity: 100, accent: "cyan" },
  });
  assert.equal(allOff.keyPower, 0);
  assert.equal(allOff.fillPower, 0);
  assert.equal(allOff.backPower, 0);

  // Kelvin bounds produce valid 0..255 channels
  for (const k of [1000, 2800, 5200, 6500, 12000]) {
    const [r, g, b] = kelvinToRgb(k);
    assert.ok(r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255);
  }

  // Color grading & comparison divider bounds
  assert.equal(clampSplitPosition(-20), 5);
  assert.equal(clampSplitPosition(140), 95);
  const mono = buildGradingStyle(GRADING_LOOKS.monochrome);
  assert.ok(mono.filter.includes("saturate(0)"));
  const neutral = buildGradingStyle(GRADING_LOOKS.neutral);
  assert.ok(neutral.filter.includes("brightness(1)"));
});

function collectShape(obj, prefix = "", out = new Map()) {
  if (Array.isArray(obj)) {
    out.set(prefix, `array:${obj.length}`);
    obj.forEach((item, idx) => collectShape(item, `${prefix}[${idx}]`, out));
    return out;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      collectShape(v, prefix ? `${prefix}.${k}` : k, out);
    }
    return out;
  }
  assert.equal(typeof obj, "string", `Expected string at ${prefix}`);
  assert.ok(obj.trim().length > 0, `Empty translation at ${prefix}`);
  out.set(prefix, "string");
  return out;
}

test("Creative Studio locales: strict VI <-> EN key and non-empty parity", () => {
  const viMap = collectShape(CREATIVE_STUDIO_LOCALES.vi);
  const enMap = collectShape(CREATIVE_STUDIO_LOCALES.en);
  assert.equal(viMap.size, enMap.size);
  for (const [k, v] of viMap.entries()) {
    assert.equal(enMap.get(k), v, `Mismatch at creativeStudio.${k}`);
  }
});
