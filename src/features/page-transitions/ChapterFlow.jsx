import { useEffect, useRef } from "react";
import { clamp, damp, getScrollMotionSnapshot, smoothstep, subscribeScrollMotion } from "@/shared/utils/motion";
import "./chapter-flow.css";

const TAU = 2 * Math.PI;

// Subtle per-chapter waveform profiles so each boundary matches its narrative handoff.
const CHAPTER_PROFILES = {
  1: { twistFreq: 1.48, harmonic: 0.22, ampScale: 1.06, ribbonWidth: 0.176 }, // Motor windings -> Projects
  2: { twistFreq: 1.06, harmonic: 0.24, ampScale: 1.0, ribbonWidth: 0.17 },   // Projects -> Teaching
  3: { twistFreq: 1.24, harmonic: 0.27, ampScale: 1.02, ribbonWidth: 0.174 }, // Teaching -> Capabilities
  4: { twistFreq: 0.96, harmonic: 0.18, ampScale: 0.98, ribbonWidth: 0.168 }, // Education -> Contact
  5: { twistFreq: 1.15, harmonic: 0.2, ampScale: 0.92, ribbonWidth: 0.164 },  // Contact -> XY Plotter
};

function paintRibbon(ctx, state) {
  const {
    width,
    height,
    progress,
    chapter,
    colour,
    inkColour,
    time,
    impulse,
    direction,
    pointerX,
    pointerStrength,
    reduced,
  } = state;

  const profile = CHAPTER_PROFILES[chapter] || CHAPTER_PROFILES[2];
  const p = smoothstep(progress);
  const dir = chapter % 2 ? 1 : -1;
  const velAbs = Math.abs(impulse);
  const velPhase = impulse * 0.42;

  const phase = (p - 0.5) * 3.8 + chapter * 1.17 + velPhase;
  const segments = Math.max(48, Math.ceil(width / (width < 600 ? 8 : 6)));
  const strands = width < 600 ? 22 : width < 1024 ? 34 : 46;

  // Background boundary path stays strictly independent of pointer bend so adjacent
  // section backgrounds can never open transparent seams.
  const bgPath = new Path2D();
  const spine = new Array(segments + 1);
  const amp = height * (0.11 + 0.115 * Math.sin(p * Math.PI)) * profile.ampScale * (1 + velAbs * 0.16);

  bgPath.moveTo(0, height);
  for (let i = 0; i <= segments; i += 1) {
    const x = i / segments;
    const u = dir > 0 ? x : 1 - x;
    const wave = u * TAU;
    const ripple = reduced
      ? 0
      : 0.04 * Math.sin(wave * 1.25 - time * 1.9 + velPhase) +
        0.012 * Math.sin(wave * 2.5 + time * 3.25);

    const baseY =
      height * (0.69 - 0.38 * p + ripple) +
      amp * (0.78 * Math.sin(wave + phase) + profile.harmonic * Math.cos(wave * 2 - phase));

    const twist =
      wave * profile.twistFreq -
      phase * 1.7 +
      (reduced ? 0 : 0.16 * Math.sin(time * 1.55 + wave));

    const spread = height * profile.ribbonWidth * Math.cos(twist) * (1 + velAbs * 0.12);
    const curl = height * 0.06 * Math.sin(twist);

    // Restrained local magnetic bend applied strictly to the copper filament bundle
    let bendY = 0;
    let localGlow = 0;
    if (pointerStrength > 0.005) {
      const dx = x - pointerX;
      const influence = Math.exp(-22 * dx * dx) * pointerStrength;
      bendY = -height * 0.065 * influence * Math.cos(twist * 0.5);
      localGlow = influence;
    }

    const px = x * width;
    spine[i] = { x: px, y: baseY, bendY, spread, curl, twist, localGlow };
    bgPath.lineTo(px, baseY);
  }
  bgPath.lineTo(width, height);
  bgPath.closePath();

  ctx.clearRect(0, 0, width, height);

  // Compute travelling copper signal position early so numeral outline responds when passed
  const signalRatio = clamp((dir === 1 ? p : 1 - p) * 1.55 - 0.275);
  const cursorIdx = Math.round(signalRatio * segments);
  const cursor = spine[cursorIdx];

  // Oversized chapter numeral split cleanly across the moving background boundary
  if (chapter < 5) {
    const size = Math.min(height * 0.72, width * 0.31);
    const numX = width * (0.5 + dir * (p - 0.5) * 0.46);
    const baseline = height * (0.66 - 0.13 * (p - 0.5));
    const label = "0" + chapter;
    const proximity = cursor
      ? clamp(1 - Math.abs(cursor.x - numX) / (width * 0.16))
      : 0;

    ctx.save();
    ctx.fillStyle = dir === 1 ? "#f4f1ea" : inkColour;
    ctx.font = `600 ${size}px 'Be Vietnam Pro',sans-serif`;
    ctx.letterSpacing = `${-size * 0.085}px`;
    ctx.textAlign = "center";
    ctx.fillText(label, numX, baseline);

    ctx.clip(bgPath);
    ctx.fillStyle = colour;
    ctx.fillRect(0, 0, width, height);

    // Base hairline numeral outline inside incoming background
    ctx.strokeStyle = dir === 1 ? inkColour : "#f4f1ea";
    ctx.lineWidth = Math.max(1, size * 0.007);
    ctx.strokeText(label, numX, baseline);

    // Restrained warm copper outline highlight as the travelling signal passes the numeral
    if (proximity > 0.05 && !reduced) {
      ctx.strokeStyle = `rgba(255, 114, 43, ${(proximity * 0.65).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, size * 0.009);
      ctx.strokeText(label, numX, baseline);
    }
    ctx.restore();
  } else {
    ctx.fillStyle = colour;
    ctx.fill(bgPath);
  }

  // Metallic copper sheen gradient modulated smoothly by scroll progress + velocity surge
  const metalFront = ctx.createLinearGradient(0, 0, width, 0);
  const metalRear = ctx.createLinearGradient(0, 0, width, 0);
  const surgeBoost = velAbs * 0.22;

  for (let i = 0; i <= 48; i += 1) {
    const x = i / 48;
    const baseShine = (0.5 + 0.5 * Math.cos((x * dir - p * 0.8 - velPhase * 0.35) * TAU * 2.25 + chapter)) ** 4.6;
    const pointerShine = pointerStrength > 0.01 ? Math.exp(-26 * (x - pointerX) ** 2) * pointerStrength * 0.45 : 0;
    const shine = clamp(baseShine + surgeBoost * 0.35 + pointerShine);

    metalFront.addColorStop(
      x,
      `rgb(255, ${Math.round(96 + 140 * shine)}, ${Math.round(28 + 174 * shine)})`
    );
    metalRear.addColorStop(
      x,
      `rgb(${Math.round(168 + 64 * shine)}, ${Math.round(58 + 62 * shine)}, ${Math.round(14 + 34 * shine)})`
    );
  }

  const baseLineW = Math.max(0.95, (height / strands) * 0.165);

  // Two-pass 3D helical depth: rear darker filaments first, front luminous copper crests second
  for (let pass = 0; pass < 2; pass += 1) {
    const isFrontPass = pass === 1;
    ctx.strokeStyle = isFrontPass ? metalFront : metalRear;

    for (let i = 0; i < strands; i += 1) {
      const offset = (2 * i) / (strands - 1) - 1;
      const isFrontStrand = Math.sin(offset * 1.45 + chapter * 0.7) >= 0;
      if (isFrontStrand !== isFrontPass) continue;

      const isCarrier = i === Math.floor(strands / 2);
      ctx.lineWidth = isCarrier ? baseLineW * 1.45 : isFrontPass ? baseLineW * 1.05 : baseLineW * 0.82;

      ctx.beginPath();
      for (let s = 0; s <= segments; s += 1) {
        const pt = spine[s];
        const py = pt.y + pt.bendY * (1 - Math.abs(offset) * 0.35) + pt.spread * offset + pt.curl * offset * offset;
        if (s === 0) ctx.moveTo(pt.x, py);
        else ctx.lineTo(pt.x, py);
      }
      ctx.globalAlpha = isCarrier
        ? 0.96
        : isFrontPass
          ? 0.56 + 0.4 * Math.abs(offset)
          : 0.32 + 0.26 * Math.abs(offset);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // Travelling copper signal riding the central carrier strand with directional comet trail
  if (!cursor || cursor.x <= 4 || cursor.x >= width - 4) return;
  const cursorY = cursor.y + cursor.bendY;
  const r = Math.min(height * 0.048, 12.5);

  if (!reduced) {
    // Trail extends behind travel direction; reverses naturally on upward scroll
    const trailDir = dir * (direction >= 0 ? -1 : 1);
    const trailSteps = 10;
    ctx.save();
    ctx.lineCap = "round";
    for (let t = 1; t <= trailSteps; t += 1) {
      const idxA = clamp(cursorIdx + trailDir * (t - 1), 0, segments);
      const idxB = clamp(cursorIdx + trailDir * t, 0, segments);
      const ptA = spine[idxA];
      const ptB = spine[idxB];
      if (!ptA || !ptB || idxA === idxB) continue;
      const fade = (1 - t / (trailSteps + 1)) ** 1.6;
      ctx.strokeStyle = `rgba(255, 240, 206, ${(fade * (0.55 + velAbs * 0.35)).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, r * 0.42 * fade);
      ctx.beginPath();
      ctx.moveTo(ptA.x, ptA.y + ptA.bendY);
      ctx.lineTo(ptB.x, ptB.y + ptB.bendY);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Signal node: Studio Black body, Signal Orange outer ring, Warm Ivory core
  ctx.beginPath();
  ctx.arc(cursor.x, cursorY, r, 0, TAU);
  ctx.fillStyle = "#151515";
  ctx.fill();
  ctx.strokeStyle = "#ff722b";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cursor.x, cursorY, r * 0.42, 0, TAU);
  ctx.fillStyle = "#fff8e4";
  ctx.fill();
}

export default function ChapterFlow({ chapter }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx) return undefined;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    let colour = "#f7f6f2";
    let inkColour = "#11141a";

    function readThemeColors() {
      const nodeStyles = getComputedStyle(node);
      colour = nodeStyles.getPropertyValue("--out").trim() || "#f7f6f2";
      inkColour =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--color-text")
          .trim() || "#11141a";
    }
    readThemeColors();

    let frame = 0;
    let inViewport = false;
    let width = 0;
    let height = 0;
    let lastDraw = 0;
    let time = 0;
    let progress = 0.5;
    let dirty = true;
    let rectTop = 0;
    let rectBottom = 0;

    // Velocity & pointer physics state (damped imperatively outside React)
    let scrollImpulse = 0;
    let scrollDir = 1;
    let pointerTargetX = 0.5;
    let pointerX = 0.5;
    let pointerTargetStrength = 0;
    let pointerStrength = 0;
    let unsubscribeScroll = null;

    function syncAttributes() {
      const active = inViewport && !document.hidden;
      node.dataset.inView = active ? "true" : "false";
      node.dataset.reduced = reducedMq.matches ? "true" : "false";
    }

    function updateBounds() {
      const rect = node.getBoundingClientRect();
      rectTop = rect.top;
      rectBottom = rect.bottom;
      progress = reducedMq.matches
        ? 0.5
        : clamp((window.innerHeight - rect.top) / (window.innerHeight + Math.max(1, height) - 68));
      dirty = false;
    }

    function draw(now) {
      frame = 0;
      if (!inViewport || document.hidden || !width || !height) return;

      const reduced = reducedMq.matches;
      const scrollSnap = getScrollMotionSnapshot();

      if (!reduced) {
        const dtMs = lastDraw ? Math.min(80, now - lastDraw) : 16;
        const dtSec = dtMs / 1000;
        const activelyMoving =
          dirty ||
          Math.abs(scrollSnap.impulse) > 0.015 ||
          Math.abs(pointerTargetStrength - pointerStrength) > 0.01;

        // Responsive during active scroll/pointer interaction; ~28-30 FPS calm cap when idle
        if (!activelyMoving && now - lastDraw < 34) {
          frame = requestAnimationFrame(draw);
          return;
        }

        lastDraw = now;
        time += dtSec;
        scrollImpulse = damp(scrollImpulse, scrollSnap.impulse, 10, dtSec);
        scrollDir = scrollSnap.direction;
        pointerX = damp(pointerX, pointerTargetX, 11, dtSec);
        pointerStrength = damp(pointerStrength, pointerTargetStrength, 9, dtSec);

        frame = requestAnimationFrame(draw);
      } else {
        scrollImpulse = 0;
        pointerStrength = 0;
      }

      if (dirty) updateBounds();

      paintRibbon(ctx, {
        width,
        height,
        progress,
        chapter,
        colour,
        inkColour,
        time: reduced ? 0 : time,
        impulse: reduced ? 0 : scrollImpulse,
        direction: scrollDir,
        pointerX,
        pointerStrength: reduced ? 0 : pointerStrength,
        reduced,
      });
    }

    function requestPaint() {
      dirty = true;
      if (inViewport && !document.hidden && !frame) {
        frame = requestAnimationFrame(draw);
      }
    }

    function onSharedScroll() {
      requestPaint();
    }

    // Passive pointer tracking keeps canvas pointer-events: none so surrounding clicks are never obstructed
    function onPointerMove(event) {
      if (reducedMq.matches || !finePointerMq.matches || event.pointerType === "touch") return;
      if (!width || !inViewport) return;
      if (event.clientY >= rectTop - 24 && event.clientY <= rectBottom + 24) {
        pointerTargetX = clamp(event.clientX / Math.max(1, window.innerWidth));
        pointerTargetStrength = 1;
      } else {
        pointerTargetStrength = 0;
      }
    }

    function onPointerLeaveWindow() {
      pointerTargetStrength = 0;
    }

    function syncLifecycle() {
      syncAttributes();
      if (unsubscribeScroll) {
        unsubscribeScroll();
        unsubscribeScroll = null;
      }
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeaveWindow);
      cancelAnimationFrame(frame);
      frame = 0;
      lastDraw = 0;

      if (!inViewport || document.hidden) {
        pointerTargetStrength = 0;
        pointerStrength = 0;
        return;
      }

      if (!reducedMq.matches) {
        unsubscribeScroll = subscribeScrollMotion(onSharedScroll);
        if (finePointerMq.matches) {
          window.addEventListener("pointermove", onPointerMove, { passive: true });
          document.addEventListener("pointerleave", onPointerLeaveWindow, { passive: true });
        }
      }
      requestPaint();
    }

    const resize = new ResizeObserver(() => {
      width = node.clientWidth;
      height = node.clientHeight;
      if (!width || !height) return;
      // Scale pixel ratio sensibly (cap 1.75 on mobile / 2 on desktop)
      const maxDpr = width < 700 ? 1.75 : 2;
      const ratio = Math.min(maxDpr, window.devicePixelRatio || 1);
      node.width = Math.round(width * ratio);
      node.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      requestPaint();
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewport = Boolean(entry?.isIntersecting);
        syncLifecycle();
      },
      { rootMargin: "-48px 0px 48px 0px" }
    );

    const themeObserver = new MutationObserver(() => {
      readThemeColors();
      requestPaint();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize.observe(node);
    observer.observe(node);
    document.addEventListener("visibilitychange", syncLifecycle);
    document.fonts?.addEventListener("loadingdone", requestPaint);
    reducedMq.addEventListener("change", syncLifecycle);
    finePointerMq.addEventListener("change", syncLifecycle);
    syncAttributes();

    return () => {
      if (unsubscribeScroll) unsubscribeScroll();
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", syncLifecycle);
      document.fonts?.removeEventListener("loadingdone", requestPaint);
      reducedMq.removeEventListener("change", syncLifecycle);
      finePointerMq.removeEventListener("change", syncLifecycle);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeaveWindow);
    };
  }, [chapter]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="chapter-flow"
      data-flow={chapter}
      data-in-view="false"
    />
  );
}
