import { renderArtworkToCanvas } from "./drawingAlgorithms";

/**
 * Exports the current generated mathematical artwork locally as a clean PNG.
 * Uses a bounded offscreen buffer (960x960 max), captures zero page chrome,
 * uploads nothing, and revokes the temporary object URL immediately.
 */
export function exportArtworkPng({
  model,
  visibleSteps,
  theme = "dark",
  paletteId = "cobalt-violet",
  caption = "",
}) {
  if (typeof document === "undefined") {
    return Promise.resolve({ ok: false, reason: "no-dom" });
  }

  const size = 960;
  const footerHeight = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size + footerHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return Promise.resolve({ ok: false, reason: "no-context" });
  }

  renderArtworkToCanvas(ctx, size, size, model, visibleSteps, { theme, paletteId });

  // Clean minimal studio caption strip below the artwork
  const isDark = theme === "dark";
  ctx.fillStyle = isDark ? "#090D18" : "#F4F6FC";
  ctx.fillRect(0, size, size, footerHeight);
  ctx.strokeStyle = isDark ? "rgba(130, 167, 255, 0.24)" : "rgba(40, 87, 184, 0.2)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(28, size);
  ctx.lineTo(size - 28, size);
  ctx.stroke();

  ctx.fillStyle = isDark ? "#CBD5E1" : "#334155";
  ctx.font = '500 18px "JetBrains Mono", ui-monospace, monospace';
  ctx.textBaseline = "middle";
  ctx.fillText(
    caption || `NA // CREATIVE CODING · ${model.preset.toUpperCase()}`,
    32,
    size + footerHeight * 0.5
  );

  ctx.textAlign = "right";
  ctx.fillStyle = isDark ? "#82A7FF" : "#2857B8";
  ctx.fillText("nguyenanh-dev", size - 32, size + footerHeight * 0.5);

  return new Promise((resolve) => {
    const filename = `nguyen-anh-${model.preset}-${visibleSteps}.png`;
    if (typeof canvas.toBlob === "function") {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve({ ok: false, reason: "blob-failed" });
            return;
          }
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          link.rel = "noopener";
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          resolve({ ok: true, filename, bytes: blob.size });
        },
        "image/png"
      );
      return;
    }

    try {
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      resolve({ ok: true, filename });
    } catch {
      resolve({ ok: false, reason: "export-error" });
    }
  });
}
