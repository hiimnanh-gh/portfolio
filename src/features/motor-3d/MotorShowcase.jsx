import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Layers, Pause, Play, Undo2 } from "lucide-react";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import "./motor-inspector.css";

const parts = ["rear", "stator", "shell", "rotor", "bearing", "hub"];

/**
 * Minimal standalone scene wrapper that reuses the exact WebGL2 motor engine
 * (`./drive.js`) on the Robotics route without duplicating geometry, shaders,
 * or Hero scroll coupling. Enforces full IntersectionObserver, visibilitychange,
 * reduced-motion and WebGL dispose cleanup.
 */
export default function MotorShowcase({ copy, kicker, heading, lead }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const sliderId = useId();
  const reduced = useMotionPreference();
  const [selection, setSelection] = useState(null);
  const rotates = !selection || selection === "rotor" || selection === "hub";
  const selected = selection ? copy.parts[selection] : null;

  const [explodePct, setExplodePct] = useState(55);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [motorRunning, setMotorRunning] = useState(false);
  const [status, setStatus] = useState("loading"); // loading | ready | fallback

  const controlsRef = useRef({
    selection: null,
    explode: 0.55,
    orbitPaused: false,
    motorRunning: false,
    resetRequested: false,
    schedule: null,
  });

  useLayoutEffect(() => {
    if (controlsRef.current.selection !== selection) {
      controlsRef.current.resetRequested = true;
    }
    controlsRef.current.explode = explodePct / 100;
    controlsRef.current.orbitPaused = orbitPaused;
    controlsRef.current.selection = selection;
    controlsRef.current.motorRunning = motorRunning && rotates;
    controlsRef.current.schedule?.();
  }, [explodePct, orbitPaused, motorRunning, selection, rotates]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const controls = controlsRef.current;
    if (!container || !canvas) return undefined;

    const abort = new AbortController();
    const { signal } = abort;
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let renderer = null;
    let rafId = 0;
    let inViewport = false;
    let lastTime = 0;
    let yaw = 0.85;
    let pitch = 0.45;
    let orbit = 0;
    let spin = 0;
    let drag = null;
    let initialized = false;

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
    }

    function syncResolution() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 1.75);
      const size = Math.min(960, Math.max(256, Math.round(Math.min(rect.width, rect.height) * dpr)));
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }
    }

    function drawFrame(now) {
      rafId = 0;
      if (!renderer || !inViewport || document.hidden || signal.aborted) {
        lastTime = 0;
        return;
      }

      const state = controlsRef.current;
      if (state.resetRequested) {
        yaw = 0.85;
        pitch = 0.45;
        orbit = 0;
        spin = 0;
        state.resetRequested = false;
      }

      const reduced = reducedMq.matches;
      const dt = lastTime ? Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000)) : 0;
      lastTime = now;

      const shouldOrbit = !reduced && !state.orbitPaused && !drag;
      if (shouldOrbit) {
        orbit = (orbit + dt * 0.34) % (Math.PI * 2);
      }
      if (!reduced && state.motorRunning) {
        spin = (spin + dt * Math.PI * 1.4) % (Math.PI * 2);
      }

      syncResolution();
      renderer.draw(
        yaw + orbit,
        pitch,
        spin,
        state.explode,
        state.selection
      );

      const rendered = state.selection ?? "assembly";
      if (canvas.dataset.part !== rendered) canvas.dataset.part = rendered;

      if (shouldOrbit || (!reduced && state.motorRunning)) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        lastTime = 0;
      }
    }

    function schedule() {
      if (signal.aborted || !renderer || !inViewport || document.hidden) return;
      if (!rafId) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    // Commit a newly selected part synchronously with the label, even when
    // the animation loop is paused. Never run two frame loops at once.
    controls.schedule = () => {
      if (controls.resetRequested && renderer && !document.hidden) {
        const rect = canvas.getBoundingClientRect();
        inViewport = rect.bottom > 0 && rect.top < window.innerHeight;
        stopLoop();
        drawFrame(performance.now());
      } else {
        schedule();
      }
    };

    function initRenderer() {
      if (initialized || signal.aborted) return;
      initialized = true;
      import("./drive")
        .then(({ createDrive }) => {
          if (signal.aborted) return;
          renderer = createDrive(canvas);
          if (!renderer) {
            setStatus("fallback");
            return;
          }
          setStatus("ready");
          schedule();
        })
        .catch(() => {
          if (!signal.aborted) setStatus("fallback");
        });
    }

    function syncVisibility() {
      if (!inViewport || document.hidden) {
        stopLoop();
        return;
      }
      initRenderer();
      schedule();
    }

    const io = new IntersectionObserver(
      (entries) => {
        // Rapid scrolling can deliver exit and re-entry in the same batch.
        inViewport = entries.at(-1).isIntersecting;
        syncVisibility();
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const ro =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(schedule)
        : null;
    ro?.observe(canvas);

    canvas.addEventListener("keydown", event => {
      const step = Math.PI / 18;
      if (event.key === "ArrowLeft") yaw += step;
      else if (event.key === "ArrowRight") yaw -= step;
      else if (event.key === "ArrowUp") pitch = Math.max(-1.15, pitch - step);
      else if (event.key === "ArrowDown") pitch = Math.min(.85, pitch + step);
      else return;
      event.preventDefault();
      setOrbitPaused(true);
      schedule();
    }, { signal });

    canvas.addEventListener(
      "pointerdown",
      (event) => {
        if (!event.isPrimary) return;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw, pitch };
        canvas.setPointerCapture(event.pointerId);
      },
      { signal }
    );
    canvas.addEventListener(
      "pointermove",
      (event) => {
        if (drag?.id !== event.pointerId) return;
        yaw = drag.yaw - (event.clientX - drag.x) * 0.012;
        pitch = Math.max(-1.15, Math.min(0.85, drag.pitch + (event.clientY - drag.y) * 0.009));
        schedule();
      },
      { signal }
    );
    canvas.addEventListener(
      "lostpointercapture",
      () => {
        drag = null;
        schedule();
      },
      { signal }
    );
    canvas.addEventListener(
      "webglcontextlost",
      (event) => {
        event.preventDefault();
        stopLoop();
        setStatus("fallback");
      },
      { signal }
    );

    document.addEventListener("visibilitychange", syncVisibility, { signal });
    reducedMq.addEventListener("change", schedule, { signal });

    return () => {
      controls.schedule = null;
      abort.abort();
      stopLoop();
      io.disconnect();
      ro?.disconnect();
      renderer?.dispose();
    };
  }, []);

  function handleReset() {
    controlsRef.current.resetRequested = true;
    setSelection(null);
    setExplodePct(0);
    setMotorRunning(false);
    setOrbitPaused(false);
    controlsRef.current.schedule?.();
  }

  return (
    <section ref={containerRef} className="motor-showcase" aria-labelledby="robotics-motor-heading">
      <div>
        <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#ffb085]">
          {kicker}
        </p>
        <h2
          id="robotics-motor-heading"
          className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#fff4db] sm:text-4xl"
        >
          {heading}
        </h2>
        <div className="motor-inspector" role="group" aria-label={copy.inspectParts}>
          <button type="button" aria-label={copy.overview} title={copy.overview}
            aria-pressed={!selection} onClick={() => setSelection(null)}>
            <Layers size={19} aria-hidden="true" />
          </button>
          {parts.map((key, i) => (
            <button type="button" key={key} aria-pressed={selection === key}
              title={copy.parts[key].name} aria-label={copy.parts[key].name}
              onClick={() => {
                setSelection(key);
                setMotorRunning(false);
              }}>
              0{i + 1}
            </button>
          ))}
        </div>
        <div className="motor-caption" aria-live="polite" aria-atomic="true">
          <strong>{selected?.name ?? copy.overview}</strong>
          <p>{selected?.description ?? lead}</p>
        </div>

        <div className="motor-controls space-y-4">
          <div hidden={Boolean(selection)}>
            <div className="tabular-nums-mono flex items-center justify-between text-xs uppercase tracking-[0.06em] text-[#c5d4da]">
              <label htmlFor={sliderId}>{copy.explodeLabel}</label>
              <output htmlFor={sliderId} className="font-semibold text-[#ff8b4f]">
                {explodePct}%
              </output>
            </div>
            <input
              id={sliderId}
              type="range"
              min="0"
              max="100"
              value={explodePct}
              aria-label={copy.separationAria}
              onChange={(event) => setExplodePct(Number(event.target.value))}
              className="mt-2 block h-9 w-full cursor-ew-resize accent-[var(--orange)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              hidden={!rotates}
              disabled={!rotates || reduced || status !== "ready"}
              aria-pressed={motorRunning}
              onClick={() => setMotorRunning((prev) => !prev)}
              className="motor-spin inline-flex min-h-[44px] items-center gap-2 rounded-studio-sm bg-[var(--orange)] px-4 text-xs font-semibold uppercase tracking-[0.05em] text-[#111] transition-colors hover:bg-[#fff4db]"
            >
              {motorRunning ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              <span>{motorRunning ? copy.stopMotor : copy.runMotor}</span>
            </button>

            <button
              type="button"
              disabled={reduced || status !== "ready"}
              aria-pressed={orbitPaused}
              onClick={() => setOrbitPaused((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-studio-sm border border-white/25 px-3.5 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[var(--orange)] hover:text-[var(--orange)]"
            >
              {orbitPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              <span>{orbitPaused ? copy.resumeOrbit : copy.pauseOrbit}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label={copy.assembleLabel}
              title={copy.assembleLabel}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-studio-sm border border-white/25 px-3.5 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[var(--orange)] hover:text-[var(--orange)]"
            >
              <Undo2 size={15} aria-hidden="true" />
              <span>{copy.assembleLabel}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="motor-showcase-stage">
        <canvas
          ref={canvasRef}
          role="img"
          tabIndex={status === "ready" ? 0 : -1}
          aria-label={(selected?.name ?? copy.canvasAria) + ". " + copy.keys}
          className="motor-showcase-canvas"
        />
        <span className="motor-plate" aria-hidden="true">
          {selection ? "0" + (parts.indexOf(selection) + 1) + " / 06" : explodePct + "%"}
        </span>
        {status === "fallback" && (
          <p className="tabular-nums-mono absolute inset-0 grid place-items-center p-6 text-center text-xs text-[#c5d4da]">
            {copy.noWebGL}
          </p>
        )}
      </div>
    </section>
  );
}
