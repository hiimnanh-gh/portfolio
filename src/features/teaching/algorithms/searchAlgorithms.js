/**
 * Authentic Linear Search and Binary Search step generators.
 * Supports duplicates, edge indices, sorted-array requirement and not-found cases.
 */

export const MAX_SEARCH_ARRAY_LEN = 16;

export const SEARCH_ALGORITHMS = {
  linear: {
    id: "linear",
    kind: "searching",
    requiresSorted: false,
    complexity: { best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" },
    pseudocode: [
      "for i = 0 to n - 1:",
      "  if arr[i] == target:",
      "    return i  // found",
      "return -1     // not found",
    ],
  },
  binary: {
    id: "binary",
    kind: "searching",
    requiresSorted: true,
    complexity: { best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(1)" },
    pseudocode: [
      "low = 0; high = n - 1",
      "while low <= high:",
      "  mid = floor((low + high) / 2)",
      "  if arr[mid] == target: return mid",
      "  else if arr[mid] < target: low = mid + 1",
      "  else: high = mid - 1",
      "return -1",
    ],
  },
};

function sanitizeSearchArray(values) {
  if (!Array.isArray(values)) return [];
  return values
    .slice(0, MAX_SEARCH_ARRAY_LEN)
    .map((v) => Number(v))
    .filter((v) => Number.isFinite(v));
}

export function generateLinearSearchSteps(inputValues, targetValue) {
  const arr = sanitizeSearchArray(inputValues);
  const target = Number(targetValue);
  const stats = { step: 0, comparisons: 0, swaps: 0, writes: 0 };
  const steps = [
    {
      array: [...arr],
      target,
      inspecting: null,
      foundIndex: null,
      searchRange: arr.length > 0 ? [0, arr.length - 1] : null,
      mid: null,
      eliminated: [],
      activeLine: 0,
      stats: { ...stats },
      noteKey: "searchReady",
      noteParams: { target },
    },
  ];

  const eliminated = [];
  for (let i = 0; i < arr.length; i += 1) {
    stats.step += 1;
    stats.comparisons += 1;
    const matched = arr[i] === target;
    steps.push({
      array: [...arr],
      target,
      inspecting: i,
      foundIndex: matched ? i : null,
      searchRange: [i, arr.length - 1],
      mid: null,
      eliminated: [...eliminated],
      activeLine: matched ? 2 : 1,
      stats: { ...stats },
      noteKey: matched ? "foundAt" : "linearMiss",
      noteParams: { index: i, val: arr[i], target },
    });

    if (matched) {
      return { steps, foundIndex: i, array: arr, stats };
    }
    eliminated.push(i);
  }

  stats.step += 1;
  steps.push({
    array: [...arr],
    target,
    inspecting: null,
    foundIndex: -1,
    searchRange: null,
    mid: null,
    eliminated: [...eliminated],
    activeLine: 3,
    stats: { ...stats },
    noteKey: "notFound",
    noteParams: { target },
  });

  return { steps, foundIndex: -1, array: arr, stats };
}

export function generateBinarySearchSteps(inputValues, targetValue) {
  const raw = sanitizeSearchArray(inputValues);
  const wasAlreadySorted = raw.every((val, idx) => idx === 0 || raw[idx - 1] <= val);
  const arr = wasAlreadySorted ? [...raw] : [...raw].sort((a, b) => a - b);
  const target = Number(targetValue);
  const stats = { step: 0, comparisons: 0, swaps: 0, writes: 0 };

  const steps = [
    {
      array: [...arr],
      target,
      inspecting: null,
      foundIndex: null,
      searchRange: arr.length > 0 ? [0, arr.length - 1] : null,
      mid: null,
      eliminated: [],
      wasAutoSorted: !wasAlreadySorted,
      activeLine: 0,
      stats: { ...stats },
      noteKey: "binaryReady",
      noteParams: { target },
    },
  ];

  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const eliminated = [];
    for (let idx = 0; idx < arr.length; idx += 1) {
      if (idx < low || idx > high) eliminated.push(idx);
    }

    stats.step += 1;
    stats.comparisons += 1;

    if (arr[mid] === target) {
      steps.push({
        array: [...arr],
        target,
        inspecting: mid,
        foundIndex: mid,
        searchRange: [low, high],
        mid,
        eliminated,
        wasAutoSorted: !wasAlreadySorted,
        activeLine: 3,
        stats: { ...stats },
        noteKey: "foundAt",
        noteParams: { index: mid, val: arr[mid], target },
      });
      return { steps, foundIndex: mid, array: arr, wasAutoSorted: !wasAlreadySorted, stats };
    }

    const goRight = arr[mid] < target;
    steps.push({
      array: [...arr],
      target,
      inspecting: mid,
      foundIndex: null,
      searchRange: [low, high],
      mid,
      eliminated,
      wasAutoSorted: !wasAlreadySorted,
      activeLine: goRight ? 4 : 5,
      stats: { ...stats },
      noteKey: goRight ? "binaryGoRight" : "binaryGoLeft",
      noteParams: { mid, val: arr[mid], target },
    });

    if (goRight) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  stats.step += 1;
  steps.push({
    array: [...arr],
    target,
    inspecting: null,
    foundIndex: -1,
    searchRange: null,
    mid: null,
    eliminated: Array.from({ length: arr.length }, (_, idx) => idx),
    wasAutoSorted: !wasAlreadySorted,
    activeLine: 6,
    stats: { ...stats },
    noteKey: "notFound",
    noteParams: { target },
  });

  return { steps, foundIndex: -1, array: arr, wasAutoSorted: !wasAlreadySorted, stats };
}

export function runSearchAlgorithm(algoId, values, target) {
  if (algoId === "binary") return generateBinarySearchSteps(values, target);
  return generateLinearSearchSteps(values, target);
}
