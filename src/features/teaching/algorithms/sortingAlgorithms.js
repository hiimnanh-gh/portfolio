/**
 * Authentic, bounded sorting algorithm implementations that record real execution steps.
 * Distinguishes comparisons, swaps and writes accurately.
 * Independently testable in Node.
 */

export const MAX_SORT_ARRAY_LEN = 16;

export const SORTING_ALGORITHMS = {
  bubble: {
    id: "bubble",
    kind: "sorting",
    complexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)" },
    pseudocode: [
      "for i = 0 to n - 2:",
      "  swapped = false",
      "  for j = 0 to n - 2 - i:",
      "    if arr[j] > arr[j + 1]:",
      "      swap(arr[j], arr[j + 1]); swapped = true",
      "  if not swapped: break",
    ],
  },
  insertion: {
    id: "insertion",
    kind: "sorting",
    complexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)" },
    pseudocode: [
      "for i = 1 to n - 1:",
      "  key = arr[i]; j = i - 1",
      "  while j >= 0 and arr[j] > key:",
      "    arr[j + 1] = arr[j]; j = j - 1",
      "  arr[j + 1] = key",
    ],
  },
  selection: {
    id: "selection",
    kind: "sorting",
    complexity: { best: "O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)" },
    pseudocode: [
      "for i = 0 to n - 2:",
      "  minIdx = i",
      "  for j = i + 1 to n - 1:",
      "    if arr[j] < arr[minIdx]: minIdx = j",
      "  if minIdx != i: swap(arr[i], arr[minIdx])",
    ],
  },
};

function sanitizeInput(values) {
  if (!Array.isArray(values)) return [];
  return values
    .slice(0, MAX_SORT_ARRAY_LEN)
    .map((v) => Number(v))
    .filter((v) => Number.isFinite(v));
}

function makeStep(array, patch) {
  return {
    array: [...array],
    comparing: patch.comparing ?? [],
    swapping: patch.swapping ?? [],
    writing: patch.writing ?? [],
    keyIndex: patch.keyIndex ?? null,
    minIndex: patch.minIndex ?? null,
    sorted: patch.sorted ?? [],
    activeLine: patch.activeLine ?? 0,
    stats: { ...patch.stats },
    noteKey: patch.noteKey ?? "ready",
    noteParams: patch.noteParams ?? {},
  };
}

export function generateBubbleSortSteps(inputValues) {
  const arr = sanitizeInput(inputValues);
  const n = arr.length;
  const stats = { step: 0, comparisons: 0, swaps: 0, writes: 0 };
  const sorted = [];
  const steps = [makeStep(arr, { sorted, activeLine: 0, stats, noteKey: "ready" })];

  if (n <= 1) {
    const all = n === 1 ? [0] : [];
    steps.push(makeStep(arr, { sorted: all, activeLine: 5, stats, noteKey: "done" }));
    return { steps, result: [...arr], stats };
  }

  for (let i = 0; i < n - 1; i += 1) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j += 1) {
      stats.step += 1;
      stats.comparisons += 1;
      steps.push(
        makeStep(arr, {
          comparing: [j, j + 1],
          sorted: [...sorted],
          activeLine: 3,
          stats,
          noteKey: "comparePair",
          noteParams: { a: arr[j], b: arr[j + 1] },
        })
      );

      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swapped = true;
        stats.step += 1;
        stats.swaps += 1;
        stats.writes += 2;
        steps.push(
          makeStep(arr, {
            swapping: [j, j + 1],
            sorted: [...sorted],
            activeLine: 4,
            stats,
            noteKey: "swapPair",
            noteParams: { a: arr[j + 1], b: arr[j] },
          })
        );
      }
    }
    sorted.push(n - 1 - i);
    if (!swapped) {
      for (let k = 0; k < n - 1 - i; k += 1) {
        if (!sorted.includes(k)) sorted.push(k);
      }
      stats.step += 1;
      steps.push(
        makeStep(arr, {
          sorted: [...sorted],
          activeLine: 5,
          stats,
          noteKey: "earlyExit",
        })
      );
      return { steps, result: [...arr], stats };
    }
  }

  sorted.push(0);
  stats.step += 1;
  steps.push(makeStep(arr, { sorted: [...sorted], activeLine: 5, stats, noteKey: "done" }));
  return { steps, result: [...arr], stats };
}

export function generateInsertionSortSteps(inputValues) {
  const arr = sanitizeInput(inputValues);
  const n = arr.length;
  const stats = { step: 0, comparisons: 0, swaps: 0, writes: 0 };
  const steps = [makeStep(arr, { sorted: n > 0 ? [0] : [], activeLine: 0, stats, noteKey: "ready" })];

  if (n <= 1) {
    steps.push(makeStep(arr, { sorted: n === 1 ? [0] : [], activeLine: 4, stats, noteKey: "done" }));
    return { steps, result: [...arr], stats };
  }

  for (let i = 1; i < n; i += 1) {
    const key = arr[i];
    const sortedPrefix = Array.from({ length: i }, (_, idx) => idx);
    stats.step += 1;
    steps.push(
      makeStep(arr, {
        keyIndex: i,
        sorted: sortedPrefix,
        activeLine: 1,
        stats,
        noteKey: "pickKey",
        noteParams: { key, index: i },
      })
    );

    let j = i - 1;
    while (j >= 0) {
      stats.step += 1;
      stats.comparisons += 1;
      steps.push(
        makeStep(arr, {
          comparing: [j, j + 1],
          keyIndex: j + 1,
          sorted: sortedPrefix,
          activeLine: 2,
          stats,
          noteKey: "compareKey",
          noteParams: { a: arr[j], key },
        })
      );

      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        stats.step += 1;
        stats.writes += 1;
        steps.push(
          makeStep(arr, {
            writing: [j + 1],
            keyIndex: j,
            sorted: sortedPrefix,
            activeLine: 3,
            stats,
            noteKey: "shiftRight",
            noteParams: { val: arr[j] },
          })
        );
        j -= 1;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    stats.step += 1;
    stats.writes += 1;
    const nextSorted = Array.from({ length: i + 1 }, (_, idx) => idx);
    steps.push(
      makeStep(arr, {
        writing: [j + 1],
        sorted: nextSorted,
        activeLine: 4,
        stats,
        noteKey: "insertKey",
        noteParams: { key, pos: j + 1 },
      })
    );
  }

  const allSorted = Array.from({ length: n }, (_, idx) => idx);
  steps.push(makeStep(arr, { sorted: allSorted, activeLine: 4, stats, noteKey: "done" }));
  return { steps, result: [...arr], stats };
}

export function generateSelectionSortSteps(inputValues) {
  const arr = sanitizeInput(inputValues);
  const n = arr.length;
  const stats = { step: 0, comparisons: 0, swaps: 0, writes: 0 };
  const sorted = [];
  const steps = [makeStep(arr, { sorted, activeLine: 0, stats, noteKey: "ready" })];

  if (n <= 1) {
    steps.push(makeStep(arr, { sorted: n === 1 ? [0] : [], activeLine: 4, stats, noteKey: "done" }));
    return { steps, result: [...arr], stats };
  }

  for (let i = 0; i < n - 1; i += 1) {
    let minIdx = i;
    stats.step += 1;
    steps.push(
      makeStep(arr, {
        minIndex: minIdx,
        sorted: [...sorted],
        activeLine: 1,
        stats,
        noteKey: "initMin",
        noteParams: { val: arr[minIdx], pos: i },
      })
    );

    for (let j = i + 1; j < n; j += 1) {
      stats.step += 1;
      stats.comparisons += 1;
      const isSmaller = arr[j] < arr[minIdx];
      if (isSmaller) {
        minIdx = j;
      }
      steps.push(
        makeStep(arr, {
          comparing: [j, minIdx],
          minIndex: minIdx,
          sorted: [...sorted],
          activeLine: 3,
          stats,
          noteKey: isSmaller ? "newMin" : "compareMin",
          noteParams: { val: arr[minIdx], candidate: arr[j] },
        })
      );
    }

    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
      stats.step += 1;
      stats.swaps += 1;
      stats.writes += 2;
      steps.push(
        makeStep(arr, {
          swapping: [i, minIdx],
          minIndex: i,
          sorted: [...sorted],
          activeLine: 4,
          stats,
          noteKey: "swapMin",
          noteParams: { val: arr[i], pos: i },
        })
      );
    }
    sorted.push(i);
  }

  sorted.push(n - 1);
  steps.push(makeStep(arr, { sorted: [...sorted], activeLine: 4, stats, noteKey: "done" }));
  return { steps, result: [...arr], stats };
}

export function runSortingAlgorithm(algoId, values) {
  if (algoId === "insertion") return generateInsertionSortSteps(values);
  if (algoId === "selection") return generateSelectionSortSteps(values);
  return generateBubbleSortSteps(values);
}

export function buildSampleDataset(preset = "balanced", count = 9, seed = 1) {
  const len = Math.max(6, Math.min(MAX_SORT_ARRAY_LEN, Math.floor(count)));
  if (preset === "nearlySorted") {
    const arr = Array.from({ length: len }, (_, i) => (i + 1) * 9);
    if (len >= 5) {
      [arr[1], arr[2]] = [arr[2], arr[1]];
      [arr[len - 3], arr[len - 2]] = [arr[len - 2], arr[len - 3]];
    }
    return arr;
  }
  if (preset === "reversed") {
    return Array.from({ length: len }, (_, i) => (len - i) * 9);
  }
  if (preset === "duplicates") {
    const pool = [18, 42, 18, 65, 29, 42, 84, 29, 55, 18, 65, 42, 73, 29, 84, 55];
    return pool.slice(0, len);
  }
  // Deterministic varied distribution based on seed
  let s = (Number(seed) * 1664525 + 1013904223) >>> 0;
  const out = [];
  for (let i = 0; i < len; i += 1) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    out.push(12 + (s % 82));
  }
  return out;
}
