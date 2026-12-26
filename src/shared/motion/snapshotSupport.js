/**
 * Detects native View Transitions API availability cleanly.
 * Combined with `html { scrollbar-gutter: stable; }` in document.css,
 * Chromium/Edge/Safari maintain zero horizontal gutter shift during
 * root and shared-element snapshots even on classic desktop scrollbars.
 */
function supportsSnapshots() {
  if (typeof document === "undefined") return false;
  return typeof document.startViewTransition === "function";
}

export const canSnapshot = supportsSnapshots();
