import { useRef, useState } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import rooftopImg from "@/features/creative-studio/rooftop.jpg";

/**
 * Chapter 00 — Cinematic Creative Hero ("BEYOND THE CODE / NHỊP ĐIỆU & ÁNH SÁNG").
 * Preserves the approved Hanoi twilight rooftop guitar/amp/mic artwork with
 * physically plausible warm tungsten spotlight steering (fine pointer only; zero image distortion).
 */
export default function CreativeHero({ copy, alt, onJumpToSection }) {
  const frameRef = useRef(null);
  const { reducedMotion, simplified } = useAdaptiveMotion();
  const [spotlightActive, setSpotlightActive] = useState(true);

  function handlePointerMove(event) {
    if (reducedMotion || simplified || !spotlightActive || event.pointerType === "touch") return;
    const node = frameRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(15, Math.min(85, ((event.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(12, Math.min(85, ((event.clientY - rect.top) / rect.height) * 100));
    node.style.setProperty("--spot-x", `${px.toFixed(1)}%`);
    node.style.setProperty("--spot-y", `${py.toFixed(1)}%`);
  }

  function handlePointerLeave() {
    const node = frameRef.current;
    if (!node) return;
    node.style.setProperty("--spot-x", "78%");
    node.style.setProperty("--spot-y", "26%");
  }

  return (
    <section className="cr-hero" aria-labelledby="creative-heading">
      <header className="cr-hero-head">
        <div className="cr-hero-titles">
          <p className="cr-kicker tabular-nums-mono">
            <span className="cr-kicker-pulse" aria-hidden="true" />
            <span>{copy.kicker}</span>
          </p>
          <h1 id="creative-heading" className="cr-hero-title">
            <span className="cr-hero-line">{copy.titleLine1}</span>
            <em className="cr-hero-line cr-hero-line--italic">{copy.titleLine2}</em>
          </h1>
        </div>

        <div className="cr-hero-right">
          <p className="cr-hero-intro">{copy.intro}</p>
          <nav className="cr-chapter-nav" aria-label={copy.chaptersAria}>
            {copy.chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className="cr-chapter-pill"
                onClick={() => onJumpToSection(ch.id)}
              >
                <span className="tabular-nums-mono cr-chapter-code">{ch.code}</span>
                <span>{ch.label}</span>
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            ))}
          </nav>
        </div>
      </header>

      <figure className="cr-rooftop-figure">
        <div
          ref={frameRef}
          className="cr-rooftop-frame"
          data-spotlight={spotlightActive && !reducedMotion ? "on" : "soft"}
          style={{ "--spot-x": "78%", "--spot-y": "26%" }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <img
            src={rooftopImg}
            width="1672"
            height="941"
            fetchPriority="high"
            alt={alt}
            className="cr-rooftop-img"
          />

          {/* Physically plausible tungsten spotlight atmospheric layer */}
          <div className="cr-rooftop-beam" aria-hidden="true" />
          <div className="cr-rooftop-vignette" aria-hidden="true" />

          {/* Restrained editorial cinema frame bar */}
          <div className="cr-rooftop-bar tabular-nums-mono">
            <span>{copy.readoutLocation}</span>
            <button
              type="button"
              className="cr-spot-toggle"
              aria-pressed={spotlightActive}
              onClick={() => setSpotlightActive((prev) => !prev)}
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>{spotlightActive ? copy.spotToggleOn : copy.spotToggleOff}</span>
            </button>
            <span>{copy.readoutAspect}</span>
          </div>
        </div>
        <figcaption className="cr-rooftop-caption">{copy.sceneCaption}</figcaption>
      </figure>
    </section>
  );
}
