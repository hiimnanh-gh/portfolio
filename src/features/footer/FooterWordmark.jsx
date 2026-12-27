import { useRef } from "react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";

/**
 * Signature Interactive Footer Wordmark ("NGUYÊN ANH.").
 * - Discipline-aware accent via ancestor `[data-footer-accent]` token `--ft-accent`.
 * - Fine-pointer localized scan spotlight driven purely through CSS custom properties
 *   (--wm-x, --wm-y, --wm-on) with zero React state updates and zero idle RAF loops.
 * - Renders a polished static signature on touch devices and reduced-motion mode.
 * - Never duplicates page H1; decorative duplicate layers are strictly aria-hidden.
 */
export default function FooterWordmark({ hint }) {
  const stageRef = useRef(null);
  const { isActive } = useAnimationVisibility(stageRef, { rootMargin: "40px 0px" });
  const { reducedMotion, simplified } = useAdaptiveMotion();

  function handlePointerMove(e) {
    if (!isActive || reducedMotion || simplified || e.pointerType === "touch") return;
    const node = stageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    node.style.setProperty("--wm-x", `${x.toFixed(1)}px`);
    node.style.setProperty("--wm-y", `${y.toFixed(1)}px`);
    node.style.setProperty("--wm-on", "1");
  }

  function handlePointerLeave() {
    const node = stageRef.current;
    if (!node) return;
    node.style.setProperty("--wm-on", "0");
  }

  return (
    <div
      ref={stageRef}
      className="ft-wordmark-stage"
      data-interactive={!reducedMotion && !simplified ? "true" : "false"}
      style={{ "--wm-x": "50%", "--wm-y": "50%", "--wm-on": "0" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="ft-wordmark-meta tabular-nums-mono" aria-hidden="true">
        <span>{hint}</span>
        <span>NA / 05 WORLDS</span>
      </div>

      <div className="ft-wordmark-wrap" aria-hidden="true">
        {/* Resting editorial signature layer */}
        <span className="ft-wordmark-base">
          NGUYÊN ANH<span className="ft-wordmark-dot">.</span>
        </span>

        {/* Localized pointer-scan illuminated discipline-accent layer */}
        <span className="ft-wordmark-scan">
          NGUYÊN ANH<span className="ft-wordmark-dot">.</span>
        </span>
      </div>
    </div>
  );
}
