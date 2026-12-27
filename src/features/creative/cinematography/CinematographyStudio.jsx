import { useId, useMemo, useState } from "react";
import { Compass, Film, Lightbulb, RotateCcw } from "lucide-react";
import {
  CINEMA_FRAMINGS,
  cloneLightingPreset,
  evaluateLightingContributions,
} from "./lightingModel";
import LightingScene from "./LightingScene";
import LightingDiagram from "./LightingDiagram";
import ColorGrading from "./ColorGrading";

const PRESET_IDS = ["natural", "goldenHour", "studio", "noir", "neon"];
const LIGHT_IDS = ["key", "fill", "back"];
const ACCENT_IDS = ["tungsten", "cyan", "rose", "violet"];

export default function CinematographyStudio({ copy, filmProfile, sinceLabel, rooftopAlt }) {
  const uid = useId();
  const [lighting, setLighting] = useState(() => cloneLightingPreset("goldenHour"));
  const [activeLight, setActiveLight] = useState("key");
  const [framingId, setFramingId] = useState("2.39:1");
  const [viewMode, setViewMode] = useState("camera"); // "camera" | "diagram"

  const lightingEval = useMemo(() => evaluateLightingContributions(lighting), [lighting]);
  const framing = useMemo(
    () => CINEMA_FRAMINGS.find((f) => f.id === framingId) ?? CINEMA_FRAMINGS[0],
    [framingId]
  );

  function applyPreset(presetId) {
    setLighting(cloneLightingPreset(presetId));
  }

  function updateLight(lightId, patch) {
    setLighting((prev) => ({
      ...prev,
      presetId: "custom",
      [lightId]: {
        ...prev[lightId],
        ...patch,
      },
    }));
  }

  function handleResetLights() {
    setLighting(cloneLightingPreset("goldenHour"));
    setFramingId("2.39:1");
    setActiveLight("key");
  }

  const currentLightData = lightingEval.state[activeLight];
  const presetDisplay = copy.presets[lighting.presetId] ?? "Custom";

  return (
    <section
      id="cinematography-studio"
      tabIndex={-1}
      className="cr-section cr-cine-section"
      aria-labelledby="cinematography-studio-heading"
      data-reveal="editorial"
    >
      <header className="cr-section-head">
        <div>
          <p className="cr-kicker tabular-nums-mono">
            {copy.kicker} · {sinceLabel}
          </p>
          <h2 id="cinematography-studio-heading" className="cr-section-title">
            {copy.heading}
          </h2>
          <p className="cr-section-lead">{copy.lead}</p>
        </div>

        <dl className="cr-meta-strip">
          <div>
            <dt className="tabular-nums-mono">{copy.presetsLabel}</dt>
            <dd>{filmProfile.roles.join(" · ")}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{copy.framingLabel}</dt>
            <dd>{filmProfile.tools.join(" · ")}</dd>
          </div>
        </dl>
      </header>

      {/* Three-Point Lighting Studio Console */}
      <div className="cine-console">
        <div className="cine-top-bar">
          <div className="cine-presets" role="group" aria-label={copy.presetsLabel}>
            {PRESET_IDS.map((pid) => (
              <button
                key={pid}
                type="button"
                className="cr-chip"
                aria-pressed={lighting.presetId === pid}
                onClick={() => applyPreset(pid)}
              >
                {copy.presets[pid]}
              </button>
            ))}
          </div>

          <div className="cine-right-bars">
            <div className="cine-view-switch" role="group" aria-label={copy.viewLabel}>
              <button
                type="button"
                className="cr-chip"
                aria-pressed={viewMode === "camera"}
                onClick={() => setViewMode("camera")}
              >
                <Film size={14} aria-hidden="true" />
                <span>{copy.views.camera}</span>
              </button>
              <button
                type="button"
                className="cr-chip"
                aria-pressed={viewMode === "diagram"}
                onClick={() => setViewMode("diagram")}
              >
                <Compass size={14} aria-hidden="true" />
                <span>{copy.views.diagram}</span>
              </button>
            </div>

            <div className="cine-framing-switch" role="group" aria-label={copy.framingLabel}>
              {CINEMA_FRAMINGS.map((fr) => (
                <button
                  key={fr.id}
                  type="button"
                  className="cr-stop-btn tabular-nums-mono"
                  aria-pressed={framingId === fr.id}
                  onClick={() => setFramingId(fr.id)}
                >
                  {fr.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="cine-studio-grid">
          {/* Primary Viewport (switches between Camera View & Interactive Overhead Diagram) */}
          <div className="cine-viewport-col">
            {viewMode === "camera" ? (
              <LightingScene
                lightingEval={lightingEval}
                framing={framing}
                presetName={presetDisplay}
                sceneAriaTemplate={copy.sceneAria}
                simNotice={copy.simNotice}
              />
            ) : (
              <LightingDiagram
                copy={copy.diagram}
                lightingEval={lightingEval}
                activeLight={activeLight}
                onSelectLight={setActiveLight}
              />
            )}
          </div>

          {/* Right Column: Three-Point Light Inspector + Compact Mini-Diagram when in Camera View */}
          <div className="cine-controls-col">
            <div className="cine-light-tabs" role="tablist" aria-label={copy.presetsLabel}>
              {LIGHT_IDS.map((lid) => {
                const ltState = lightingEval.state[lid];
                return (
                  <button
                    key={lid}
                    type="button"
                    role="tab"
                    aria-selected={activeLight === lid}
                    className="cine-light-tab"
                    onClick={() => setActiveLight(lid)}
                  >
                    <Lightbulb size={15} aria-hidden="true" />
                    <span>{copy.diagram[lid]}</span>
                    <span
                      className="cine-light-pill tabular-nums-mono"
                      data-on={ltState.enabled ? "true" : "false"}
                    >
                      {ltState.enabled ? `${ltState.intensity}%` : "OFF"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="cine-light-detail">
              <div className="cine-light-title-row">
                <div>
                  <h4>{copy.lights[activeLight].name}</h4>
                  <p>{copy.lights[activeLight].role}</p>
                </div>
                <button
                  type="button"
                  className="cr-chip"
                  aria-pressed={currentLightData.enabled}
                  onClick={() =>
                    updateLight(activeLight, { enabled: !currentLightData.enabled })
                  }
                >
                  {copy.controls.enabled}: {currentLightData.enabled ? "ON" : "OFF"}
                </button>
              </div>

              <div className="cine-slider-row">
                <div className="cine-slider-head">
                  <label htmlFor={`${uid}-intensity`}>{copy.controls.intensity}</label>
                  <strong className="tabular-nums-mono">{currentLightData.intensity}%</strong>
                </div>
                <input
                  id={`${uid}-intensity`}
                  type="range"
                  min={0}
                  max={100}
                  step={2}
                  value={currentLightData.intensity}
                  disabled={!currentLightData.enabled}
                  onChange={(e) => updateLight(activeLight, { intensity: Number(e.target.value) })}
                  className="cr-range"
                />
              </div>

              {activeLight === "key" && (
                <>
                  <div className="cine-slider-row">
                    <div className="cine-slider-head">
                      <label htmlFor={`${uid}-angle`}>{copy.controls.angle}</label>
                      <strong className="tabular-nums-mono">
                        {currentLightData.angleDeg > 0
                          ? `+${currentLightData.angleDeg}°`
                          : `${currentLightData.angleDeg}°`}
                      </strong>
                    </div>
                    <input
                      id={`${uid}-angle`}
                      type="range"
                      min={-75}
                      max={75}
                      step={3}
                      value={currentLightData.angleDeg}
                      disabled={!currentLightData.enabled}
                      onChange={(e) => updateLight("key", { angleDeg: Number(e.target.value) })}
                      className="cr-range"
                    />
                  </div>

                  <div className="cine-slider-row">
                    <div className="cine-slider-head">
                      <label htmlFor={`${uid}-temp`}>{copy.controls.tempK}</label>
                      <strong className="tabular-nums-mono">{currentLightData.tempK}K</strong>
                    </div>
                    <input
                      id={`${uid}-temp`}
                      type="range"
                      min={2800}
                      max={6500}
                      step={100}
                      value={currentLightData.tempK}
                      disabled={!currentLightData.enabled}
                      onChange={(e) => updateLight("key", { tempK: Number(e.target.value) })}
                      className="cr-range"
                    />
                  </div>
                </>
              )}

              {activeLight === "back" && (
                <div className="cine-accent-block">
                  <span className="cam-control-label">{copy.controls.rimAccent}</span>
                  <div className="cine-accent-row" role="group" aria-label={copy.controls.rimAccent}>
                    {ACCENT_IDS.map((aid) => (
                      <button
                        key={aid}
                        type="button"
                        className="cr-chip"
                        aria-pressed={currentLightData.accent === aid}
                        disabled={!currentLightData.enabled}
                        onClick={() => updateLight("back", { accent: aid })}
                      >
                        {copy.controls.accents[aid]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="cine-controls-foot">
                <span className="tabular-nums-mono">
                  {copy.diagram.ratioLabel}: <strong>{lightingEval.contrastRatioLabel}</strong>
                </span>
                <button
                  type="button"
                  className="cr-btn cr-btn--ghost cr-btn--sm"
                  onClick={handleResetLights}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{copy.controls.reset}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Before / After Color Grading Studio */}
      <ColorGrading copy={copy.grading} alt={rooftopAlt} />
    </section>
  );
}
