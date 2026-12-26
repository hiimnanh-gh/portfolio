import { useEffect, useRef } from "react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { useTheme } from "@/shared/contexts/themeContext";

const { sin, cos, PI } = Math;
const TAU = 2 * PI;
const MORPH_MS = 620;
const FRAME_INTERVAL_MS = 28; // ~36 FPS smooth wireframe cadence, low laptop GPU draw

const PALETTES = {
  dark: {
    development: [[51, 243, 250], [64, 141, 250], [255, 51, 109]],
    robotics: [[255, 220, 119], [255, 121, 47], [255, 51, 88]],
    embedded: [[94, 255, 189], [11, 184, 158], [88, 223, 255]],
    teaching: [[170, 234, 255], [103, 141, 255], [202, 170, 255]],
    creative: [[255, 169, 120], [255, 48, 100], [255, 132, 237]],
  },
  light: {
    development: [[0, 121, 136], [55, 87, 193], [214, 24, 79]],
    robotics: [[166, 76, 0], [218, 84, 18], [168, 22, 54]],
    embedded: [[5, 112, 78], [0, 138, 132], [32, 62, 158]],
    teaching: [[17, 54, 142], [43, 112, 218], [122, 72, 222]],
    creative: [[202, 82, 28], [210, 10, 68], [148, 30, 154]],
  },
};

const WORLD_CAMERA = {
  development: { basePitch: 0.34, scale: 0.455, rollFactor: 0.0, embeddedNodes: 0, kinematic: 0, wave: 0 },
  robotics:    { basePitch: 0.38, scale: 0.45,  rollFactor: 0.46, embeddedNodes: 0, kinematic: 1, wave: 0 },
  embedded:    { basePitch: 0.88, scale: 0.375, rollFactor: 0.0, embeddedNodes: 1, kinematic: 0, wave: 0 },
  teaching:    { basePitch: 0.32, scale: 0.45,  rollFactor: 0.08, embeddedNodes: 0, kinematic: 0, wave: 0 },
  creative:    { basePitch: 0.36, scale: 0.465, rollFactor: 0.0, embeddedNodes: 0, kinematic: 0, wave: 1 },
};

// Shared strand-topology cache keyed by "world:compact" so all 5 worlds share
// identical vertex counts and morph cleanly with zero geometry recomputation.
const meshCache = new Map();

function sampleWorldPoint(key, t, s) {
  const u = s * 2 - 1;

  if (key === "robotics") {
    // Precision helical spur-gear & concentric bearing collar
    const z = 0.34 - 0.68 * Math.max(0, 2 * s - 1);
    const angle = t + 0.22 * z;
    const tooth = Math.max(-1, Math.min(1, 2.35 * cos(12 * t)));
    const radialRamp = Math.min(1, 2 * s);
    const collar = s < 0.22 ? 0.05 * cos(6 * t) : 0;
    const r = 0.29 + (0.52 + 0.082 * tooth) * radialRamp + collar;
    return [r * cos(angle), r * sin(angle), z];
  }

  if (key === "embedded") {
    // Layered chamfered IC die & perimeter PCB lead-frame traces
    const sq = (v) => Math.sign(v) * Math.abs(v) ** 0.26;
    const tier = Math.round(u * 2.5) * 0.05;
    const r = 0.60 + 0.19 * cos(6 * t + 1.8 * u);
    return [r * sq(cos(t)), r * sq(sin(t)), 0.54 * u + tier];
  }

  if (key === "teaching") {
    // Modular 4-fold algorithmic rosette lattice illustrating looping geometry
    const r = 0.61 + 0.26 * cos(4 * t + 1.15 * u);
    const z = 0.50 * sin(4 * t + 1.65 * u);
    return [r * cos(t), r * sin(t), z];
  }

  if (key === "creative") {
    // Flowing harmonic audio-waveform ribbon sculpture
    const harmonic = 0.21 * cos(5 * t + 2.0 * u) + 0.09 * sin(3 * t - u);
    const r = 0.65 + harmonic + 0.11 * u;
    return [r * cos(t), r * sin(t), 0.43 * sin(3 * t + 2.2 * u)];
  }

  // 01 Software Development — structured parametric torus-knot computational manifold
  const a = 3 * t + 1.02 * u;
  const radius = 0.62 + 0.34 * cos(a);
  return [radius * cos(2 * t), radius * sin(2 * t), 0.42 * sin(a) + 0.13 * u];
}

function getWorldMesh(key, compact) {
  const cacheKey = `${key}:${compact ? 1 : 0}`;
  const cached = meshCache.get(cacheKey);
  if (cached) return cached;

  const count = compact ? 50 : 74;
  const steps = compact ? 160 : 236;
  const stride = (steps + 1) * 3;
  const buffer = new Float32Array(count * stride);

  for (let i = 0; i < count; i++) {
    const s = i / (count - 1);
    const base = i * stride;
    for (let j = 0; j <= steps; j++) {
      const [x, y, z] = sampleWorldPoint(key, (TAU * j) / steps, s);
      const offset = base + j * 3;
      buffer[offset] = x;
      buffer[offset + 1] = y;
      buffer[offset + 2] = z;
    }
  }

  const mesh = { count, steps, stride, buffer };
  meshCache.set(cacheKey, mesh);
  return mesh;
}

function easeMorph(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clonePalette(palette) {
  return palette.map((rgb) => [rgb[0], rgb[1], rgb[2]]);
}

function blendPalette(from, to, t, out) {
  for (let i = 0; i < 3; i++) {
    out[i][0] = Math.round(lerp(from[i][0], to[i][0], t));
    out[i][1] = Math.round(lerp(from[i][1], to[i][1], t));
    out[i][2] = Math.round(lerp(from[i][2], to[i][2], t));
  }
  return out;
}

function rgbStr(rgb) {
  return `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
}

/**
 * Single-canvas continuous 3D generative wireframe sculpture representing
 * Nguyên Anh's Five Worlds.
 *
 * - Persistent single canvas (zero remounting or WebGL/2D context churn)
 * - Interruptible mid-flight vertex, color & camera morphing (~620ms)
 * - Offscreen, hidden-tab, reduced-motion and explicit-pause suspension
 * - Restrained fine-pointer depth response & mobile horizontal swipe
 */
export default function WorldArtwork({ world, paused, onStep }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const { isActive } = useAnimationVisibility(containerRef);
  const { reducedMotion: reduced, simplified } = useAdaptiveMotion();
  const { resolvedTheme } = useTheme();
  const onStepRef = useRef(onStep);
  useEffect(() => {
    onStepRef.current = onStep;
  }, [onStep]);

  const simRef = useRef({
    world,
    theme: resolvedTheme,
    paused,
    reduced,
    simplified,
    active: false,
    compact: false,
    size: 0,
    phase: 0,

    // Morph buffers (reused across transitions — zero per-frame allocations)
    fromMesh: null,
    toMesh: null,
    liveBuffer: null,
    morphProgress: 1,

    // Color & camera interpolation
    fromColors: clonePalette(PALETTES[resolvedTheme === "dark" ? "dark" : "light"][world]),
    toColors: clonePalette(PALETTES[resolvedTheme === "dark" ? "dark" : "light"][world]),
    liveColors: clonePalette(PALETTES[resolvedTheme === "dark" ? "dark" : "light"][world]),
    fromCam: { ...WORLD_CAMERA[world] },
    toCam: { ...WORLD_CAMERA[world] },
    liveCam: { ...WORLD_CAMERA[world] },

    // Pointer depth & mobile swipe tracking
    px: 0,
    py: 0,
    tx: 0,
    ty: 0,
    swipeStartX: 0,
    swipeStartY: 0,
    swipePointerId: null,

    // Loop scheduling
    rafId: 0,
    lastNow: 0,
    lastDrawNow: 0,
    dirty: true,
  });

  const scheduleRef = useRef(null);

  // Sync world selection into continuous interruptible morph
  useEffect(() => {
    const s = simRef.current;
    const dark = resolvedTheme === "dark";
    const targetPalette = PALETTES[dark ? "dark" : "light"][world] ?? PALETTES.dark.development;
    const targetCam = WORLD_CAMERA[world] ?? WORLD_CAMERA.development;

    const worldChanged = s.world !== world;
    const themeChanged = s.theme !== resolvedTheme;
    s.world = world;
    s.theme = resolvedTheme;

    if (!worldChanged && !themeChanged) return;

    const targetMesh = getWorldMesh(world, s.compact);

    if (s.reduced || !s.liveBuffer || s.liveBuffer.length !== targetMesh.buffer.length) {
      s.fromMesh = targetMesh.buffer.slice();
      s.toMesh = targetMesh.buffer;
      s.liveBuffer = targetMesh.buffer.slice();
      s.fromColors = clonePalette(targetPalette);
      s.toColors = clonePalette(targetPalette);
      s.liveColors = clonePalette(targetPalette);
      s.fromCam = { ...targetCam };
      s.toCam = { ...targetCam };
      s.liveCam = { ...targetCam };
      s.morphProgress = 1;
    } else {
      // Interruptible handoff: snapshot current live interpolated geometry & colors
      s.fromMesh.set(s.liveBuffer);
      s.toMesh = targetMesh.buffer;
      s.fromColors = clonePalette(s.liveColors);
      s.toColors = clonePalette(targetPalette);
      s.fromCam = { ...s.liveCam };
      s.toCam = { ...targetCam };
      s.morphProgress = worldChanged ? 0 : 0.45;
    }

    s.dirty = true;
    scheduleRef.current?.();
  }, [world, resolvedTheme]);

  // Sync paused / reduced / simplified / active states cleanly without resetting explicit pause
  useEffect(() => {
    const s = simRef.current;
    s.paused = paused;
    s.reduced = reduced;
    s.simplified = simplified;
    s.active = isActive;
    if (reduced && s.toMesh && s.liveBuffer) {
      s.liveBuffer.set(s.toMesh);
      s.liveColors = clonePalette(s.toColors);
      s.liveCam = { ...s.toCam };
      s.morphProgress = 1;
      s.px = 0;
      s.py = 0;
      s.tx = 0;
      s.ty = 0;
      s.dirty = true;
    }
    if (isActive) {
      s.lastNow = 0;
      s.dirty = true;
      scheduleRef.current?.();
    } else if (s.rafId) {
      cancelAnimationFrame(s.rafId);
      s.rafId = 0;
      s.lastNow = 0;
    }
  }, [paused, reduced, simplified, isActive]);

  // Main persistent canvas lifecycle
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const s = simRef.current;
    let disposed = false;

    function syncSize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const cssSide = Math.min(width, height);
      if (!cssSide) return;
      const dpr = Math.min(window.devicePixelRatio || 1, cssSide < 420 || s.simplified ? 1.5 : 2);
      const size = Math.min(1120, Math.max(120, Math.round(cssSide * dpr)));
      const nextCompact = cssSide < 420 || s.simplified;

      if (s.size === size && s.compact === nextCompact && s.liveBuffer) return;

      const topologyChanged = s.compact !== nextCompact || !s.liveBuffer;
      s.compact = nextCompact;
      s.size = size;
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }

      if (topologyChanged) {
        const mesh = getWorldMesh(s.world, nextCompact);
        s.fromMesh = mesh.buffer.slice();
        s.toMesh = mesh.buffer;
        s.liveBuffer = mesh.buffer.slice();
        s.morphProgress = 1;
      }

      s.dirty = true;
      schedule();
    }

    function draw() {
      const mesh = getWorldMesh(s.world, s.compact);
      if (!s.liveBuffer || !s.size) return;

      const size = s.size;
      const dark = s.theme === "dark";
      const time = s.reduced ? 0 : s.phase;
      const cam = s.liveCam;

      // Restrained world-flavored rotational motion + pointer tilt
      const kinematicSpin = cam.kinematic * 0.16 * sin(time * 2.1);
      const pitch = cam.basePitch + 0.19 * sin(time * 0.68) + s.py * 0.32;
      const yaw = 0.34 * cos(time * 0.76) + s.px * 0.40;
      const roll = cam.rollFactor * time + kinematicSpin - 0.31 + 0.16 * sin(time * 0.50);

      const cp = cos(pitch);
      const sp = sin(pitch);
      const cy = cos(yaw);
      const sy = sin(yaw);

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(size / 2, size / 2);
      const scale = size * cam.scale;
      ctx.scale(scale, scale);
      ctx.rotate(roll);

      const grad = ctx.createLinearGradient(-0.76, -0.58, 0.72, 0.52);
      grad.addColorStop(0, rgbStr(s.liveColors[0]));
      grad.addColorStop(0.48, rgbStr(s.liveColors[1]));
      grad.addColorStop(0.92, rgbStr(s.liveColors[2]));

      ctx.strokeStyle = grad;
      ctx.lineJoin = "round";
      ctx.globalCompositeOperation = dark ? "lighter" : "multiply";

      const { count, stride } = mesh;
      const buf = s.liveBuffer;
      const waveAmp = s.reduced ? 0 : cam.wave * 0.045;

      for (let i = 0; i < count; i++) {
        const base = i * stride;
        ctx.beginPath();
        for (let j = 0; j < stride; j += 3) {
          let vx = buf[base + j];
          let vy = buf[base + j + 1];
          let vz = buf[base + j + 2];

          if (waveAmp > 0.002) {
            const w = sin(j * 0.09 - time * 2.4 + i * 0.14) * waveAmp;
            vz += w;
          }

          const rx = cy * vx + sy * vz;
          const rz = cy * vz - sy * vx;
          const ry = cp * vy - sp * rz;
          const depth = 1 / (1 - 0.14 * (sp * vy + cp * rz));
          const px = rx * depth;
          const py = ry * depth;
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        const isEdge = i === 0 || i === count - 1;
        ctx.lineWidth = (isEdge ? 1.65 : 0.84) / (s.compact ? 150 : 250);
        ctx.globalAlpha = isEdge
          ? (dark ? 0.94 : 0.88)
          : (dark ? 0.46 : 0.40) + 0.17 * cos(i * 0.25 - time);
        ctx.stroke();
      }

      // Embedded & IoT world accent: travelling circuit signal pulse nodes in true 3D
      if (cam.embeddedNodes > 0.15) {
        const nodeAlpha = cam.embeddedNodes * (dark ? 0.92 : 0.84);
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = dark ? "#5effbd" : "#007a5c";
        const edgeTracks = [0, Math.floor(count * 0.35), Math.floor(count * 0.7), count - 1];
        for (let k = 0; k < edgeTracks.length; k++) {
          const track = edgeTracks[k];
          const progress = ((time * 0.28 + k * 0.26) % 1 + 1) % 1;
          const stepIdx = Math.floor(progress * mesh.steps) * 3;
          const base = track * stride + stepIdx;
          const vx = buf[base];
          const vy = buf[base + 1];
          const vz = buf[base + 2];
          const rx = cy * vx + sy * vz;
          const rz = cy * vz - sy * vx;
          const ry = cp * vy - sp * rz;
          const depth = 1 / (1 - 0.14 * (sp * vy + cp * rz));
          ctx.globalAlpha = nodeAlpha * 0.28;
          ctx.beginPath();
          ctx.arc(rx * depth, ry * depth, 0.042, 0, TAU);
          ctx.fill();
          ctx.globalAlpha = nodeAlpha;
          ctx.beginPath();
          ctx.arc(rx * depth, ry * depth, 0.017, 0, TAU);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    function tick(now) {
      s.rafId = 0;
      if (disposed || !s.active || document.hidden) {
        s.lastNow = 0;
        return;
      }

      const morphing = s.morphProgress < 1;
      const pointerMoving = Math.abs(s.tx - s.px) > 0.002 || Math.abs(s.ty - s.py) > 0.002;
      const continuous = !s.paused && !s.reduced;

      if (!continuous && !morphing && !pointerMoving && !s.dirty) {
        s.lastNow = 0;
        return;
      }

      const interval = morphing || pointerMoving ? 16 : FRAME_INTERVAL_MS;
      if (!s.dirty && s.lastDrawNow && now - s.lastDrawNow < interval) {
        s.rafId = requestAnimationFrame(tick);
        return;
      }

      const dtMs = s.lastNow ? Math.min(50, Math.max(4, now - s.lastNow)) : 16;
      s.lastNow = now;
      s.lastDrawNow = now;
      s.dirty = false;

      if (continuous) {
        s.phase += dtMs * 0.00068;
      }

      if (morphing && s.fromMesh && s.toMesh && s.liveBuffer) {
        s.morphProgress = Math.min(1, s.morphProgress + dtMs / MORPH_MS);
        const e = easeMorph(s.morphProgress);
        const from = s.fromMesh;
        const to = s.toMesh;
        const live = s.liveBuffer;
        for (let i = 0; i < live.length; i++) {
          live[i] = from[i] + (to[i] - from[i]) * e;
        }
        blendPalette(s.fromColors, s.toColors, e, s.liveColors);
        s.liveCam.basePitch = lerp(s.fromCam.basePitch, s.toCam.basePitch, e);
        s.liveCam.scale = lerp(s.fromCam.scale, s.toCam.scale, e);
        s.liveCam.rollFactor = lerp(s.fromCam.rollFactor, s.toCam.rollFactor, e);
        s.liveCam.embeddedNodes = lerp(s.fromCam.embeddedNodes, s.toCam.embeddedNodes, e);
        s.liveCam.kinematic = lerp(s.fromCam.kinematic, s.toCam.kinematic, e);
        s.liveCam.wave = lerp(s.fromCam.wave, s.toCam.wave, e);
      }

      const pAlpha = 1 - Math.exp(-dtMs * 0.009);
      s.px += (s.tx - s.px) * pAlpha;
      s.py += (s.ty - s.py) * pAlpha;
      if (Math.abs(s.tx - s.px) <= 0.001) s.px = s.tx;
      if (Math.abs(s.ty - s.py) <= 0.001) s.py = s.ty;

      draw();

      if (continuous || s.morphProgress < 1 || Math.abs(s.tx - s.px) > 0.002 || Math.abs(s.ty - s.py) > 0.002) {
        s.rafId = requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (disposed || !s.active || document.hidden) return;
      if (!s.rafId) {
        s.rafId = requestAnimationFrame(tick);
      }
    }
    scheduleRef.current = schedule;

    function onPointerMove(event) {
      if (event.pointerType === "touch" || s.reduced) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      s.tx = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
      s.ty = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
      schedule();
    }

    function onPointerLeave() {
      s.tx = 0;
      s.ty = 0;
      schedule();
    }

    function onPointerDown(event) {
      if (event.pointerType !== "touch" || !event.isPrimary) return;
      s.swipePointerId = event.pointerId;
      s.swipeStartX = event.clientX;
      s.swipeStartY = event.clientY;
    }

    function onPointerUp(event) {
      if (s.swipePointerId !== event.pointerId) return;
      s.swipePointerId = null;
      const dx = event.clientX - s.swipeStartX;
      const dy = event.clientY - s.swipeStartY;
      // Only trigger world cycle on intentional horizontal swipe (preserves native vertical scroll)
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        onStepRef.current?.(dx < 0 ? 1 : -1);
      }
    }

    function onPointerCancel(event) {
      if (s.swipePointerId === event.pointerId) {
        s.swipePointerId = null;
      }
    }

    syncSize();
    const observer = new ResizeObserver(syncSize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
    canvas.addEventListener("pointerup", onPointerUp, { passive: true });
    canvas.addEventListener("pointercancel", onPointerCancel, { passive: true });

    return () => {
      disposed = true;
      scheduleRef.current = null;
      observer.disconnect();
      if (s.rafId) {
        cancelAnimationFrame(s.rafId);
        s.rafId = 0;
      }
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerCancel);
    };
  }, []);

  return (
    <div className="world-art" ref={containerRef} aria-hidden="true">
      <div className="world-reveal">
        <canvas ref={canvasRef} className="world-canvas" />
      </div>
    </div>
  );
}
