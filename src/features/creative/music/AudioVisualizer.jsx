import { useEffect, useRef, useState } from "react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { useTheme } from "@/shared/contexts/themeContext";

const MODES = ["waveform", "spectrum", "ribbon"];

/**
 * Audio-reactive Canvas visualizer driven by real Web Audio AnalyserNode samples
 * when audio is active, or an explicitly labeled input-reactive decay curve when muted.
 * Suspends RAF automatically when silent/idle, offscreen, hidden tab, or reduced motion.
 */
export default function AudioVisualizer({
  copy,
  getAnalyser,
  audioEnabled,
  muted,
  lastEvent,
  activeCount,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const { isActive } = useAnimationVisibility(wrapRef, { rootMargin: "40px 0px" });
  const { reducedMotion, simplified } = useAdaptiveMotion();
  const { resolvedTheme } = useTheme();
  const [mode, setMode] = useState("waveform");

  const stateRef = useRef({
    mode,
    audioEnabled,
    muted,
    theme: resolvedTheme,
    reduced: reducedMotion,
    simplified,
    active: isActive,
    lastEvent,
    activeCount,
    pulseEnergy: 0,
    lastFreq: 261.63,
    phase: 0,
    rafId: 0,
    idleFrames: 0,
    timeBuf: null,
    freqBuf: null,
  });

  const wakeRef = useRef(null);

  useEffect(() => {
    const s = stateRef.current;
    s.mode = mode;
    s.audioEnabled = audioEnabled;
    s.muted = muted;
    s.theme = resolvedTheme;
    s.reduced = reducedMotion;
    s.simplified = simplified;
    s.active = isActive;
    s.activeCount = activeCount;
    if (lastEvent && lastEvent.ts !== s.lastEvent?.ts) {
      s.lastEvent = lastEvent;
      s.lastFreq = lastEvent.frequency || 261.63;
      s.pulseEnergy = 1;
      s.idleFrames = 0;
    }
    if (isActive) {
      wakeRef.current?.();
    } else if (s.rafId) {
      cancelAnimationFrame(s.rafId);
      s.rafId = 0;
    }
  }, [mode, audioEnabled, muted, resolvedTheme, reducedMotion, simplified, isActive, lastEvent, activeCount]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const state = stateRef.current;
    let disposed = false;

    function syncSize() {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(240, Math.round(rect.width));
      const h = Math.max(120, Math.round(rect.height || 148));
      const dpr = Math.min(window.devicePixelRatio || 1, state.simplified ? 1.5 : 2);
      const pw = Math.min(1120, Math.round(w * dpr));
      const ph = Math.min(360, Math.round(h * dpr));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      drawFrame();
    }

    function drawFrame() {
      const s = stateRef.current;
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) return false;
      const isDark = s.theme === "dark";

      ctx.clearRect(0, 0, w, h);

      // Clean darkroom / warm paper studio stage
      ctx.fillStyle = isDark ? "#0d0b12" : "#f4eff1";
      ctx.fillRect(0, 0, w, h);

      // Subtle center baseline
      ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(17, 20, 26, 0.09)";
      ctx.lineWidth = Math.max(1, w / 640);
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.stroke();

      const analyser = s.audioEnabled && !s.muted ? getAnalyser?.() : null;
      let hasLiveSignal = false;

      if (analyser) {
        if (!s.timeBuf || s.timeBuf.length !== analyser.fftSize) {
          s.timeBuf = new Float32Array(analyser.fftSize);
          s.freqBuf = new Uint8Array(analyser.frequencyBinCount);
        }
        analyser.getFloatTimeDomainData(s.timeBuf);
        analyser.getByteFrequencyData(s.freqBuf);

        let peak = 0;
        for (let i = 0; i < s.timeBuf.length; i += 4) {
          const a = Math.abs(s.timeBuf[i]);
          if (a > peak) peak = a;
        }
        hasLiveSignal = peak > 0.0025;
      }

      const strokeMain = isDark ? "#ff5c82" : "#c41947";
      const strokeSecondary = isDark ? "#ffbe89" : "#9a4a1b";
      const strokeCyan = isDark ? "#35e5f5" : "#006d7a";

      if (s.mode === "spectrum") {
        const barCount = 32;
        const gap = Math.max(2, w / 220);
        const barW = (w - gap * (barCount + 1)) / barCount;
        const padBottom = h * 0.12;
        const maxBarH = h * 0.78;

        for (let i = 0; i < barCount; i += 1) {
          let level = 0.04;
          if (analyser && hasLiveSignal && s.freqBuf) {
            // Logarithmic bin grouping across audible range
            const binIdx = Math.min(
              s.freqBuf.length - 1,
              Math.floor(Math.pow(i / barCount, 1.6) * (s.freqBuf.length * 0.72))
            );
            level = Math.max(0.04, s.freqBuf[binIdx] / 255);
          } else if (s.pulseEnergy > 0.01) {
            // Explicitly labeled input-reactive fallback when muted
            const normFreq = Math.min(0.85, Math.max(0.1, (s.lastFreq - 70) / 900));
            const dist = Math.abs(i / barCount - normFreq);
            level = Math.max(0.04, s.pulseEnergy * Math.exp(-dist * dist * 24));
          }
          const bh = Math.max(3, level * maxBarH);
          const x = gap + i * (barW + gap);
          const y = h - padBottom - bh;
          ctx.fillStyle = i % 3 === 0 ? strokeSecondary : strokeMain;
          ctx.globalAlpha = 0.35 + level * 0.65;
          ctx.fillRect(x, y, Math.max(2, barW), bh);
        }
        ctx.globalAlpha = 1;
      } else if (s.mode === "ribbon") {
        // Multi-strand generative harmonic ribbon connected to pitch & live energy
        const strands = s.simplified ? 4 : 7;
        const energy = hasLiveSignal
          ? Math.min(1, 0.25 + s.pulseEnergy * 0.75)
          : s.pulseEnergy;
        const amp = Math.max(h * 0.04, energy * h * 0.36);
        const freqRatio = Math.min(7, Math.max(1.5, s.lastFreq / 130));

        for (let k = 0; k < strands; k += 1) {
          ctx.beginPath();
          const steps = 96;
          for (let i = 0; i <= steps; i += 1) {
            const u = i / steps;
            const env = Math.sin(Math.PI * u) ** 2;
            const wave =
              Math.sin(u * Math.PI * 2 * freqRatio + s.phase + k * 0.28) * 0.7 +
              Math.sin(u * Math.PI * 4 * (freqRatio * 0.5) - s.phase * 0.6 + k * 0.16) * 0.3;
            const x = u * w;
            const y = h * 0.5 + env * amp * wave;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = k === 0 ? strokeCyan : k % 2 === 0 ? strokeMain : strokeSecondary;
          ctx.globalAlpha = 0.24 + (1 - k / strands) * 0.68;
          ctx.lineWidth = Math.max(1.2, (w / 460) * (k === 0 ? 1.5 : 1));
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else {
        // Waveform mode: true AnalyserNode time-domain trace or clean muted input decay
        ctx.beginPath();
        const points = 128;
        for (let i = 0; i <= points; i += 1) {
          const u = i / points;
          const x = u * w;
          let sample = 0;
          if (analyser && hasLiveSignal && s.timeBuf) {
            const idx = Math.min(s.timeBuf.length - 1, Math.floor(u * s.timeBuf.length));
            sample = s.timeBuf[idx] * 2.1;
          } else if (s.pulseEnergy > 0.01) {
            const env = Math.sin(Math.PI * u) ** 2;
            const cycles = Math.min(10, Math.max(2, s.lastFreq / 110));
            sample = env * s.pulseEnergy * 0.68 * Math.sin(u * Math.PI * 2 * cycles + s.phase);
          }
          const y = h * 0.5 + Math.max(-0.44, Math.min(0.44, sample)) * h;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, strokeSecondary);
        grad.addColorStop(0.5, strokeMain);
        grad.addColorStop(1, strokeCyan);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.8, w / 340);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      return hasLiveSignal || s.pulseEnergy > 0.015 || s.activeCount > 0;
    }

    function tick() {
      const s = stateRef.current;
      s.rafId = 0;
      if (disposed || !s.active || document.hidden) return;

      if (!s.reduced) {
        s.phase += 0.09;
      }
      if (s.activeCount === 0) {
        s.pulseEnergy = Math.max(0, s.pulseEnergy * 0.92 - 0.008);
      } else {
        s.pulseEnergy = Math.max(0.42, s.pulseEnergy * 0.97);
      }

      const activeEnergy = drawFrame();
      if (s.reduced) return;

      if (activeEnergy) {
        s.idleFrames = 0;
        s.rafId = requestAnimationFrame(tick);
      } else {
        s.idleFrames += 1;
        if (s.idleFrames < 28) {
          s.rafId = requestAnimationFrame(tick);
        }
      }
    }

    function wake() {
      if (disposed || !stateRef.current.active || document.hidden) return;
      stateRef.current.idleFrames = 0;
      if (stateRef.current.reduced) {
        drawFrame();
        return;
      }
      if (!stateRef.current.rafId) {
        stateRef.current.rafId = requestAnimationFrame(tick);
      }
    }

    wakeRef.current = wake;
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);

    return () => {
      disposed = true;
      wakeRef.current = null;
      ro.disconnect();
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
    };
  }, [getAnalyser]);

  const statusText =
    !audioEnabled || muted
      ? copy.mutedLabel
      : lastEvent
        ? copy.liveLabel
        : copy.idleLabel;

  return (
    <div className="ms-viz-shell">
      <div className="ms-viz-bar">
        <div className="ms-viz-status tabular-nums-mono">
          <span className="ms-viz-dot" data-live={audioEnabled && !muted ? "true" : "false"} aria-hidden="true" />
          <span>{statusText}</span>
          {lastEvent?.label && (
            <strong className="ms-viz-note">
              {lastEvent.label}
              {lastEvent.frequency ? ` · ${lastEvent.frequency.toFixed(1)} Hz` : ""}
            </strong>
          )}
        </div>

        <div className="ms-viz-modes" role="group" aria-label={copy.modeAria}>
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              className="cr-chip"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {copy.modes[m]}
            </button>
          ))}
        </div>
      </div>

      <div ref={wrapRef} className="ms-viz-canvas-wrap">
        <canvas
          ref={canvasRef}
          className="ms-viz-canvas"
          role="img"
          aria-label={copy.aria}
        />
      </div>
    </div>
  );
}
