import { useCallback, useEffect, useRef, useState } from "react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { useTheme } from "@/shared/contexts/themeContext";
import { formatTemplate } from "@/content";
import GenerativeCanvas from "./GenerativeCanvas";
import CodePreview from "./CodePreview";
import DrawingControls from "./DrawingControls";
import { exportArtworkPng } from "./exportArtwork";

export default function CreativeCodingLab({
  copy,
  preset,
  params,
  model,
  visibleSteps,
  isPlaying,
  paletteId,
  speed,
  seeded,
  onSelectPreset,
  onParamChange,
  onPaletteChange,
  onSpeedChange,
  onToggleSeeded,
  onSetPlaying,
  onSetVisibleSteps,
  onReset,
}) {
  const sectionRef = useRef(null);
  const { isActive } = useAnimationVisibility(sectionRef, { rootMargin: "40px 0px" });
  const { reducedMotion, simplified } = useAdaptiveMotion();
  const { resolvedTheme } = useTheme();
  const [exportNotice, setExportNotice] = useState("");
  const userPausedRef = useRef(false);

  // Playback timer strictly suspends when offscreen, tab hidden, paused, or reduced-motion
  useEffect(() => {
    if (!isPlaying || !isActive || reducedMotion || visibleSteps >= model.totalSteps) {
      return undefined;
    }

    const stepChunk = model.totalSteps > 120 ? 3 : model.totalSteps > 55 ? 2 : 1;
    const baseMs = model.totalSteps > 120 ? 45 : model.totalSteps > 55 ? 65 : 115;
    const intervalMs = Math.max(24, Math.round(baseMs / speed));

    const timer = window.setTimeout(() => {
      const next = Math.min(model.totalSteps, visibleSteps + stepChunk);
      onSetVisibleSteps(next);
      if (next >= model.totalSteps) {
        onSetPlaying(false);
      }
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, isActive, reducedMotion, visibleSteps, model.totalSteps, speed, onSetVisibleSteps, onSetPlaying]);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      userPausedRef.current = true;
      onSetPlaying(false);
      return;
    }
    userPausedRef.current = false;
    if (reducedMotion) {
      onSetVisibleSteps(model.totalSteps);
      onSetPlaying(false);
      return;
    }
    if (visibleSteps >= model.totalSteps) {
      onSetVisibleSteps(1);
    }
    onSetPlaying(true);
  }, [isPlaying, reducedMotion, visibleSteps, model.totalSteps, onSetVisibleSteps, onSetPlaying]);

  const handleStep = useCallback(() => {
    userPausedRef.current = true;
    onSetPlaying(false);
    const next = visibleSteps >= model.totalSteps ? 1 : visibleSteps + 1;
    onSetVisibleSteps(next);
  }, [visibleSteps, model.totalSteps, onSetPlaying, onSetVisibleSteps]);

  const handleExportPng = useCallback(async () => {
    const presetName = copy.presets[preset]?.name ?? preset;
    const result = await exportArtworkPng({
      model,
      visibleSteps,
      theme: resolvedTheme,
      paletteId,
      caption: `CREATIVE CODING // ${presetName.toUpperCase()} (${visibleSteps}/${model.totalSteps})`,
    });
    if (result.ok) {
      setExportNotice(formatTemplate(copy.actions.exported, { filename: result.filename }));
    } else {
      setExportNotice(copy.actions.exportFailed);
    }
  }, [copy, preset, model, visibleSteps, resolvedTheme, paletteId]);

  const canvasAria = formatTemplate(copy.canvasAria, {
    preset: copy.presets[preset]?.name ?? preset,
    step: visibleSteps,
    total: model.totalSteps,
  });

  return (
    <section
      ref={sectionRef}
      id="creative-coding"
      tabIndex={-1}
      className="teach-section cc-section"
      aria-labelledby="creative-coding-heading"
      data-reveal="editorial"
    >
      <header className="teach-section-head">
        <p className="teach-kicker tabular-nums-mono">{copy.kicker}</p>
        <h2 id="creative-coding-heading" className="teach-section-title">
          {copy.heading}
        </h2>
        <p className="teach-section-lead">{copy.lead}</p>
      </header>

      <div className="cc-workspace">
        <CodePreview
          model={model}
          visibleSteps={visibleSteps}
          isPlaying={isPlaying}
          copy={copy}
        />

        <div className="cc-stage-col">
          <div className="cc-panel-bar">
            <span className="cc-panel-kicker tabular-nums-mono">{copy.liveArtworkHeading}</span>
            <span className="cc-preset-name">{copy.presets[preset]?.name}</span>
          </div>

          <GenerativeCanvas
            model={model}
            visibleSteps={visibleSteps}
            theme={resolvedTheme}
            paletteId={paletteId}
            simplified={simplified}
            ariaLabel={canvasAria}
          />
        </div>
      </div>

      <DrawingControls
        preset={preset}
        params={params}
        paletteId={paletteId}
        speed={speed}
        seeded={seeded}
        isPlaying={isPlaying}
        isComplete={visibleSteps >= model.totalSteps}
        reducedMotion={reducedMotion}
        copy={copy}
        onSelectPreset={onSelectPreset}
        onParamChange={onParamChange}
        onPaletteChange={onPaletteChange}
        onSpeedChange={onSpeedChange}
        onToggleSeeded={onToggleSeeded}
        onTogglePlay={handleTogglePlay}
        onStep={handleStep}
        onReset={onReset}
        onExportPng={handleExportPng}
      />

      {exportNotice && (
        <p className="cc-export-status tabular-nums-mono" role="status" aria-live="polite">
          {exportNotice}
        </p>
      )}
    </section>
  );
}
