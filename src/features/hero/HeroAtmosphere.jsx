import { memo } from "react";

/**
 * Layered industrial studio background & atmospheric lighting behind the Hero.
 * Pure CSS/SVG GPU-composited layers — zero WebGL contexts, zero animated blur filters.
 */
export default memo(function HeroAtmosphere() {
  return (
    <div className="hero-atmosphere" aria-hidden="true">
      {/* Layer 01: Calibrated architectural drafting grid with restrained micro-parallax */}
      <div className="hero-grid-layer" />

      {/* Layer 02: Directional warm studio key illumination & silhouette rim separation */}
      <div className="hero-studio-light" />

      {/* Phase A — System Wake datum rule & corner registration markers */}
      <div className="hero-wake-datum">
        <span className="hero-wake-line" />
        <span className="hero-wake-pulse" />
      </div>
      <div className="hero-corner-marks">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
});
