/**
 * Pure local 2D k-Nearest Neighbors (k-NN) educational classification engine.
 * Synthetic coordinate space [0, 100] x [0, 100]. Zero external APIs or ML libraries.
 */

export const MAX_AI_SAMPLES = 32;
export const ALLOWED_K_VALUES = [1, 3, 5];

export const AI_PRESET_DATASETS = {
  clusters: {
    id: "clusters",
    query: { x: 48, y: 52 },
    samples: [
      { id: "a1", x: 22, y: 28, label: "A" },
      { id: "a2", x: 30, y: 20, label: "A" },
      { id: "a3", x: 18, y: 42, label: "A" },
      { id: "a4", x: 36, y: 36, label: "A" },
      { id: "a5", x: 28, y: 50, label: "A" },
      { id: "b1", x: 74, y: 66, label: "B" },
      { id: "b2", x: 64, y: 76, label: "B" },
      { id: "b3", x: 82, y: 54, label: "B" },
      { id: "b4", x: 68, y: 58, label: "B" },
      { id: "b5", x: 78, y: 78, label: "B" },
    ],
  },
  boundary: {
    id: "boundary",
    query: { x: 52, y: 48 },
    samples: [
      { id: "a1", x: 28, y: 32, label: "A" },
      { id: "a2", x: 42, y: 44, label: "A" },
      { id: "a3", x: 38, y: 62, label: "A" },
      { id: "a4", x: 24, y: 56, label: "A" },
      { id: "a5", x: 50, y: 36, label: "A" },
      { id: "b1", x: 58, y: 46, label: "B" },
      { id: "b2", x: 66, y: 34, label: "B" },
      { id: "b3", x: 74, y: 58, label: "B" },
      { id: "b4", x: 60, y: 68, label: "B" },
      { id: "b5", x: 46, y: 58, label: "B" },
    ],
  },
};

export function clampCoord(val, fallback = 50) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Number(Math.max(4, Math.min(96, n)).toFixed(1));
}

export function euclideanDistance(p1, p2) {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.hypot(dx, dy);
}

/**
 * Classifies a query point (x, y) against bounded synthetic samples using k-NN.
 * Handles empty datasets, k > samples.length, identical coordinates, and ties cleanly.
 */
export function classifyNearestNeighbors(samples = [], query = { x: 50, y: 50 }, requestedK = 3) {
  const safeQuery = {
    x: clampCoord(query?.x, 50),
    y: clampCoord(query?.y, 50),
  };

  const validSamples = Array.isArray(samples)
    ? samples
        .slice(0, MAX_AI_SAMPLES)
        .filter(
          (s) =>
            s &&
            (s.label === "A" || s.label === "B") &&
            Number.isFinite(Number(s.x)) &&
            Number.isFinite(Number(s.y))
        )
        .map((s, idx) => ({
          id: s.id ?? `pt-${idx}`,
          x: clampCoord(s.x),
          y: clampCoord(s.y),
          label: s.label,
          orderIndex: idx,
        }))
    : [];

  const cleanK = ALLOWED_K_VALUES.includes(Number(requestedK)) ? Number(requestedK) : 3;
  const totalSamples = validSamples.length;
  const countA = validSamples.filter((s) => s.label === "A").length;
  const countB = validSamples.filter((s) => s.label === "B").length;

  if (totalSamples === 0) {
    return {
      query: safeQuery,
      requestedK: cleanK,
      effectiveK: 0,
      insufficientSamples: true,
      prediction: "none",
      isTie: false,
      votes: { A: 0, B: 0 },
      voteRatio: { A: 0, B: 0 },
      neighbors: [],
      radius: 0,
      counts: { total: 0, A: 0, B: 0 },
    };
  }

  const effectiveK = Math.min(cleanK, totalSamples);
  const ranked = validSamples
    .map((sample) => ({
      ...sample,
      distance: Number(euclideanDistance(safeQuery, sample).toFixed(2)),
    }))
    .sort((a, b) => a.distance - b.distance || a.orderIndex - b.orderIndex);

  const neighbors = ranked.slice(0, effectiveK);
  let votesA = 0;
  let votesB = 0;
  for (const nb of neighbors) {
    if (nb.label === "A") votesA += 1;
    else votesB += 1;
  }

  const isTie = votesA === votesB;
  let prediction = "tie";
  if (!isTie) {
    prediction = votesA > votesB ? "A" : "B";
  }

  const radius = neighbors.length > 0 ? neighbors[neighbors.length - 1].distance : 0;

  return {
    query: safeQuery,
    requestedK: cleanK,
    effectiveK,
    insufficientSamples: totalSamples < cleanK,
    prediction,
    isTie,
    votes: { A: votesA, B: votesB },
    voteRatio: {
      A: Number((votesA / effectiveK).toFixed(2)),
      B: Number((votesB / effectiveK).toFixed(2)),
    },
    neighbors,
    radius,
    counts: { total: totalSamples, A: countA, B: countB },
  };
}

export function addSamplePoint(samples, point) {
  if (!Array.isArray(samples)) return [];
  if (samples.length >= MAX_AI_SAMPLES) return samples;
  const label = point?.label === "B" ? "B" : "A";
  const next = {
    id: point?.id ?? `${label.toLowerCase()}-${Date.now()}-${samples.length}`,
    x: clampCoord(point?.x, 50),
    y: clampCoord(point?.y, 50),
    label,
  };
  return [...samples, next];
}
