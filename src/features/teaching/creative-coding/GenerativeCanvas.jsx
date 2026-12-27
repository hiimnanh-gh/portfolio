import { useEffect, useRef } from "react";
import { renderArtworkToCanvas } from "./drawingAlgorithms";

/**
 * High-DPI responsive HTML5 Canvas renderer for the Creative Coding Playground.
 * Zero React setState during render frames; bounded DPR (<= 2) to keep GPU memory tight.
 */
export default function GenerativeCanvas({
  model,
  visibleSteps,
  theme,
  paletteId,
  simplified,
  ariaLabel,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({ model, visibleSteps, theme, paletteId, simplified });

  useEffect(() => {
    stateRef.current = { model, visibleSteps, theme, paletteId, simplified };
  }, [model, visibleSteps, theme, paletteId, simplified]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    function paint() {
      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.round(rect.width));
      const cssH = Math.max(220, Math.round(rect.height || cssW));
      const { model: m, visibleSteps: steps, theme: t, paletteId: p, simplified: simp } = stateRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, simp || cssW < 420 ? 1.5 : 2);
      const pxW = Math.min(1120, Math.round(cssW * dpr));
      const pxH = Math.min(1120, Math.round(cssH * dpr));

      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
      renderArtworkToCanvas(ctx, pxW, pxH, m, steps, { theme: t, paletteId: p });
    }

    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [model, visibleSteps, theme, paletteId, simplified]);

  return (
    <div ref={wrapRef} className="cc-canvas-frame">
      <canvas
        ref={canvasRef}
        className="cc-canvas"
        role="img"
        aria-label={ariaLabel}
      />
    </div>
  );
}
