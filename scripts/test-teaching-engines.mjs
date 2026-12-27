import assert from "node:assert/strict";
import test from "node:test";

import {
  CREATIVE_PRESETS,
  PARAM_BOUNDS,
  generateArtworkModel,
  getDefaultParams,
  getEffectiveFlowerAngle,
  normalizeParams,
  buildPseudocode,
} from "../src/features/teaching/creative-coding/drawingAlgorithms.js";

import {
  MAX_COMMANDS,
  VISUAL_LEVELS,
  executeVisualProgram,
} from "../src/features/teaching/visual-programming/programExecutor.js";

import {
  LANE_LENGTH_CM,
  advanceSensorState,
  computeSensorDistance,
  createSensorState,
  updateSensorObstacle,
  updateSensorThreshold,
} from "../src/features/teaching/robot-sensors/sensorLogic.js";

import {
  generateBubbleSortSteps,
  generateInsertionSortSteps,
  generateSelectionSortSteps,
} from "../src/features/teaching/algorithms/sortingAlgorithms.js";

import {
  generateBinarySearchSteps,
  generateLinearSearchSteps,
} from "../src/features/teaching/algorithms/searchAlgorithms.js";

import {
  AI_PRESET_DATASETS,
  MAX_AI_SAMPLES,
  addSamplePoint,
  classifyNearestNeighbors,
} from "../src/features/teaching/ai/nearestNeighbors.js";

import { TEACHING_LAB_LOCALES } from "../src/content/locales/teachingLabs.js";

function assertAllFiniteNumbers(obj) {
  if (typeof obj === "number") {
    assert.equal(Number.isFinite(obj), true, `Expected finite number, got ${obj}`);
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach(assertAllFiniteNumbers);
    return;
  }
  if (obj && typeof obj === "object") {
    Object.values(obj).forEach(assertAllFiniteNumbers);
  }
}

/* ============================================================================
 * 1. CREATIVE CODING ENGINE TESTS
 * ============================================================================ */
test("Creative coding: valid angle calculations, full-circle mode and bounds", () => {
  const angle12 = getEffectiveFlowerAngle({ repetitions: 12, fullCircle: true, angle: 99 });
  assert.equal(angle12, 30);

  const angle24 = getEffectiveFlowerAngle({ repetitions: 24, fullCircle: true, angle: 40 });
  assert.equal(angle24, 15);

  const customAngle = getEffectiveFlowerAngle({ repetitions: 24, fullCircle: false, angle: 23 });
  assert.equal(customAngle, 23);

  const minClamped = normalizeParams("flower", { repetitions: -10, size: 1 });
  assert.equal(minClamped.repetitions, PARAM_BOUNDS.flower.repetitions.min);
  assert.equal(minClamped.size, PARAM_BOUNDS.flower.size.min);

  const maxClamped = normalizeParams("flower", { repetitions: 999, size: 999 });
  assert.equal(maxClamped.repetitions, PARAM_BOUNDS.flower.repetitions.max);
  assert.equal(maxClamped.size, PARAM_BOUNDS.flower.size.max);
});

test("Creative coding: bounded recursion, finite coordinates & deterministic presets", () => {
  for (const preset of CREATIVE_PRESETS) {
    const defaults = getDefaultParams(preset);
    const m1 = generateArtworkModel(preset, defaults, { seeded: false });
    const m2 = generateArtworkModel(preset, defaults, { seeded: false });
    assert.deepEqual(m1, m2, `Preset ${preset} should be deterministic`);
    assert.ok(m1.totalSteps > 0);
    assertAllFiniteNumbers(m1.items);

    const code = buildPseudocode(m1, Math.min(3, m1.totalSteps), true);
    assert.ok(code.lines.length >= 4);
    assert.ok(code.activeLine >= 0 && code.activeLine < code.lines.length);
  }

  // Tree recursion is strictly bounded to depth <= 8 (max 255 branches)
  const deepTree = generateArtworkModel("tree", { depth: 99 });
  assert.equal(deepTree.params.depth, PARAM_BOUNDS.tree.depth.max);
  assert.equal(deepTree.totalSteps, 255);
  assertAllFiniteNumbers(deepTree.items);
});

/* ============================================================================
 * 2. VISUAL PROGRAMMING EXECUTOR TESTS
 * ============================================================================ */
test("Visual programming: forward, turns, repeat & goal completion on all 3 levels", () => {
  for (const level of VISUAL_LEVELS) {
    const res = executeVisualProgram(level, level.suggestedProgram);
    assert.equal(res.outcome, "success", `Suggested solution must solve ${level.id}`);
    assert.equal(res.reachedGoal, true);
    assert.equal(res.errorCommandId, null);
    const last = res.frames[res.frames.length - 1];
    assert.equal(last.x, level.goal.x);
    assert.equal(last.y, level.goal.y);
  }
});

test("Visual programming: wall collision, boundary detection, invalid commands & bounds", () => {
  // Wall hit on level 2 (wall at [2, 3], start [0, 3] facing East)
  const wallHit = executeVisualProgram("level-2", [
    { id: "w1", type: "repeat", count: 3, action: "move" },
  ]);
  assert.equal(wallHit.outcome, "wall");
  assert.equal(wallHit.reachedGoal, false);
  assert.equal(wallHit.errorCommandId, "w1");

  // Boundary hit on level 1 (heading West from x=1 twice -> x=-1)
  const boundaryHit = executeVisualProgram("level-1", [
    { id: "b1", type: "turnLeft" },
    { id: "b2", type: "turnLeft" },
    { id: "b3", type: "repeat", count: 3, action: "move" },
  ]);
  assert.equal(boundaryHit.outcome, "boundary");
  assert.equal(boundaryHit.errorCommandId, "b3");

  // Invalid command & invalid repeat count
  const invalidCmd = executeVisualProgram("level-1", [{ id: "bad", type: "flyAway" }]);
  assert.equal(invalidCmd.outcome, "invalid");
  assert.equal(invalidCmd.errorCommandId, "bad");

  const invalidRep = executeVisualProgram("level-1", [
    { id: "rep-bad", type: "repeat", count: 99, action: "move" },
  ]);
  assert.equal(invalidRep.outcome, "invalid");
  assert.equal(invalidRep.errorCommandId, "rep-bad");

  // Too many commands rejected cleanly
  const overflow = Array.from({ length: MAX_COMMANDS + 2 }, (_, i) => ({
    id: `m-${i}`,
    type: "move",
  }));
  assert.equal(executeVisualProgram("level-1", overflow).outcome, "invalid");
});

/* ============================================================================
 * 3. ROBOT SENSOR LOGIC TESTS
 * ============================================================================ */
test("Robot sensors: geometry distance, threshold comparison, avoidance & clear path", () => {
  assert.equal(computeSensorDistance(18, 88), 70);
  assert.equal(computeSensorDistance(18, null), LANE_LENGTH_CM - 18);

  // Obstacle avoidance lifecycle
  let state = createSensorState({ thresholdCm: 25, obstacleCm: 85, speedCmS: 40 });
  assert.equal(state.distanceCm, 67);
  for (let i = 0; i < 40 && state.status !== "turned"; i += 1) {
    state = advanceSensorState(state, 0.15);
  }
  assert.equal(state.status, "turned");
  assert.equal(state.headingDeg, 90);
  assert.equal(state.obstacleDetected, true);
  assert.ok(state.distanceCm <= state.thresholdCm);

  // Clear path reaches lane end without false obstacle trigger
  let clearState = createSensorState({ thresholdCm: 25, obstacleCm: null, speedCmS: 45 });
  for (let i = 0; i < 40 && clearState.status !== "clear_end"; i += 1) {
    clearState = advanceSensorState(clearState, 0.2);
  }
  assert.equal(clearState.status, "clear_end");
  assert.equal(clearState.obstacleDetected, false);

  // Invalid inputs clamped safely & threshold/obstacle updates reset cleanly
  const safeInvalid = updateSensorThreshold(state, Number.NaN);
  assert.equal(safeInvalid.status, "idle");
  assert.equal(safeInvalid.thresholdCm, 28);

  const movedObs = updateSensorObstacle(safeInvalid, 999);
  assert.equal(movedObs.obstacleCm, 112);
});

/* ============================================================================
 * 4. SORTING ALGORITHMS TESTS (Bubble, Insertion, Selection)
 * ============================================================================ */
const SORT_CASES = [
  { name: "already sorted", input: [10, 20, 30, 40, 50] },
  { name: "reverse sorted", input: [90, 75, 50, 30, 15, 5] },
  { name: "duplicates", input: [42, 18, 42, 18, 65, 29, 18] },
  { name: "single element", input: [77] },
  { name: "empty", input: [] },
  { name: "negative values", input: [12, -5, 0, -18, 7, -5] },
];

for (const [algoName, fn] of [
  ["Bubble Sort", generateBubbleSortSteps],
  ["Insertion Sort", generateInsertionSortSteps],
  ["Selection Sort", generateSelectionSortSteps],
]) {
  test(`Sorting (${algoName}): edge cases, order & element preservation`, () => {
    for (const tc of SORT_CASES) {
      const expected = [...tc.input].sort((a, b) => a - b);
      const { steps, result, stats } = fn(tc.input);
      assert.deepEqual(result, expected, `${algoName} failed on ${tc.name}`);
      assert.deepEqual(
        steps[steps.length - 1].array,
        expected,
        `${algoName} final step array mismatch on ${tc.name}`
      );
      assert.ok(steps.length >= 2);
      assert.ok(stats.comparisons >= 0 && stats.swaps >= 0 && stats.writes >= 0);
    }
  });
}

/* ============================================================================
 * 5. SEARCHING ALGORITHMS TESTS (Linear & Binary)
 * ============================================================================ */
test("Searching: first, last, middle, duplicates, missing target & binary interval narrowing", () => {
  const sorted = [12, 24, 36, 48, 48, 60, 72, 84];

  for (const target of [12, 84, 36, 48]) {
    const lin = generateLinearSearchSteps(sorted, target);
    assert.ok(lin.foundIndex >= 0 && sorted[lin.foundIndex] === target);

    const bin = generateBinarySearchSteps(sorted, target);
    assert.ok(bin.foundIndex >= 0 && bin.array[bin.foundIndex] === target);
  }

  // Missing target
  assert.equal(generateLinearSearchSteps(sorted, 999).foundIndex, -1);
  assert.equal(generateBinarySearchSteps(sorted, 999).foundIndex, -1);

  // Unsorted input is automatically sorted for Binary Search & flagged
  const binUnsorted = generateBinarySearchSteps([50, 10, 40, 20, 30], 40);
  assert.equal(binUnsorted.wasAutoSorted, true);
  assert.deepEqual(binUnsorted.array, [10, 20, 30, 40, 50]);
  assert.equal(binUnsorted.foundIndex, 3);

  // Verify binary search strictly shrinks interval across misses
  const binMiss = generateBinarySearchSteps(sorted, 55);
  const widths = binMiss.steps
    .filter((s) => s.searchRange)
    .map((s) => s.searchRange[1] - s.searchRange[0]);
  assert.ok(widths.length >= 2);
  assert.ok(widths[widths.length - 1] < widths[0]);
});

/* ============================================================================
 * 6. AI k-NN CLASSIFICATION TESTS
 * ============================================================================ */
test("AI k-NN: k=1/3/5, insufficient samples, identical coords, ties & bounded sample cap", () => {
  const { samples } = AI_PRESET_DATASETS.clusters;

  // Query directly on a Group A sample
  for (const k of [1, 3, 5]) {
    const res = classifyNearestNeighbors(samples, { x: 22, y: 28 }, k);
    assert.equal(res.prediction, "A");
    assert.equal(res.effectiveK, k);
    assert.equal(res.neighbors[0].distance, 0);
    // Verify ascending distance ordering
    for (let i = 1; i < res.neighbors.length; i += 1) {
      assert.ok(res.neighbors[i].distance >= res.neighbors[i - 1].distance);
    }
  }

  // Query near Group B cluster
  const resB = classifyNearestNeighbors(samples, { x: 78, y: 74 }, 3);
  assert.equal(resB.prediction, "B");
  assert.equal(resB.votes.B, 3);

  // Empty dataset & insufficient samples (< k)
  const emptyRes = classifyNearestNeighbors([], { x: 50, y: 50 }, 3);
  assert.equal(emptyRes.prediction, "none");
  assert.equal(emptyRes.insufficientSamples, true);
  assert.equal(emptyRes.effectiveK, 0);

  const sparse = [
    { id: "p1", x: 30, y: 30, label: "A" },
    { id: "p2", x: 70, y: 70, label: "B" },
  ];
  const tieRes = classifyNearestNeighbors(sparse, { x: 50, y: 50 }, 5);
  assert.equal(tieRes.insufficientSamples, true);
  assert.equal(tieRes.effectiveK, 2);
  assert.equal(tieRes.isTie, true);
  assert.equal(tieRes.prediction, "tie");

  // Identical coordinates handled deterministically
  const identical = [
    { id: "i1", x: 40, y: 40, label: "A" },
    { id: "i2", x: 40, y: 40, label: "B" },
    { id: "i3", x: 40, y: 40, label: "A" },
  ];
  const identRes = classifyNearestNeighbors(identical, { x: 40, y: 40 }, 3);
  assert.equal(identRes.prediction, "A");
  assert.equal(identRes.votes.A, 2);

  // Bounded sample count enforced
  let list = [];
  for (let i = 0; i < MAX_AI_SAMPLES + 10; i += 1) {
    list = addSamplePoint(list, { x: 10 + i, y: 20 + i, label: i % 2 === 0 ? "A" : "B" });
  }
  assert.equal(list.length, MAX_AI_SAMPLES);
});

/* ============================================================================
 * 7. ROUTE-SCOPED BILINGUAL TEACHING LOCALE PARITY
 * ============================================================================ */
function collectLocaleShape(obj, prefix = "", out = new Map()) {
  if (Array.isArray(obj)) {
    out.set(prefix, `array:${obj.length}`);
    obj.forEach((item, idx) => collectLocaleShape(item, `${prefix}[${idx}]`, out));
    return out;
  }
  if (obj && typeof obj === "object") {
    for (const [key, val] of Object.entries(obj)) {
      collectLocaleShape(val, prefix ? `${prefix}.${key}` : key, out);
    }
    return out;
  }
  assert.equal(typeof obj, "string", `Expected string at ${prefix}`);
  assert.ok(obj.trim().length > 0, `Empty translation string at ${prefix}`);
  out.set(prefix, "string");
  return out;
}

test("Teaching Lab locales: strict VI <-> EN key and non-empty parity", () => {
  const viMap = collectLocaleShape(TEACHING_LAB_LOCALES.vi);
  const enMap = collectLocaleShape(TEACHING_LAB_LOCALES.en);
  assert.equal(viMap.size, enMap.size);
  for (const [k, v] of viMap.entries()) {
    assert.equal(enMap.get(k), v, `Mismatch at teachingLabs.${k}`);
  }
});
