import { useId, useMemo, useState } from "react";
import { Aperture, RotateCcw } from "lucide-react";
import { formatTemplate } from "@/content";
import {
  APERTURE_STOPS,
  ASPECT_RATIOS,
  DEFAULT_CAMERA_SETTINGS,
  FOCAL_LENGTHS,
  ISO_STOPS,
  SHUTTER_STOPS,
  evaluateCameraModel,
} from "./exposureModel";

const EXPLORE_MODES = ["manual", "aperture", "shutter", "iso"];
const GUIDE_MODES = ["none", "thirds", "crosshair", "safe"];

/**
 * Interactive Educational Camera Simulator.
 * Demonstrates exposure triangle (aperture, shutter, ISO) and fixed-position
 * focal-length framing across an original multi-depth Hanoi twilight SVG scene.
 */
export default function CameraSimulator({ copy }) {
  const uid = useId();
  const [settings, setSettings] = useState(DEFAULT_CAMERA_SETTINGS);
  const [mode, setMode] = useState("manual");
  const [lastChanged, setLastChanged] = useState("aperture");

  const model = useMemo(() => evaluateCameraModel(settings), [settings]);

  function updateSetting(key, value) {
    setSettings((prev) => ({ ...prev, [key]: value }));
    if (key === "aperture" || key === "shutterId" || key === "iso" || key === "focalLength") {
      setLastChanged(key);
    }
  }

  function handleReset() {
    setSettings(DEFAULT_CAMERA_SETTINGS);
    setMode("manual");
    setLastChanged("aperture");
  }

  const educationalNote = useMemo(() => {
    if (lastChanged === "shutterId" || mode === "shutter") {
      return model.shutterSeconds >= 1 / 60 ? copy.feedback.shutterSlow : copy.feedback.shutterFast;
    }
    if (lastChanged === "iso" || mode === "iso") {
      return model.iso >= 800 ? copy.feedback.isoHigh : copy.feedback.apertureNarrow;
    }
    if (lastChanged === "focalLength") {
      return copy.feedback.focalNote;
    }
    return model.aperture <= 2.8 ? copy.feedback.apertureWide : copy.feedback.apertureNarrow;
  }, [lastChanged, mode, model, copy.feedback]);

  const bgFilterId = `${uid}-bg-blur`;
  const fgFilterId = `${uid}-fg-blur`;
  const motionFilterId = `${uid}-motion-blur`;
  const grainFilterId = `${uid}-iso-grain`;

  const evPrefix = model.evDelta > 0 ? "+" : "";
  const evText = `${evPrefix}${model.evDelta.toFixed(1)} EV`;
  const showAperture = mode === "manual" || mode === "aperture";
  const showShutter = mode === "manual" || mode === "shutter";
  const showIso = mode === "manual" || mode === "iso";

  // Motion trail length scaled proportionally to shutter speed
  const trailLen = Math.round(model.motionStreakPx * 3.1);
  const motionBlurX = Number((model.motionStreakPx * 0.24).toFixed(2));

  return (
    <div className="cam-sim" data-exposure={model.exposureState}>
      {/* Mode selector + educational formula */}
      <div className="cam-sim-top">
        <div className="cam-mode-group" role="group" aria-label={copy.modeLabel}>
          {EXPLORE_MODES.map((m) => (
            <button
              key={m}
              type="button"
              className="cr-chip"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {copy.modes[m]}
            </button>
          ))}
        </div>

        <div className="cam-formula-card">
          <div className="cam-formula-head">
            <Aperture size={15} aria-hidden="true" />
            <span className="tabular-nums-mono">{copy.formulaTitle}</span>
          </div>
          <code className="cam-formula-expr tabular-nums-mono">{copy.formulaExpr}</code>
          <p className="cam-formula-legend">{copy.formulaLegend}</p>
        </div>
      </div>

      {/* Main Split: Optical Viewfinder Stage + Parameter Controls */}
      <div className="cam-grid">
        <div className="cam-stage-col">
          <div
            className="cam-viewport-frame"
            style={{ "--cam-aspect": `${model.aspect.ratio}` }}
          >
            <div
              className="cam-optical-plane"
              style={{
                filter: `brightness(${model.displayBrightness})`,
                transform: `scale(${model.fovScale})`,
              }}
            >
              <svg
                viewBox="0 0 800 450"
                className="cam-scene-svg"
                role="img"
                aria-label={formatTemplate(copy.sceneAria, {
                  aperture: model.aperture,
                  shutter: model.shutterId,
                  iso: model.iso,
                  focal: model.focalLength,
                })}
              >
                <defs>
                  <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#131024" />
                    <stop offset="54%" stopColor="#2c1932" />
                    <stop offset="86%" stopColor="#6a3040" />
                    <stop offset="100%" stopColor="#a85645" />
                  </linearGradient>

                  <linearGradient id={`${uid}-street`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#18131d" />
                    <stop offset="100%" stopColor="#0d0b11" />
                  </linearGradient>

                  <linearGradient id={`${uid}-headlight`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ffcf87" stopOpacity="0" />
                    <stop offset="100%" stopColor="#ffe5ad" stopOpacity="0.95" />
                  </linearGradient>

                  <linearGradient id={`${uid}-taillight`} x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0%" stopColor="#ff4c76" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#ff4c76" stopOpacity="0" />
                  </linearGradient>

                  {/* Depth-of-field background blur (scales with 1 / aperture) */}
                  <filter id={bgFilterId} x="-8%" y="-8%" width="116%" height="116%">
                    <feGaussianBlur stdDeviation={model.bgBlurPx} />
                  </filter>

                  {/* Depth-of-field foreground blur */}
                  <filter id={fgFilterId} x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur stdDeviation={model.fgBlurPx} />
                  </filter>

                  {/* Horizontal shutter motion streak filter for moving subject */}
                  <filter id={motionFilterId} x="-25%" y="-10%" width="150%" height="120%">
                    <feGaussianBlur stdDeviation={`${motionBlurX} 0`} />
                  </filter>

                  {/* Bounded static sensor noise pattern for ISO grain */}
                  <filter id={grainFilterId}>
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.82"
                      numOctaves="2"
                      seed="11"
                      stitchTiles="stitch"
                    />
                    <feColorMatrix type="saturate" values="0" />
                  </filter>
                </defs>

                {/* LAYER 1: Distant Dusk Sky & City Skyline (affected by bgBlurPx) */}
                <g filter={model.bgBlurPx > 0.1 ? `url(#${bgFilterId})` : undefined}>
                  <rect width="800" height="450" fill={`url(#${uid}-sky)`} />

                  {/* Distant architectural silhouette */}
                  <path
                    d="M0 305 L0 218 L52 218 L52 178 L112 178 L112 225 L168 225 L168 152 L228 152 L228 214 L305 214 L305 168 L368 168 L368 232 L456 232 L456 146 L526 146 L526 206 L608 206 L608 164 L682 164 L682 224 L742 224 L742 184 L800 184 L800 305 Z"
                    fill="#1b1424"
                  />

                  {/* Warm glowing twilight windows & bokeh discs */}
                  {[
                    [78, 198, 7, "#ffbe76"],
                    [192, 174, 9, "#ffd79a"],
                    [204, 198, 6, "#ff9f6e"],
                    [332, 186, 10, "#ff7899"],
                    [484, 168, 11, "#ffe0a3"],
                    [502, 192, 7, "#5de4f5"],
                    [636, 184, 9, "#ffbe76"],
                    [654, 206, 8, "#ff688c"],
                    [762, 202, 8, "#ffd79a"],
                    [138, 252, 12, "#ffca7d"],
                    [420, 248, 13, "#ff9d6c"],
                    [574, 246, 11, "#62e3f4"],
                    [712, 250, 12, "#ff698e"],
                  ].map(([cx, cy, r, fill], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={r + model.bgBlurPx * 0.45}
                      fill={fill}
                      opacity={0.72}
                    />
                  ))}
                </g>

                {/* Ground street plane */}
                <rect x="0" y="302" width="800" height="148" fill={`url(#${uid}-street)`} />
                <line x1="0" y1="302" x2="800" y2="302" stroke="#ffbe8944" strokeWidth="1.5" />

                {/* LAYER 2: Focused Midground Architectural Pavilion & Tripod (ALWAYS SHARP 0px) */}
                <g>
                  {/* Pavilion frame */}
                  <rect x="278" y="182" width="244" height="132" rx="4" fill="#1d1826" stroke="#ffbe8966" strokeWidth="1.5" />
                  <rect x="292" y="198" width="108" height="96" fill="#2d1f2e" stroke="#ff9f6e88" strokeWidth="1.2" />
                  <rect x="412" y="198" width="96" height="96" fill="#221d2d" stroke="#5ad8ec66" strokeWidth="1.2" />

                  {/* Warm tungsten interior glow */}
                  <rect x="298" y="204" width="96" height="84" fill="#ff9f58" opacity="0.22" />
                  <line x1="346" y1="204" x2="346" y2="288" stroke="#18121f" strokeWidth="2.5" />
                  <line x1="298" y1="246" x2="394" y2="246" stroke="#18121f" strokeWidth="2.5" />

                  {/* Awning & crisp technical sign */}
                  <polygon points="266,182 534,182 522,162 278,162" fill="#c9365e" />
                  <line x1="278" y1="162" x2="522" y2="162" stroke="#ffd8b0" strokeWidth="1.5" />

                  {/* Acoustic guitar silhouette resting on studio stand (in crisp focus) */}
                  <ellipse cx="458" cy="264" rx="18" ry="22" fill="#c96b3b" stroke="#ffdcb4" strokeWidth="1.2" />
                  <ellipse cx="458" cy="238" rx="13" ry="14" fill="#c96b3b" stroke="#ffdcb4" strokeWidth="1.2" />
                  <circle cx="458" cy="252" r="5" fill="#1a121b" />
                  <rect x="455.5" y="192" width="5" height="44" fill="#e8c39b" />
                  <rect x="453.5" y="184" width="9" height="10" rx="1.5" fill="#2f242c" />

                  {/* Crisp focal plane marker */}
                  <line x1="278" y1="314" x2="522" y2="314" stroke="#ff6c8f88" strokeWidth="1.5" strokeDasharray="4 4" />
                </g>

                {/* LAYER 3: Moving Evening Tram / Cyclist Subject (reacts to shutter speed!) */}
                <g filter={motionBlurX > 0.2 ? `url(#${motionFilterId})` : undefined}>
                  {/* Tail-light streak trailing behind */}
                  {trailLen > 2 && (
                    <rect
                      x={Math.max(40, 218 - trailLen)}
                      y="336"
                      width={trailLen}
                      height="6"
                      rx="3"
                      fill={`url(#${uid}-taillight)`}
                    />
                  )}
                  {/* Headlight streak ahead */}
                  {trailLen > 2 && (
                    <rect
                      x="302"
                      y="334"
                      width={trailLen * 1.15}
                      height="8"
                      rx="4"
                      fill={`url(#${uid}-headlight)`}
                    />
                  )}
                  {/* Stylized sleek evening street vehicle / light-frame coupe */}
                  <path
                    d="M216 344 L222 328 C226 322 238 318 256 318 L274 318 C286 318 296 325 304 334 L306 344 Z"
                    fill="#262034"
                    stroke="#ffbe89aa"
                    strokeWidth="1.4"
                  />
                  <path d="M236 328 L254 322 L276 322 L288 329 Z" fill="#5ce1f455" />
                  <circle cx="236" cy="348" r="10" fill="#100d15" stroke="#dce4f0" strokeWidth="2" />
                  <circle cx="236" cy="348" r="3.5" fill="#ffbe89aa" />
                  <circle cx="286" cy="348" r="10" fill="#100d15" stroke="#dce4f0" strokeWidth="2" />
                  <circle cx="286" cy="348" r="3.5" fill="#ffbe89aa" />
                  <circle cx="303" cy="336" r="4.5" fill="#fff0c2" />
                  <circle cx="218" cy="337" r="4" fill="#ff4c76" />
                </g>

                {/* LAYER 4: Foreground Leaves Framing Corners (affected by fgBlurPx) */}
                <g filter={model.fgBlurPx > 0.1 ? `url(#${fgFilterId})` : undefined}>
                  <path
                    d="M-10 -10 C42 22, 92 14, 134 52 C88 64, 46 82, -10 104 Z"
                    fill="#0e0b14"
                  />
                  <path
                    d="M810 460 C748 418, 694 402, 650 364 C702 350, 756 346, 810 318 Z"
                    fill="#0e0b14"
                  />
                </g>

                {/* LAYER 5: Bounded Procedural ISO Sensor Grain */}
                {model.grainOpacity > 0.005 && (
                  <rect
                    width="800"
                    height="450"
                    filter={`url(#${grainFilterId})`}
                    opacity={model.grainOpacity}
                    style={{ mixBlendMode: "overlay" }}
                  />
                )}
              </svg>
            </div>

            {/* Composition Guide Overlays */}
            {settings.guide === "thirds" && (
              <div className="cam-guide cam-guide--thirds" aria-hidden="true" />
            )}
            {settings.guide === "crosshair" && (
              <div className="cam-guide cam-guide--crosshair" aria-hidden="true" />
            )}
            {settings.guide === "safe" && (
              <div className="cam-guide cam-guide--safe" aria-hidden="true" />
            )}

            {/* Minimal HUD Telemetry Bar */}
            <div className="cam-hud tabular-nums-mono">
              <span>f/{model.aperture}</span>
              <span>{model.shutterId}s</span>
              <span>ISO {model.iso}</span>
              <span>{model.focalLength}mm</span>
              <span>{model.aspect.label}</span>
              <span className="cam-hud-ev" data-state={model.exposureState}>
                {evText}
              </span>
            </div>
          </div>

          {/* Live Readout Strip */}
          <dl className="cam-readout-grid tabular-nums-mono">
            <div>
              <dt>{copy.readout.ev}</dt>
              <dd data-state={model.exposureState}>
                <strong>{evText}</strong> · {copy.readout.states[model.exposureState]}
              </dd>
            </div>
            <div>
              <dt>{copy.readout.dof}</dt>
              <dd>{model.bgBlurPx.toFixed(1)} px</dd>
            </div>
            <div>
              <dt>{copy.readout.motion}</dt>
              <dd>{model.motionStreakPx.toFixed(1)} px</dd>
            </div>
            <div>
              <dt>{copy.readout.grain}</dt>
              <dd>{Math.round(model.grainOpacity * 100)}%</dd>
            </div>
          </dl>

          <p className="cam-edu-note" role="status">
            {educationalNote}
          </p>
        </div>

        {/* Right Column: Discrete Precision Camera Controls */}
        <div className="cam-controls-col">
          {showAperture && (
            <div className="cam-control-block">
              <div className="cam-control-head">
                <span className="cam-control-label">{copy.controls.aperture}</span>
                <strong className="tabular-nums-mono">f/{model.aperture}</strong>
              </div>
              <div className="cam-stop-row" role="group" aria-label={copy.controls.aperture}>
                {APERTURE_STOPS.map((ap) => (
                  <button
                    key={ap}
                    type="button"
                    className="cr-stop-btn tabular-nums-mono"
                    aria-pressed={model.aperture === ap}
                    onClick={() => updateSetting("aperture", ap)}
                  >
                    f/{ap}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showShutter && (
            <div className="cam-control-block">
              <div className="cam-control-head">
                <span className="cam-control-label">{copy.controls.shutter}</span>
                <strong className="tabular-nums-mono">{model.shutterId}s</strong>
              </div>
              <div className="cam-stop-row" role="group" aria-label={copy.controls.shutter}>
                {SHUTTER_STOPS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className="cr-stop-btn tabular-nums-mono"
                    aria-pressed={model.shutterId === st.id}
                    onClick={() => updateSetting("shutterId", st.id)}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showIso && (
            <div className="cam-control-block">
              <div className="cam-control-head">
                <span className="cam-control-label">{copy.controls.iso}</span>
                <strong className="tabular-nums-mono">ISO {model.iso}</strong>
              </div>
              <div className="cam-stop-row" role="group" aria-label={copy.controls.iso}>
                {ISO_STOPS.map((isoVal) => (
                  <button
                    key={isoVal}
                    type="button"
                    className="cr-stop-btn tabular-nums-mono"
                    aria-pressed={model.iso === isoVal}
                    onClick={() => updateSetting("iso", isoVal)}
                  >
                    {isoVal}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="cam-control-block">
            <div className="cam-control-head">
              <span className="cam-control-label">{copy.controls.focalLength}</span>
              <strong className="tabular-nums-mono">{model.focalLength}mm</strong>
            </div>
            <div className="cam-stop-row" role="group" aria-label={copy.controls.focalLength}>
              {FOCAL_LENGTHS.map((fl) => (
                <button
                  key={fl}
                  type="button"
                  className="cr-stop-btn tabular-nums-mono"
                  aria-pressed={model.focalLength === fl}
                  onClick={() => updateSetting("focalLength", fl)}
                >
                  {fl}mm
                </button>
              ))}
            </div>
          </div>

          <div className="cam-control-pair">
            <div className="cam-control-block">
              <span className="cam-control-label">{copy.controls.aspect}</span>
              <div className="cam-stop-row" role="group" aria-label={copy.controls.aspect}>
                {ASPECT_RATIOS.map((ar) => (
                  <button
                    key={ar.id}
                    type="button"
                    className="cr-stop-btn tabular-nums-mono"
                    aria-pressed={model.aspect.id === ar.id}
                    onClick={() => updateSetting("aspectId", ar.id)}
                  >
                    {ar.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="cam-control-block">
              <span className="cam-control-label">{copy.controls.guide}</span>
              <div className="cam-stop-row" role="group" aria-label={copy.controls.guide}>
                {GUIDE_MODES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="cr-stop-btn"
                    aria-pressed={settings.guide === g}
                    onClick={() => updateSetting("guide", g)}
                  >
                    {copy.controls.guides[g]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="cam-actions">
            <button type="button" className="cr-btn cr-btn--ghost cr-btn--sm" onClick={handleReset}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>{copy.controls.reset}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
