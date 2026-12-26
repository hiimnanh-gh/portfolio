// Snapshot layers include the scrollbar gutter in Chromium. Use an in-layout
// curtain when scrollbars consume space, even if the initial route is short.
function supportsSnapshots() {
  if (typeof document === "undefined" || !document.startViewTransition) return false;
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;visibility:hidden;overflow:scroll;width:80px;height:80px";
  document.body.append(probe);
  const overlay = probe.clientWidth === probe.offsetWidth;
  probe.remove();
  return overlay;
}

export const canSnapshot = supportsSnapshots();
