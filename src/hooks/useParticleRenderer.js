import { useCallback, useEffect, useRef, useState } from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

// Default resting viewing pose per sculpture so each silhouette opens at its best angle
const SHAPE_REST_POSES = [
  { yaw: 0.42, pitch: -0.34 }, // 01 Parametric Knot
  { yaw: 0.55, pitch: -0.26 }, // 02 Distributed Network
  { yaw: 0.62, pitch: -0.56 }, // 03 Microcontroller (dramatic isometric PCB tilt)
  { yaw: 0.14, pitch: -0.10 }, // 04 Educational Robot (front-facing optical visor)
];

const MORPH_DURATION_S = 1.08;
const ASSEMBLE_DURATION_S = 1.15;
const IDLE_FRAME_MS = 33; // ~30 FPS idle auto-rotation budget
const ACTIVE_FRAME_MS = 16; // Cap active rendering near 60 FPS (avoids 120Hz GPU waste)

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function wrapDeg(rad) {
  let deg = Math.round(((rad * 180) / Math.PI) % 360);
  if (deg > 180) deg -= 360;
  if (deg <= -180) deg += 360;
  return deg;
}

/**
 * Manages the native WebGL2 particle sculpture lifecycle:
 * - Dynamic import of particleEngine only when #capabilities approaches viewport
 * - Zero draw calls offscreen, when tab is hidden, when paused+settled, or in reduced-motion idle
 * - Adaptive 30 FPS idle / 60 FPS active drag & morph frame pacing
 * - Drag inertia, pointer parallax, GPU repulsion, click ripple, and live XYZ triad sync
 */
export function useParticleRenderer({
  canvasRef,
  containerRef,
  mode,
  highlightTech,
  onPoseDomUpdate,
}) {
  const [paused, setPaused] = useState(false);
  const [particleCount, setParticleCount] = useState(0);
  const [rendererType, setRendererType] = useState("pending");
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const onPoseRef = useRef(onPoseDomUpdate);
  useEffect(() => {
    onPoseRef.current = onPoseDomUpdate;
  }, [onPoseDomUpdate]);

  const stateRef = useRef({
    engine: null,
    mode,
    highlightTech: -1,
    paused: false,
    reduced: false,
    inViewport: false,
    docHidden: typeof document !== "undefined" ? document.hidden : false,
    initialized: false,
    assembledOnce: false,

    // Orientation & inertia
    baseYaw: SHAPE_REST_POSES[mode]?.yaw ?? 0.42,
    basePitch: SHAPE_REST_POSES[mode]?.pitch ?? -0.34,
    targetYaw: SHAPE_REST_POSES[mode]?.yaw ?? 0.42,
    targetPitch: SHAPE_REST_POSES[mode]?.pitch ?? -0.34,
    userYawOffset: 0,
    userPitchOffset: 0,
    velYaw: 0,
    velPitch: 0,
    idleOrbitTime: 0,

    // Morph & assembly timers
    morph: 1,
    assemble: 0,
    time: 0,

    // Pointer interaction
    pointerTargetX: 0,
    pointerTargetY: 0,
    pointerX: 0,
    pointerY: 0,
    pointerTargetStrength: 0,
    pointerStrength: 0,
    parallaxX: 0,
    parallaxY: 0,

    // Click ripple
    rippleX: 0,
    rippleY: 0,
    rippleAge: 9.0,

    // Drag gesture state
    dragging: false,
    dragPointerId: null,
    dragIsTouch: false,
    dragTouchAxis: null,
    dragStartX: 0,
    dragStartY: 0,
    dragLastX: 0,
    dragLastY: 0,
    dragMoved: 0,

    // Timing & size
    rafId: 0,
    lastNow: 0,
    lastDrawNow: 0,
    width: 0,
    height: 0,
    dpr: 1,
    needsSingleDraw: true,
    drawCount: 0,
  });

  const scheduleRef = useRef(null);

  const syncDomReadout = useCallback((yaw, pitch) => {
    onPoseRef.current?.({
      yaw,
      pitch,
      yawDeg: wrapDeg(yaw),
      pitchDeg: wrapDeg(pitch),
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    let cancelled = false;
    const media = window.matchMedia(REDUCED_QUERY);
    const s = stateRef.current;
    s.reduced = media.matches;
    if (s.reduced) s.assemble = 1;

    function cancelLoop() {
      if (s.rafId) {
        cancelAnimationFrame(s.rafId);
        s.rafId = 0;
      }
      s.lastNow = 0;
    }

    function computeEffectivePose() {
      let autoYaw = 0;
      if (!s.reduced) {
        if (s.mode === 3) {
          // Educational Robot: gentle front-facing oscillation keeps optical visor readable
          autoYaw = Math.sin(s.idleOrbitTime * 0.42) * 0.46;
        } else if (s.mode === 2) {
          // Microcontroller: restrained isometric turntable
          autoYaw = s.idleOrbitTime * 0.20;
        } else if (s.mode === 1) {
          // Distributed Network: gradual orbital survey
          autoYaw = s.idleOrbitTime * 0.21;
        } else {
          // Parametric Knot: continuous smooth 3D sculpture rotation (~26s / rev)
          autoYaw = s.idleOrbitTime * 0.24;
        }
      }
      const yaw = s.baseYaw + s.userYawOffset + autoYaw + s.parallaxX;
      const pitch = clamp(s.basePitch + s.userPitchOffset + s.parallaxY, -1.12, 1.02);
      return { yaw, pitch };
    }

    function drawSingleFrame() {
      if (!s.engine || s.width <= 0 || s.height <= 0) return;
      const { yaw, pitch } = computeEffectivePose();
      s.engine.render({
        morph: s.reduced ? 1 : s.morph,
        assemble: s.reduced ? 1 : s.assemble,
        time: s.reduced ? 0 : s.time,
        yaw,
        pitch,
        dpr: s.dpr,
        pointerX: s.pointerX,
        pointerY: s.pointerY,
        pointerStrength: s.reduced ? 0 : s.pointerStrength,
        rippleX: s.rippleX,
        rippleY: s.rippleY,
        rippleAge: s.reduced ? 9.0 : s.rippleAge,
        highlightTech: s.highlightTech,
      });
      s.drawCount += 1;
      syncDomReadout(yaw, pitch);
    }

    function tick(now) {
      s.rafId = 0;
      if (cancelled || !s.engine || !s.inViewport || s.docHidden) {
        s.lastNow = 0;
        return;
      }

      if (s.reduced) {
        if (s.needsSingleDraw) {
          s.needsSingleDraw = false;
          drawSingleFrame();
        }
        return;
      }

      const isActiveMotion =
        s.dragging ||
        s.morph < 1 ||
        s.assemble < 1 ||
        s.rippleAge < 1.35 ||
        s.pointerStrength > 0.01 ||
        s.pointerTargetStrength > 0.01 ||
        Math.abs(s.velYaw) > 0.0005 ||
        Math.abs(s.velPitch) > 0.0005 ||
        Math.abs(s.targetYaw - s.baseYaw) > 0.002 ||
        Math.abs(s.targetPitch - s.basePitch) > 0.002 ||
        Math.abs(s.parallaxX) > 0.001 ||
        Math.abs(s.parallaxY) > 0.001;

      const shouldIdleLoop = !s.paused;

      if (!isActiveMotion && !shouldIdleLoop && !s.needsSingleDraw) {
        // Paused and settled -> 0 draw calls until next interaction!
        s.lastNow = 0;
        return;
      }

      const minInterval = isActiveMotion || s.needsSingleDraw ? ACTIVE_FRAME_MS : IDLE_FRAME_MS;
      if (!s.needsSingleDraw && s.lastDrawNow && now - s.lastDrawNow < minInterval) {
        s.rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = s.lastNow ? clamp((now - s.lastNow) / 1000, 0.004, 0.05) : 1 / 60;
      s.lastNow = now;
      s.lastDrawNow = now;
      s.needsSingleDraw = false;

      if (!s.paused) {
        s.time += dt;
        if (!s.dragging) {
          s.idleOrbitTime += dt;
        }
      }

      // Initial entrance assembly (only runs once on first visit)
      if (s.assemble < 1) {
        s.assemble = Math.min(1, s.assemble + dt / ASSEMBLE_DURATION_S);
        if (s.assemble >= 1) s.assembledOnce = true;
      }

      // Smooth morph timer
      if (s.morph < 1) {
        s.morph = Math.min(1, s.morph + dt / MORPH_DURATION_S);
      }

      // Smooth base pose transition between sculptures
      const poseAlpha = 1 - Math.exp(-dt * 6.5);
      s.baseYaw += (s.targetYaw - s.baseYaw) * poseAlpha;
      s.basePitch += (s.targetPitch - s.basePitch) * poseAlpha;

      // Drag inertia coasting
      if (!s.dragging) {
        if (Math.abs(s.velYaw) > 0.0004 || Math.abs(s.velPitch) > 0.0004) {
          const decay = Math.pow(0.91, dt * 60);
          s.userYawOffset += s.velYaw * (dt * 60);
          s.userPitchOffset = clamp(s.userPitchOffset + s.velPitch * (dt * 60), -0.95, 0.95);
          s.velYaw *= decay;
          s.velPitch *= decay;
          if (Math.abs(s.velYaw) <= 0.0004) s.velYaw = 0;
          if (Math.abs(s.velPitch) <= 0.0004) s.velPitch = 0;
        }
      }

      // Smooth pointer repulsion & subtle camera parallax damping
      const ptrAlpha = 1 - Math.exp(-dt * 9.5);
      s.pointerX += (s.pointerTargetX - s.pointerX) * ptrAlpha;
      s.pointerY += (s.pointerTargetY - s.pointerY) * ptrAlpha;
      s.pointerStrength += (s.pointerTargetStrength - s.pointerStrength) * ptrAlpha;
      if (s.pointerStrength < 0.002 && s.pointerTargetStrength === 0) s.pointerStrength = 0;

      const targetParX = s.pointerTargetStrength > 0 ? s.pointerTargetX * 0.2 : 0;
      const targetParY = s.pointerTargetStrength > 0 ? -s.pointerTargetY * 0.14 : 0;
      s.parallaxX += (targetParX - s.parallaxX) * (1 - Math.exp(-dt * 5.5));
      s.parallaxY += (targetParY - s.parallaxY) * (1 - Math.exp(-dt * 5.5));
      if (Math.abs(s.parallaxX) < 0.0008 && targetParX === 0) s.parallaxX = 0;
      if (Math.abs(s.parallaxY) < 0.0008 && targetParY === 0) s.parallaxY = 0;

      // Click ripple progression
      if (s.rippleAge < 1.35) {
        s.rippleAge += dt;
      }

      drawSingleFrame();

      if (shouldIdleLoop || isActiveMotion) {
        s.rafId = requestAnimationFrame(tick);
      }
    }

    function schedule(forceDraw = false) {
      if (forceDraw) s.needsSingleDraw = true;
      if (cancelled || !s.engine || !s.inViewport || s.docHidden) return;
      if (!s.rafId) {
        s.rafId = requestAnimationFrame(tick);
      }
    }
    scheduleRef.current = schedule;

    function syncSize() {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const maxDpr = window.innerWidth < 640 ? 1.5 : 1.75;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      s.width = width;
      s.height = height;
      s.dpr = dpr;
      if (s.engine) {
        s.engine.resize(width, height, dpr);
        schedule(true);
      }
    }

    function initEngine() {
      if (s.initialized || cancelled) return;
      s.initialized = true;
      import("../graphics/particleEngine")
        .then(({ createParticleEngine }) => {
          if (cancelled) return;
          const engine = createParticleEngine(canvas, { initialShape: s.mode });
          if (!engine) {
            setRendererType("unavailable");
            return;
          }
          s.engine = engine;
          setParticleCount(engine.getParticleCount());
          setRendererType(engine.getRendererType());
          syncSize();
          if (s.reduced) {
            s.assemble = 1;
            s.assembledOnce = true;
          } else if (!s.assembledOnce) {
            s.assemble = 0;
          }
          schedule(true);
        })
        .catch(() => {
          if (!cancelled) setRendererType("unavailable");
        });
    }

    function syncPlayback() {
      s.docHidden = document.hidden;
      const active = s.inViewport && !s.docHidden;
      setIsVisible(active);
      if (active) {
        s.lastNow = 0;
        schedule(true);
      } else {
        cancelLoop();
      }
    }

    // Separate preload observer (240px margin) for smooth lazy initialization,
    // and strict viewport observer (0px) so rendering stops immediately offscreen!
    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          initEngine();
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "240px 0px 240px 0px" }
    );
    preloadObserver.observe(container);

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        s.inViewport = entry.isIntersecting;
        if (entry.isIntersecting) initEngine();
        syncPlayback();
      },
      { threshold: 0 }
    );
    viewObserver.observe(container);

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(container);

    function onReducedChange() {
      s.reduced = media.matches;
      if (s.reduced) {
        cancelLoop();
        s.assemble = 1;
        s.morph = 1;
        s.pointerStrength = 0;
        s.pointerTargetStrength = 0;
        s.parallaxX = 0;
        s.parallaxY = 0;
        s.velYaw = 0;
        s.velPitch = 0;
        if (s.engine) s.engine.setTargetShape(s.mode, true, 1);
        schedule(true);
      } else {
        schedule(true);
      }
    }

    function onContextLost(event) {
      event.preventDefault();
      cancelLoop();
      setRendererType("context-lost");
    }

    function onContextRestored() {
      if (s.engine) {
        s.engine.dispose();
        s.engine = null;
      }
      s.initialized = false;
      initEngine();
    }

    document.addEventListener("visibilitychange", syncPlayback);
    media.addEventListener("change", onReducedChange);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    // Sync initial visibility if already near/in viewport
    const rect = container.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 240 && rect.bottom >= -240) {
      initEngine();
    }
    if (rect.top <= window.innerHeight && rect.bottom >= 0) {
      s.inViewport = true;
      syncPlayback();
    }

    return () => {
      cancelled = true;
      scheduleRef.current = null;
      cancelLoop();
      preloadObserver.disconnect();
      viewObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      media.removeEventListener("change", onReducedChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (s.engine) {
        s.engine.dispose();
        s.engine = null;
      }
      s.initialized = false;
    };
  }, [canvasRef, containerRef, syncDomReadout]);

  // Respond to capability group changes with continuous curved GPU morph
  useEffect(() => {
    const s = stateRef.current;
    if (s.mode === mode) return;
    const prevMorph = s.morph;
    s.mode = mode;
    const nextPose = SHAPE_REST_POSES[mode] ?? SHAPE_REST_POSES[0];
    s.targetYaw = nextPose.yaw;
    s.targetPitch = nextPose.pitch;
    // Reset manual drag offset gently when switching to a new sculpture so silhouette frames cleanly
    s.userYawOffset = 0;
    s.userPitchOffset = 0;
    s.velYaw = 0;
    s.velPitch = 0;

    if (s.engine) {
      if (s.reduced) {
        s.morph = 1;
        s.baseYaw = nextPose.yaw;
        s.basePitch = nextPose.pitch;
        s.engine.setTargetShape(mode, true, 1);
      } else {
        s.engine.setTargetShape(mode, false, prevMorph);
        s.morph = 0;
      }
      scheduleRef.current?.(true);
    }
  }, [mode]);

  // Respond to individual technology hover highlights
  useEffect(() => {
    const s = stateRef.current;
    if (s.highlightTech === highlightTech) return;
    s.highlightTech = highlightTech;
    scheduleRef.current?.(true);
  }, [highlightTech]);

  const togglePause = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      stateRef.current.paused = next;
      if (!next) {
        scheduleRef.current?.(true);
      }
      return next;
    });
  }, []);

  const resetOrientation = useCallback(() => {
    const s = stateRef.current;
    const rest = SHAPE_REST_POSES[s.mode] ?? SHAPE_REST_POSES[0];
    s.targetYaw = rest.yaw;
    s.targetPitch = rest.pitch;
    s.userYawOffset = 0;
    s.userPitchOffset = 0;
    s.velYaw = 0;
    s.velPitch = 0;
    s.idleOrbitTime = 0;
    s.parallaxX = 0;
    s.parallaxY = 0;
    if (s.reduced) {
      s.baseYaw = rest.yaw;
      s.basePitch = rest.pitch;
    }
    scheduleRef.current?.(true);
  }, []);

  const pointerHandlers = {
    onPointerDown(event) {
      if (!event.isPrimary) return;
      const s = stateRef.current;
      const isTouch = event.pointerType === "touch";
      s.dragging = true;
      s.dragPointerId = event.pointerId;
      s.dragIsTouch = isTouch;
      s.dragTouchAxis = null;
      s.dragStartX = event.clientX;
      s.dragStartY = event.clientY;
      s.dragLastX = event.clientX;
      s.dragLastY = event.clientY;
      s.dragMoved = 0;
      s.velYaw = 0;
      s.velPitch = 0;

      if (!isTouch) {
        event.currentTarget.setPointerCapture(event.pointerId);
        setIsDragging(true);
      }
      scheduleRef.current?.(false);
    },

    onPointerMove(event) {
      const s = stateRef.current;
      const rect = event.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

      if (!s.dragging) {
        if (event.pointerType === "touch" || s.reduced) return;
        s.pointerTargetX = clamp(nx, -1, 1);
        s.pointerTargetY = clamp(ny, -1, 1);
        s.pointerTargetStrength = 1;
        scheduleRef.current?.(false);
        return;
      }

      if (s.dragPointerId !== event.pointerId) return;

      const dx = event.clientX - s.dragLastX;
      const dy = event.clientY - s.dragLastY;
      const totalX = Math.abs(event.clientX - s.dragStartX);
      const totalY = Math.abs(event.clientY - s.dragStartY);
      s.dragMoved = Math.max(s.dragMoved, Math.hypot(totalX, totalY));

      // Preserve vertical page scrolling on touch devices
      if (s.dragIsTouch) {
        if (!s.dragTouchAxis) {
          if (totalX < 6 && totalY < 6) return;
          s.dragTouchAxis = totalX > totalY * 1.25 ? "x" : "y";
          if (s.dragTouchAxis === "x") {
            event.currentTarget.setPointerCapture(event.pointerId);
            setIsDragging(true);
          }
        }
        if (s.dragTouchAxis !== "x") return;
      }

      s.dragLastX = event.clientX;
      s.dragLastY = event.clientY;

      const dYaw = dx * 0.0085;
      const dPitch = s.dragIsTouch ? 0 : dy * 0.0068;
      s.userYawOffset += dYaw;
      s.userPitchOffset = clamp(s.userPitchOffset + dPitch, -0.95, 0.95);
      s.velYaw = clamp(dYaw, -0.09, 0.09);
      s.velPitch = clamp(dPitch, -0.06, 0.06);
      s.pointerTargetX = clamp(nx, -1, 1);
      s.pointerTargetY = clamp(ny, -1, 1);
      s.pointerTargetStrength = 0.45;
      scheduleRef.current?.(true);
    },

    onPointerUp(event) {
      const s = stateRef.current;
      if (!s.dragging || s.dragPointerId !== event.pointerId) return;

      const wasClick = s.dragMoved < 6;
      s.dragging = false;
      s.dragPointerId = null;
      s.dragTouchAxis = null;
      setIsDragging(false);

      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      // Brief radial copper energy ripple on intentional click/tap (never after drag)
      if (wasClick && !s.reduced) {
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width && rect.height) {
          s.rippleX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
          s.rippleY = clamp(-(((event.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
          s.rippleAge = 0;
          scheduleRef.current?.(true);
        }
      }
    },

    onPointerCancel(event) {
      const s = stateRef.current;
      if (s.dragPointerId === event.pointerId) {
        s.dragging = false;
        s.dragPointerId = null;
        s.dragTouchAxis = null;
        setIsDragging(false);
      }
      s.pointerTargetStrength = 0;
    },

    onPointerLeave() {
      const s = stateRef.current;
      s.pointerTargetStrength = 0;
      if (!s.dragging) scheduleRef.current?.(false);
    },
  };

  return {
    paused,
    particleCount,
    rendererType,
    isVisible,
    isDragging,
    togglePause,
    resetOrientation,
    pointerHandlers,
  };
}
