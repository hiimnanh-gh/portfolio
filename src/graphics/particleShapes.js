// Deterministic procedural 3D particle sculptures for Section 03 (Capabilities).
// All four sculptures share the exact same particle count so every particle preserves
// its identity across smooth curved GPU morphing transitions.

const TAU = Math.PI * 2;
const { cos, sin, sqrt, abs, floor, PI } = Math;

export function getAdaptiveParticleCount() {
  if (typeof window === "undefined") return 14400;
  const width = window.innerWidth || 1280;
  const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
  if (width >= 1200 && cores >= 6) return 20480;
  if (width >= 960) return 14400;
  if (width >= 640) return 9216;
  return 4800;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalize3(x, y, z) {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
}

function createShapeBuffers(count) {
  return {
    positions: new Float32Array(count * 3),
    normals: new Float32Array(count * 3),
    meta: new Float32Array(count * 4), // [colorRole, energy, pathPhase, techGroup]
  };
}

// Helper: deterministic writer for a single particle slot
function createWriter(buffers, count) {
  let cursor = 0;
  const { positions, normals, meta } = buffers;
  return {
    remaining: () => Math.max(0, count - cursor),
    cursor: () => cursor,
    push(x, y, z, nx, ny, nz, role, energy, phase, techGroup) {
      if (cursor >= count) return;
      const i3 = cursor * 3;
      const i4 = cursor * 4;
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;
      const [unx, uny, unz] = normalize3(nx, ny, nz);
      normals[i3] = unx;
      normals[i3 + 1] = uny;
      normals[i3 + 2] = unz;
      meta[i4] = role;
      meta[i4 + 1] = energy;
      meta[i4 + 2] = phase;
      meta[i4 + 3] = techGroup;
      cursor += 1;
    },
  };
}

// Helper: sample particles along a 3D line segment (conduits, traces, wireframe cages)
function pushSegment(writer, n, a, b, jitter, role, energy, techGroup, rand, phaseOffset = 0) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const [nx, ny, nz] = normalize3(-dy || 0.2, dx || 0.9, dz || 0.3);
  for (let i = 0; i < n; i += 1) {
    const t = (i + 0.5) / n;
    const jx = (rand() - 0.5) * jitter;
    const jy = (rand() - 0.5) * jitter;
    const jz = (rand() - 0.5) * jitter;
    writer.push(
      a[0] + dx * t + jx,
      a[1] + dy * t + jy,
      a[2] + dz * t + jz,
      nx,
      ny,
      nz,
      role,
      energy,
      (t + phaseOffset) % 1,
      techGroup
    );
  }
}

// Helper: sample surface of a 3D axis-aligned box (with optional rotation around Y or Z)
function pushBoxSurface(writer, n, cx, cy, cz, hx, hy, hz, role, energy, techGroup, rand, rotZ = 0) {
  const areaXY = hx * hy;
  const areaXZ = hx * hz;
  const areaYZ = hy * hz;
  const total = areaXY + areaXZ + areaYZ || 1;
  const pXY = areaXY / total;
  const pXZ = (areaXY + areaXZ) / total;
  const czR = cos(rotZ);
  const szR = sin(rotZ);

  for (let i = 0; i < n; i += 1) {
    const pick = rand();
    const s = rand() < 0.5 ? -1 : 1;
    const u = (rand() * 2 - 1);
    const v = (rand() * 2 - 1);
    let lx, ly, lz, nx, ny, nz;
    if (pick < pXY) {
      lx = u * hx; ly = v * hy; lz = s * hz;
      nx = 0; ny = 0; nz = s;
    } else if (pick < pXZ) {
      lx = u * hx; ly = s * hy; lz = v * hz;
      nx = 0; ny = s; nz = 0;
    } else {
      lx = s * hx; ly = u * hy; lz = v * hz;
      nx = s; ny = 0; nz = 0;
    }
    const rx = rotZ ? lx * czR - ly * szR : lx;
    const ry = rotZ ? lx * szR + ly * czR : ly;
    const rnx = rotZ ? nx * czR - ny * szR : nx;
    const rny = rotZ ? nx * szR + ny * czR : ny;
    // Slight edge accent on box borders
    const edgeBoost = abs(u) > 0.86 || abs(v) > 0.86 ? 0.28 : 0;
    writer.push(
      cx + rx,
      cy + ry,
      cz + lz,
      rnx,
      rny,
      nz,
      role,
      Math.min(1, energy + edgeBoost),
      rand(),
      techGroup
    );
  }
}

// Helper: sample 12 edges of an oriented bounding box (wireframe cage)
function pushBoxWireframe(writer, n, cx, cy, cz, hx, hy, hz, role, energy, techGroup, rand, rotY = 0, rotX = 0) {
  const cY = cos(rotY), sY = sin(rotY);
  const cX = cos(rotX), sX = sin(rotX);
  const corners = [
    [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
    [-hx, -hy, hz],  [hx, -hy, hz],  [hx, hy, hz],  [-hx, hy, hz],
  ].map(([x, y, z]) => {
    const x1 = x * cY + z * sY;
    const z1 = -x * sY + z * cY;
    const y2 = y * cX - z1 * sX;
    const z2 = y * sX + z1 * cX;
    return [cx + x1, cy + y2, cz + z2];
  });
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  const perEdge = Math.max(4, floor(n / edges.length));
  for (let e = 0; e < edges.length; e += 1) {
    const [a, b] = edges[e];
    pushSegment(writer, perEdge, corners[a], corners[b], 0.004, role, energy, techGroup, rand, e / edges.length);
  }
}

// Helper: sample a 3D sphere shell (nodes, joints, optical eyes)
function pushSphere(writer, n, cx, cy, cz, radius, role, energy, techGroup) {
  for (let i = 0; i < n; i += 1) {
    // Fibonacci-like quasi-uniform distribution for crisp silhouette
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = sqrt(Math.max(0, 1 - y * y));
    const theta = i * 2.399963229728653;
    const nx = cos(theta) * r;
    const nz = sin(theta) * r;
    writer.push(
      cx + nx * radius,
      cy + y * radius,
      cz + nz * radius,
      nx,
      y,
      nz,
      role,
      energy,
      (i / n),
      techGroup
    );
  }
}

// Helper: sample a 3D ring / torus circle
function pushRing(writer, n, cx, cy, cz, radius, axis, role, energy, techGroup, rand, tubeR = 0.014) {
  for (let i = 0; i < n; i += 1) {
    const t = (i / n) * TAU;
    const phi = rand() * TAU;
    const rr = radius + cos(phi) * tubeR;
    const hh = sin(phi) * tubeR;
    let x, y, z, nx, ny, nz;
    if (axis === "y") {
      x = cx + cos(t) * rr; y = cy + hh; z = cz + sin(t) * rr;
      nx = cos(t); ny = sin(phi); nz = sin(t);
    } else if (axis === "z") {
      x = cx + cos(t) * rr; y = cy + sin(t) * rr; z = cz + hh;
      nx = cos(t); ny = sin(t); nz = sin(phi);
    } else {
      x = cx + hh; y = cy + cos(t) * rr; z = cz + sin(t) * rr;
      nx = sin(phi); ny = cos(t); nz = sin(t);
    }
    writer.push(x, y, z, nx, ny, nz, role, energy, i / n, techGroup);
  }
}

/* ============================================================================
 * SCULPTURE 01 — WEB & 3D SIMULATION: "THE PARAMETRIC KNOT"
 * Sculptural (2,3) torus-trefoil tube with analytical Frenet frame normals,
 * twin copper energy filaments, precision cross-section rings, and an outer
 * Compound OBB bounding reference cage (techGroup 3/4).
 * ============================================================================ */
function buildParametricKnot(count) {
  const buffers = createShapeBuffers(count);
  const writer = createWriter(buffers, count);
  const rand = mulberry32(1013);

  function knotCenter(u) {
    const r = 0.56 + 0.25 * cos(3 * u);
    return [r * cos(2 * u), 0.34 * sin(3 * u), r * sin(2 * u)];
  }

  function knotFrame(u) {
    const eps = 0.002;
    const p0 = knotCenter(u - eps);
    const p1 = knotCenter(u + eps);
    const T = normalize3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]);
    // Stable radial up hint prevents twist discontinuities
    const c = knotCenter(u);
    const hint = normalize3(c[0], c[1] + 0.15, c[2]);
    // B = normalize(T x hint)
    const B = normalize3(
      T[1] * hint[2] - T[2] * hint[1],
      T[2] * hint[0] - T[0] * hint[2],
      T[0] * hint[1] - T[1] * hint[0]
    );
    const N = normalize3(
      B[1] * T[2] - B[2] * T[1],
      B[2] * T[0] - B[0] * T[2],
      B[0] * T[1] - B[1] * T[0]
    );
    return { c, N, B };
  }

  // 1. Compound OBB outer reference cage (~9% of particles, techGroup 3 = Compound OBB / SAT)
  const obbCount = floor(count * 0.09);
  pushBoxWireframe(writer, obbCount, 0, 0, 0, 0.96, 0.56, 0.96, 0.98, 0.35, 3, rand, 0.28, 0.16);

  // 2. Precision cross-section rings along the parametric knot (~12% of particles, techGroup 4 = SAT)
  const ringSliceCount = 24;
  const ptsPerSlice = floor((count * 0.12) / ringSliceCount);
  for (let s = 0; s < ringSliceCount; s += 1) {
    const u = (s / ringSliceCount) * TAU;
    const { c, N, B } = knotFrame(u);
    const tubeR = 0.178;
    for (let k = 0; k < ptsPerSlice; k += 1) {
      const v = (k / ptsPerSlice) * TAU;
      const cv = cos(v);
      const sv = sin(v);
      const nx = N[0] * cv + B[0] * sv;
      const ny = N[1] * cv + B[1] * sv;
      const nz = N[2] * cv + B[2] * sv;
      writer.push(
        c[0] + nx * tubeR,
        c[1] + ny * tubeR,
        c[2] + nz * tubeR,
        nx,
        ny,
        nz,
        0.34,
        0.72,
        s / ringSliceCount,
        4
      );
    }
  }

  // 3. Twin luminous helical copper strands weaving around the surface (~18% of particles)
  const strandCount = floor(count * 0.18);
  for (let i = 0; i < strandCount; i += 1) {
    const strand = i % 2;
    const frac = i / strandCount;
    const u = frac * TAU;
    const v = u * 7 + strand * PI;
    const { c, N, B } = knotFrame(u);
    const tubeR = 0.172;
    const cv = cos(v);
    const sv = sin(v);
    const nx = N[0] * cv + B[0] * sv;
    const ny = N[1] * cv + B[1] * sv;
    const nz = N[2] * cv + B[2] * sv;
    writer.push(
      c[0] + nx * tubeR,
      c[1] + ny * tubeR,
      c[2] + nz * tubeR,
      nx,
      ny,
      nz,
      0.33,
      0.95,
      frac,
      strand === 0 ? 0 : 1
    );
  }

  // 4. Primary sculptural parametric torus-knot skin (~61% remaining particles)
  const rem = writer.remaining();
  const uSteps = floor(sqrt(rem * 3.2));
  const vSteps = Math.max(12, floor(rem / uSteps));
  for (let i = 0; i < rem; i += 1) {
    const ui = i % uSteps;
    const vi = floor(i / uSteps);
    const u = ((ui + (rand() - 0.5) * 0.35) / uSteps) * TAU;
    const v = ((vi + (rand() - 0.5) * 0.35) / vSteps) * TAU;
    const { c, N, B } = knotFrame(u);
    const ripple = 0.15 + 0.015 * sin(u * 6 + v * 2);
    const cv = cos(v);
    const sv = sin(v);
    const nx = N[0] * cv + B[0] * sv;
    const ny = N[1] * cv + B[1] * sv;
    const nz = N[2] * cv + B[2] * sv;
    const isAccentBand = abs(sin(v * 2 + u * 3)) > 0.88;
    writer.push(
      c[0] + nx * ripple,
      c[1] + ny * ripple,
      c[2] + nz * ripple,
      nx,
      ny,
      nz,
      isAccentBand ? 0.62 : 0.02,
      isAccentBand ? 0.45 : 0.08,
      ui / uSteps,
      i % 3 // Maps to TypeScript / React / Vite highlights
    );
  }

  return buffers;
}

/* ============================================================================
 * SCULPTURE 02 — BACKEND & DISTRIBUTED SYSTEMS: "THE DISTRIBUTED NETWORK"
 * Central Spring Boot processing core + nested JWT auth ring + 6 spatial
 * satellite service/cache/DB clusters + legitimate directed packet conduits.
 * ============================================================================ */
function buildDistributedNetwork(count) {
  const buffers = createShapeBuffers(count);
  const writer = createWriter(buffers, count);
  const rand = mulberry32(2027);

  // Core (0,0,0) + 6 distinct 3D spatial clusters
  const nodes = [
    { pos: [0.0, 0.0, 0.0], r: 0.24, type: "core", tech: 0 },        // 0: Spring Boot Core
    { pos: [-0.72, 0.36, 0.28], r: 0.15, type: "ring", tech: 2 },    // 1: Redis Cache Ring
    { pos: [0.74, 0.32, -0.22], r: 0.15, type: "cube", tech: 4 },    // 2: WebSocket Gateway
    { pos: [-0.56, -0.44, -0.46], r: 0.16, type: "db", tech: 3 },    // 3: MySQL Primary
    { pos: [0.58, -0.42, 0.44], r: 0.15, type: "db", tech: 3 },      // 4: MySQL Replica
    { pos: [0.04, 0.68, -0.34], r: 0.14, type: "auth", tech: 1 },    // 5: JWT Auth Node
    { pos: [-0.08, -0.66, 0.28], r: 0.13, type: "cube", tech: 4 },   // 6: Event Relay
  ];

  const links = [
    [0, 1, 2], [0, 2, 4], [0, 3, 3], [0, 4, 3], [0, 5, 1], [0, 6, 4],
    [1, 5, 1], [2, 5, 1], [1, 3, 2], [2, 4, 4], [3, 4, 3], [4, 6, 4], [3, 6, 0],
  ];

  // 1. Central Core: nested wireframe cube + glowing nucleus + equatorial JWT ring (~25%)
  pushBoxWireframe(writer, floor(count * 0.09), 0, 0, 0, 0.27, 0.27, 0.27, 0.33, 0.65, 0, rand, 0.4, 0.25);
  pushSphere(writer, floor(count * 0.09), 0, 0, 0, 0.16, 0.02, 0.4, 0, rand);
  pushRing(writer, floor(count * 0.05), 0, 0, 0, 0.38, "y", 0.33, 0.9, 1, rand, 0.015);
  pushRing(writer, floor(count * 0.04), 0, 0, 0, 0.44, "x", 0.96, 0.55, 1, rand, 0.01);

  // 2. Satellite Node Clusters (~36%)
  const satBudget = floor(count * 0.36);
  const perSat = floor(satBudget / (nodes.length - 1));
  for (let idx = 1; idx < nodes.length; idx += 1) {
    const { pos: [x, y, z], r, type, tech } = nodes[idx];
    if (type === "ring") {
      // Redis: high-speed memory cache double ring + inner core
      pushRing(writer, floor(perSat * 0.46), x, y, z, r * 1.18, "y", 0.33, 0.92, tech, rand, 0.02);
      pushRing(writer, floor(perSat * 0.24), x, y, z, r * 0.85, "z", 0.02, 0.5, tech, rand, 0.012);
      pushSphere(writer, floor(perSat * 0.30), x, y, z, r * 0.52, 0.04, 0.3, tech, rand);
    } else if (type === "db") {
      // MySQL: stacked disk storage layers (3 horizontal rings + shell)
      for (let tier = -1; tier <= 1; tier += 1) {
        pushRing(writer, floor(perSat * 0.24), x, y + tier * 0.075, z, r, "y", tier === 0 ? 0.33 : 0.96, 0.52, tech, rand, 0.016);
      }
      pushBoxWireframe(writer, floor(perSat * 0.28), x, y, z, r * 0.72, r * 0.95, r * 0.72, 0.05, 0.25, tech, rand, 0.35, 0);
    } else if (type === "auth") {
      // JWT Auth: dual orthogonal security shield rings + core
      pushRing(writer, floor(perSat * 0.38), x, y, z, r * 1.2, "z", 0.33, 0.88, tech, rand, 0.016);
      pushRing(writer, floor(perSat * 0.32), x, y, z, r * 1.0, "y", 0.02, 0.6, tech, rand, 0.012);
      pushSphere(writer, floor(perSat * 0.30), x, y, z, r * 0.55, 0.33, 0.7, tech, rand);
    } else {
      // WebSocket / Relay: crisp wireframe cube + glowing hub
      pushBoxWireframe(writer, floor(perSat * 0.58), x, y, z, r, r, r, 0.02, 0.48, tech, rand, 0.5, 0.3);
      pushSphere(writer, floor(perSat * 0.42), x, y, z, r * 0.52, 0.96, 0.65, tech, rand);
    }
  }

  // 3. Outer Spatial Architectural Frame Ring (~7%)
  pushRing(writer, floor(count * 0.07), 0, 0, 0, 1.02, "y", 0.98, 0.22, 0, rand, 0.008);

  // 4. Directed Signal Conduits with Animated Data Packet Channels (~30% remaining)
  const linkRem = writer.remaining();
  const perLink = Math.max(24, floor(linkRem / links.length));
  for (let l = 0; l < links.length; l += 1) {
    const [aIdx, bIdx, tech] = links[l];
    const a = nodes[aIdx].pos;
    const b = nodes[bIdx].pos;
    const isCoreLink = aIdx === 0;
    // Slight curved arc midpoint so pathways read cleanly in 3D space
    const mid = [
      (a[0] + b[0]) * 0.5,
      (a[1] + b[1]) * 0.5 + (isCoreLink ? 0.08 : -0.06),
      (a[2] + b[2]) * 0.5,
    ];
    const nPts = l === links.length - 1 ? writer.remaining() : perLink;
    for (let i = 0; i < nPts; i += 1) {
      const t = (i + 0.5) / nPts;
      const omt = 1 - t;
      const px = omt * omt * a[0] + 2 * omt * t * mid[0] + t * t * b[0];
      const py = omt * omt * a[1] + 2 * omt * t * mid[1] + t * t * b[1];
      const pz = omt * omt * a[2] + 2 * omt * t * mid[2] + t * t * b[2];
      writer.push(
        px + (rand() - 0.5) * 0.008,
        py + (rand() - 0.5) * 0.008,
        pz + (rand() - 0.5) * 0.008,
        0,
        1,
        0.2,
        isCoreLink ? 0.33 : 0.95,
        isCoreLink ? 0.96 : 0.78, // High energy = shader sends luminous packets along phase t!
        (t + l * 0.17) % 1,
        tech
      );
    }
  }

  return buffers;
}

/* ============================================================================
 * SCULPTURE 03 — EMBEDDED C11 / STM32F4: "THE DIGITAL MICROCONTROLLER"
 * Dense 3D LQFP processor package + 4 edges of 3D bent gull-wing pins +
 * multi-layer PCB traces with electrical pulses + PID/PWM control waveform!
 * ============================================================================ */
function buildMicrocontroller(count) {
  const buffers = createShapeBuffers(count);
  const writer = createWriter(buffers, count);
  const rand = mulberry32(3041);

  // 1. Central 3D LQFP Silicon Package (~34% of particles, techGroup 0 = GCC / Core)
  const pkgCount = floor(count * 0.34);
  pushBoxSurface(writer, floor(pkgCount * 0.72), 0, 0.03, 0, 0.44, 0.075, 0.44, 0.04, 0.12, 0, rand);
  // Crisp chamfered wireframe border around IC package
  pushBoxWireframe(writer, floor(pkgCount * 0.14), 0, 0.03, 0, 0.45, 0.08, 0.45, 0.33, 0.65, 0, rand, 0, 0);
  // Internal silicon die core + Pin-1 index marker on top face (y = +0.11)
  pushBoxWireframe(writer, floor(pkgCount * 0.08), 0, 0.115, 0, 0.19, 0.015, 0.19, 0.33, 0.85, 2, rand, 0, 0);
  pushRing(writer, floor(pkgCount * 0.06), -0.31, 0.115, -0.31, 0.048, "y", 0.33, 0.92, 0, rand, 0.007);

  // 2. Four Edges of Sculpted 3D Gull-Wing Connector Pins (12 pins × 4 sides = 48 pins, ~20%)
  const pinsPerSide = 12;
  const pinPts = floor((count * 0.2) / (pinsPerSide * 4));
  for (let side = 0; side < 4; side += 1) {
    const angle = side * (PI * 0.5);
    const ca = cos(angle);
    const sa = sin(angle);
    const rotXZ = (lx, ly, lz) => [lx * ca - lz * sa, ly, lx * sa + lz * ca];

    for (let p = 0; p < pinsPerSide; p += 1) {
      const offset = ((p / (pinsPerSide - 1)) - 0.5) * 0.72;
      const tech = side === 0 ? 1 : side === 1 ? 4 : side === 2 ? 2 : 3; // CAN / PWM / RingBuffer / PID
      // Gull-wing 3-point profile: shoulder -> knee drop -> PCB solder foot
      const p0 = rotXZ(offset, 0.01, 0.44);
      const p1 = rotXZ(offset, 0.01, 0.54);
      const p2 = rotXZ(offset, -0.12, 0.58);
      const p3 = rotXZ(offset, -0.12, 0.65);
      const n1 = Math.max(2, floor(pinPts * 0.34));
      const n2 = Math.max(2, floor(pinPts * 0.36));
      const n3 = Math.max(2, pinPts - n1 - n2);
      pushSegment(writer, n1, p0, p1, 0.004, 0.02, 0.42, tech, rand, 0);
      pushSegment(writer, n2, p1, p2, 0.004, 0.02, 0.48, tech, rand, 0.35);
      pushSegment(writer, n3, p2, p3, 0.004, 0.33, 0.65, tech, rand, 0.7);
    }
  }

  // 3. Multi-Layer Radiating 45°-Mitered Copper PCB Traces with Pulse Phase (~26%)
  const traceCount = 4 * 8; // 8 primary traces radiating per side
  const ptsPerTrace = floor((count * 0.26) / traceCount);
  for (let side = 0; side < 4; side += 1) {
    const angle = side * (PI * 0.5);
    const ca = cos(angle);
    const sa = sin(angle);
    const rotXZ = (lx, ly, lz) => [lx * ca - lz * sa, ly, lx * sa + lz * ca];
    const tech = side === 0 ? 1 : side === 1 ? 4 : side === 2 ? 2 : 3;

    for (let t = 0; t < 8; t += 1) {
      const u = ((t / 7) - 0.5) * 0.68;
      const spread = u * 1.48;
      const yLayer = t % 2 === 0 ? -0.125 : -0.185;
      const a = rotXZ(u, yLayer, 0.64);
      const b = rotXZ(u, yLayer, 0.78);
      const c = rotXZ(spread, yLayer, 0.94);
      const d = rotXZ(spread, yLayer, 1.06);
      const s1 = floor(ptsPerTrace * 0.26);
      const s2 = floor(ptsPerTrace * 0.44);
      const s3 = Math.max(2, ptsPerTrace - s1 - s2);
      const role = t % 2 === 0 ? 0.33 : 0.65;
      pushSegment(writer, s1, a, b, 0.003, role, 0.92, tech, rand, 0.0);
      pushSegment(writer, s2, b, c, 0.003, role, 0.95, tech, rand, 0.35);
      pushSegment(writer, s3, c, d, 0.003, role, 0.92, tech, rand, 0.72);
    }
  }

  // 4. Elevated 3D PID Step-Response & PWM Waveform Ribbon above the PCB (~10%, techGroup 3 & 4)
  const wavePts = floor(count * 0.1);
  const pidPts = floor(wavePts * 0.55);
  const pwmPts = wavePts - pidPts;
  for (let i = 0; i < pidPts; i += 1) {
    const s = i / pidPts;
    const x = (s - 0.5) * 1.56;
    // Authentic damped second-order PID step response curve
    const stepVal = s < 0.08 ? 0 : 1 - Math.exp(-5.4 * (s - 0.08)) * cos(16 * (s - 0.08));
    const y = 0.24 + stepVal * 0.22;
    writer.push(x, y, -0.78, 0, 0.6, 0.8, 0.98, 0.9, s, 3);
  }
  for (let i = 0; i < pwmPts; i += 1) {
    const s = i / pwmPts;
    const x = (s - 0.5) * 1.56;
    // Square PWM pulse train with varying duty cycle
    const duty = 0.25 + 0.5 * s;
    const cyc = (s * 7) % 1;
    const y = 0.22 + (cyc < duty ? 0.14 : 0);
    writer.push(x, y, 0.78, 0, 0.6, 0.8, 0.33, 0.94, s, 4);
  }

  // 5. PCB Substrate Framing Grid & Peripheral Vias (~10% remaining)
  const pcbRem = writer.remaining();
  pushBoxWireframe(writer, floor(pcbRem * 0.55), 0, -0.155, 0, 1.06, 0.032, 1.06, 0.96, 0.28, 1, rand, 0, 0);
  const dotRem = writer.remaining();
  const gridN = Math.max(8, floor(sqrt(dotRem)));
  for (let i = 0; i < dotRem; i += 1) {
    const gx = ((i % gridN) / (gridN - 1) - 0.5) * 2.02;
    const gz = (floor(i / gridN) / Math.max(1, floor(dotRem / gridN)) - 0.5) * 2.02;
    writer.push(gx, -0.19, gz, 0, 1, 0, 0.98, 0.12, rand(), 2);
  }

  return buffers;
}

/* ============================================================================
 * SCULPTURE 04 — PEDAGOGY & TOOLING: "EDUCATIONAL ROBOTICS SCULPTURE"
 * Recognizable 3D point-cloud educational robot (visor head, twin luminous
 * optical sensors, articulated arms, wheeled rover base + 3 orbiting
 * programming blocks connected by logical instruction pathways).
 * ============================================================================ */
function buildEducationalRobot(count) {
  const buffers = createShapeBuffers(count);
  const writer = createWriter(buffers, count);
  const rand = mulberry32(4079);

  // 1. Mechanical Head & Visor Housing (y: 0.32..0.68, ~24%, techGroup 1 = Robotics & Sensors)
  pushBoxSurface(writer, floor(count * 0.14), 0, 0.50, 0, 0.34, 0.17, 0.24, 0.02, 0.2, 1, rand);
  pushBoxWireframe(writer, floor(count * 0.04), 0, 0.50, 0, 0.35, 0.18, 0.25, 0.96, 0.45, 1, rand, 0, 0);
  // Twin Illuminated Optical Sensor Eyes on front (+Z = 0.255)
  pushRing(writer, floor(count * 0.025), -0.135, 0.51, 0.252, 0.068, "z", 0.33, 0.98, 1, rand, 0.012);
  pushRing(writer, floor(count * 0.025),  0.135, 0.51, 0.252, 0.068, "z", 0.33, 0.98, 1, rand, 0.012);
  pushSphere(writer, floor(count * 0.015), -0.135, 0.51, 0.252, 0.032, 0.02, 0.98, 1, rand);
  pushSphere(writer, floor(count * 0.015),  0.135, 0.51, 0.252, 0.032, 0.02, 0.98, 1, rand);
  // Twin Top Sensor Antennae
  pushSegment(writer, floor(count * 0.012), [-0.14, 0.67, 0], [-0.19, 0.85, 0], 0.006, 0.96, 0.5, 1, rand);
  pushSegment(writer, floor(count * 0.012), [ 0.14, 0.67, 0], [ 0.19, 0.85, 0], 0.006, 0.96, 0.5, 1, rand);
  pushSphere(writer, floor(count * 0.012), -0.19, 0.86, 0, 0.034, 0.33, 0.96, 1, rand);
  pushSphere(writer, floor(count * 0.012),  0.19, 0.86, 0, 0.034, 0.33, 0.96, 1, rand);

  // 2. Neck Joint & Armored Chassis Torso (y: -0.26..0.28, ~24%)
  pushRing(writer, floor(count * 0.02), 0, 0.30, 0, 0.11, "y", 0.65, 0.45, 1, rand, 0.018);
  pushBoxSurface(writer, floor(count * 0.16), 0, 0.01, 0, 0.36, 0.26, 0.23, 0.02, 0.18, 1, rand);
  // Front Signal Orange Chest Core Window
  pushBoxWireframe(writer, floor(count * 0.03), 0, 0.04, 0.24, 0.17, 0.11, 0.02, 0.33, 0.92, 0, rand, 0, 0);
  pushRing(writer, floor(count * 0.03), 0, 0.04, 0.245, 0.065, "z", 0.33, 0.95, 0, rand, 0.01);

  // 3. Articulated Left & Right Mechanical Arms (~18%)
  for (const side of [-1, 1]) {
    // Shoulder socket sphere
    pushSphere(writer, floor(count * 0.02), side * 0.45, 0.16, 0, 0.072, 0.33, 0.72, 1, rand);
    // Upper arm
    pushBoxSurface(writer, floor(count * 0.03), side * 0.53, -0.02, 0.04, 0.065, 0.14, 0.065, 0.04, 0.25, 1, rand, side * 0.22);
    // Elbow joint
    pushSphere(writer, floor(count * 0.016), side * 0.59, -0.17, 0.09, 0.056, 0.96, 0.6, 1, rand);
    // Forearm angled forward
    pushBoxSurface(writer, floor(count * 0.024), side * 0.57, -0.30, 0.21, 0.055, 0.11, 0.055, 0.04, 0.3, 1, rand, -side * 0.2);
  }

  // 4. Wheeled Educational Rover Base Pedestal (echoes Batch 02 NA-02 rover, ~16%)
  pushBoxSurface(writer, floor(count * 0.05), 0, -0.36, 0, 0.42, 0.07, 0.26, 0.65, 0.35, 1, rand);
  for (const side of [-1, 1]) {
    for (const wz of [-0.14, 0.14]) {
      pushRing(writer, floor(count * 0.026), side * 0.43, -0.50, wz, 0.125, "x", 0.02, 0.4, 1, rand, 0.022);
      pushRing(writer, floor(count * 0.008), side * 0.43, -0.50, wz, 0.055, "x", 0.33, 0.75, 1, rand, 0.01);
    }
  }

  // 5. Three Orbiting Programming Command Blocks & Instruction Links (~18% remaining, techGroup 0/2/3/4)
  const blocks = [
    { pos: [-0.84, 0.44, 0.18], tech: 0 }, // Block Programming
    { pos: [ 0.86, 0.38, -0.14], tech: 2 }, // Git / Version flow
    { pos: [ 0.02, 0.96, 0.22], tech: 3 },  // Vitest / Postman
  ];
  const blockBudget = writer.remaining();
  const perBlock = floor(blockBudget / blocks.length);
  for (let b = 0; b < blocks.length; b += 1) {
    const { pos: [bx, by, bz], tech } = blocks[b];
    const targetPts = b === blocks.length - 1 ? writer.remaining() : perBlock;
    const wireN = floor(targetPts * 0.56);
    const coreN = floor(targetPts * 0.22);
    const linkN = Math.max(6, targetPts - wireN - coreN);
    pushBoxWireframe(writer, wireN, bx, by, bz, 0.13, 0.13, 0.13, 0.33, 0.88, tech, rand, 0.5 + b * 0.4, 0.35);
    pushBoxSurface(writer, coreN, bx, by, bz, 0.065, 0.065, 0.065, 0.02, 0.5, tech, rand);
    pushSegment(writer, linkN, [bx, by, bz], [0, 0.50, 0], 0.006, 0.96, 0.85, tech, rand, b * 0.33);
  }

  return buffers;
}

export function buildAllShapes(count) {
  const rand = mulberry32(9001);
  const seeds = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    // Deterministic per-particle swirl axis & morph delay variation
    const theta = rand() * TAU;
    const u = rand() * 2 - 1;
    const r = sqrt(Math.max(0, 1 - u * u));
    seeds[i * 3] = r * cos(theta);
    seeds[i * 3 + 1] = u;
    seeds[i * 3 + 2] = rand(); // Stagger offset [0..1]
  }

  return {
    count,
    seeds,
    shapes: [
      buildParametricKnot(count),
      buildDistributedNetwork(count),
      buildMicrocontroller(count),
      buildEducationalRobot(count),
    ],
  };
}
