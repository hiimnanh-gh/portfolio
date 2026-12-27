import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, Pause, Play, RotateCcw, SlidersHorizontal, StepForward } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { useTheme } from "@/shared/contexts/themeContext";
import { formatTemplate } from "@/content";
import { PALETTES } from "../creative-coding/drawingAlgorithms";

const HERO_PRESETS = ["flower", "polygon", "spiral", "tree"];
const HERO_REPEATS = [8, 12, 18, 24, 32];

function buildSvgMotifPath(motif, scale) {
  const r = 186 * scale;
  if (motif === "ring") {
    const cr = r * 0.42;
    const cy = -r * 0.56;
    return `M 0 ${(cy - cr).toFixed(1)} A ${cr.toFixed(1)} ${cr.toFixed(1)} 0 1 1 0 ${(cy + cr).toFixed(1)} A ${cr.toFixed(1)} ${cr.toFixed(1)} 0 1 1 0 ${(cy - cr).toFixed(1)}`;
  }
  if (motif === "diamond") {
    return `M 0 ${(-r * 0.14).toFixed(1)} L ${(-r * 0.34).toFixed(1)} ${(-r * 0.54).toFixed(1)} L 0 ${(-r).toFixed(1)} L ${(r * 0.34).toFixed(1)} ${(-r * 0.54).toFixed(1)} Z`;
  }
  return `M 0 ${(-r * 0.15).toFixed(1)} Q ${(-r * 0.68).toFixed(1)} ${(-r * 0.56).toFixed(1)} 0 ${(-r).toFixed(1)} Q ${(r * 0.68).toFixed(1)} ${(-r * 0.56).toFixed(1)} 0 ${(-r * 0.15).toFixed(1)} Z`;
}

/**
 * Chapter 00 — Teaching Hero.
 * Lightweight SVG progressive-draw preview synchronized with the Creative Coding Playground
 * so Hero and Playground never run two duplicate heavy Canvas simulations simultaneously.
 */
export default function TeachingHero({
  heroCopy,
  creativeCopy,
  preset,
  params,
  model,
  paletteId,
  onSelectPreset,
  onParamChange,
  onJumpToSection,
}) {
  const sectionRef = useRef(null);
  const { isActive } = useAnimationVisibility(sectionRef, { rootMargin: "40px 0px" });
  const { reducedMotion } = useAdaptiveMotion();
  const { resolvedTheme } = useTheme();

  const modelKey = `${preset}-${model.totalSteps}-${reducedMotion ? 1 : 0}`;
  const [heroState, setHeroState] = useState(() => ({
    key: modelKey,
    steps: reducedMotion
      ? model.totalSteps
      : Math.min(model.totalSteps, Math.max(4, Math.round(model.totalSteps * 0.35))),
    playing: !reducedMotion,
  }));

  const isSynced = heroState.key === modelKey;
  const heroSteps = isSynced
    ? Math.min(heroState.steps, model.totalSteps)
    : reducedMotion
      ? model.totalSteps
      : Math.min(model.totalSteps, Math.max(4, Math.round(model.totalSteps * 0.3)));
  const heroPlaying = isSynced ? heroState.playing && heroSteps < model.totalSteps : !reducedMotion;

  // Progressive entrance draw: resolves cleanly and stops when offscreen or completed
  useEffect(() => {
    if (!heroPlaying || !isActive || reducedMotion || heroSteps >= model.totalSteps) {
      return undefined;
    }
    const chunk = model.totalSteps > 100 ? 4 : model.totalSteps > 40 ? 2 : 1;
    const timer = window.setTimeout(() => {
      const next = Math.min(model.totalSteps, heroSteps + chunk);
      setHeroState({
        key: modelKey,
        steps: next,
        playing: next < model.totalSteps,
      });
    }, 55);
    return () => window.clearTimeout(timer);
  }, [heroPlaying, isActive, reducedMotion, heroSteps, model.totalSteps, modelKey]);

  const stops = PALETTES[paletteId]?.[resolvedTheme === "light" ? "light" : "dark"] ?? PALETTES["cobalt-violet"].dark;
  const visibleItems = useMemo(() => model.items.slice(0, heroSteps), [model.items, heroSteps]);

  const flowerCount = preset === "flower" ? params.repetitions : 24;
  const flowerAngle = preset === "flower" ? params.angle : 15;

  function toggleHeroPlay() {
    if (heroPlaying) {
      setHeroState({ key: modelKey, steps: heroSteps, playing: false });
      return;
    }
    if (reducedMotion) {
      setHeroState({ key: modelKey, steps: model.totalSteps, playing: false });
      return;
    }
    setHeroState({
      key: modelKey,
      steps: heroSteps >= model.totalSteps ? 1 : heroSteps,
      playing: true,
    });
  }

  return (
    <section
      ref={sectionRef}
      className="teach-hero"
      aria-labelledby="teaching-page-heading"
    >
      <div className="teach-hero-copy">
        <p className="teach-kicker tabular-nums-mono">
          <span className="teach-kicker-dot" aria-hidden="true" />
          <span>{heroCopy.kicker}</span>
        </p>

        <h1 id="teaching-page-heading" className="teach-hero-title">
          <span>{heroCopy.titleLine1}</span>
          <em>{heroCopy.titleLine2}</em>
        </h1>

        <p className="teach-hero-intro">{heroCopy.intro}</p>

        <div className="teach-hero-formula">
          <div className="teach-hero-formula-top">
            <span className="teach-formula-label tabular-nums-mono">{heroCopy.formulaTitle}</span>
            <span className="teach-formula-live tabular-nums-mono">
              {formatTemplate(heroCopy.formulaCurrent, { count: flowerCount, angle: flowerAngle })}
            </span>
          </div>
          <div className="teach-formula-expr">{heroCopy.formulaExpr}</div>
          <p className="teach-formula-legend">{heroCopy.formulaLegend}</p>
        </div>

        <div className="teach-hero-actions">
          <button
            type="button"
            className="teach-btn teach-btn--primary"
            onClick={() => onJumpToSection("creative-coding")}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>{heroCopy.primaryCta}</span>
          </button>

          <button
            type="button"
            className="teach-btn teach-btn--secondary"
            onClick={() => onJumpToSection("learning-lab")}
          >
            <span>{heroCopy.secondaryCta}</span>
            <ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="teach-hero-stage" data-reveal="artwork">
        <div className="teach-hero-stage-bar">
          <span className="tabular-nums-mono">{creativeCopy.presets[preset]?.name ?? heroCopy.artworkLabel}</span>
          <span className="teach-step-readout tabular-nums-mono" aria-live={heroPlaying ? "off" : "polite"}>
            {formatTemplate(heroCopy.stepCounter, { step: heroSteps, count: model.totalSteps })}
          </span>
        </div>

        <svg
          className="teach-hero-svg"
          viewBox="-190 -190 380 380"
          role="img"
          aria-label={formatTemplate(heroCopy.artworkAria, {
            step: heroSteps,
            count: model.totalSteps,
            preset: creativeCopy.presets[preset]?.name ?? preset,
          })}
        >
          <g className="teach-hero-guides" fill="none" strokeDasharray="3 5">
            <line x1="-175" y1="0" x2="175" y2="0" />
            <line x1="0" y1="-175" x2="0" y2="175" />
            <circle r="54" />
            <circle r="110" />
            <circle r="164" />
          </g>

          {visibleItems.map((item, idx) => {
            const color = stops[idx % stops.length];
            const isLatest = idx === visibleItems.length - 1 && heroSteps < model.totalSteps;
            if (item.type === "motif") {
              return (
                <path
                  key={idx}
                  d={buildSvgMotifPath(item.motif, item.scale)}
                  transform={`rotate(${item.angleDeg.toFixed(2)})`}
                  fill={color}
                  fillOpacity="0.06"
                  stroke={color}
                  strokeWidth={isLatest ? 2.4 : 1.45}
                />
              );
            }
            if (item.type === "polygon") {
              const pts = item.points
                .map(([x, y]) => `${(x * 165).toFixed(1)},${(y * 165).toFixed(1)}`)
                .join(" ");
              return (
                <polygon
                  key={idx}
                  points={pts}
                  fill={color}
                  fillOpacity="0.04"
                  stroke={color}
                  strokeWidth={isLatest ? 2.2 : 1.35}
                />
              );
            }
            return (
              <line
                key={idx}
                x1={(item.x1 * 165).toFixed(1)}
                y1={(item.y1 * 165).toFixed(1)}
                x2={(item.x2 * 165).toFixed(1)}
                y2={(item.y2 * 165).toFixed(1)}
                stroke={color}
                strokeWidth={item.type === "branch" ? Math.max(1.2, 3.2 - item.level * 0.35) : isLatest ? 2.4 : 1.5}
                strokeLinecap="round"
              />
            );
          })}

          <circle
            cx="0"
            cy={preset === "tree" ? 138 : 0}
            r="4"
            className="teach-hero-origin"
          />
        </svg>

        <div className="teach-hero-controls">
          <div className="teach-hero-preset-row" role="group" aria-label={heroCopy.quickPresetLabel}>
            {HERO_PRESETS.map((id) => (
              <button
                key={id}
                type="button"
                className="cc-mini-chip"
                aria-pressed={preset === id}
                onClick={() => onSelectPreset(id)}
              >
                {creativeCopy.presets[id].short}
              </button>
            ))}

            {preset === "flower" && (
              <label className="teach-hero-repeat-select tabular-nums-mono">
                <span>{heroCopy.quickRepeatLabel}</span>
                <select
                  value={HERO_REPEATS.includes(params.repetitions) ? params.repetitions : 24}
                  onChange={(e) => onParamChange("repetitions", Number(e.target.value))}
                >
                  {HERO_REPEATS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <div className="teach-hero-action-row">
            <button
              type="button"
              className="teach-btn teach-btn--ghost teach-btn--compact"
              onClick={() => setHeroState({ key: modelKey, steps: 0, playing: false })}
              aria-label={heroCopy.reset}
              title={heroCopy.reset}
            >
              <RotateCcw size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="teach-btn teach-btn--secondary teach-btn--compact"
              onClick={() =>
                setHeroState({
                  key: modelKey,
                  steps: heroSteps >= model.totalSteps ? 1 : heroSteps + 1,
                  playing: false,
                })
              }
            >
              <StepForward size={15} aria-hidden="true" />
              <span>{heroCopy.step}</span>
            </button>
            <button
              type="button"
              className="teach-btn teach-btn--primary teach-btn--compact"
              onClick={toggleHeroPlay}
              disabled={reducedMotion && heroSteps >= model.totalSteps}
            >
              {heroPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              <span>
                {heroPlaying
                  ? heroCopy.pause
                  : heroSteps >= model.totalSteps
                    ? heroCopy.replay
                    : heroCopy.play}
              </span>
            </button>
            <button
              type="button"
              className="teach-btn teach-btn--outline teach-btn--compact"
              onClick={() => onJumpToSection("creative-coding")}
            >
              <span>{heroCopy.openFull}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
