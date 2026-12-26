import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Minimize2,
  Palette,
  RotateCcw,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import LiveDemoEmbed from "@/features/projects/LiveDemoEmbed";

const SAMPLE_JSON =
  '{"app":"DevTools Suite","mode":"client-side","tools":["JSON","Gradient","SVG","JWT"]}';
const INVALID_JSON = '{"app":"DevTools Suite","valid":tru}';
const MAX_JSON_CHARS = 1800;

function hexToRgb(hex) {
  const clean = String(hex || "").replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "rgb(53, 229, 245)";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Multi-Utility Local Developer Workspace + Preserved Opt-In LiveDemoEmbed.
 * - Tab 1: Safe native JSON formatter/validator (zero eval, zero network)
 * - Tab 2: Live CSS Gradient & Hex->RGB converter (verified devtools-suite utility)
 * - Opt-in external LiveDemoEmbed stays strictly 0 iframes on load, 1 on start, 1 in fullscreen, 0 on close
 */
export default function DevToolsExperience({
  copy,
  demoUrl,
  projectTitle,
  liveDemoCopy,
  liveDemoHeading,
}) {
  const [activeTool, setActiveTool] = useState("json"); // json | gradient

  // JSON tool state
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [jsonMode, setJsonMode] = useState("pretty");
  const [copiedKey, setCopiedKey] = useState("");

  // Gradient / Color tool state
  const [colorA, setColorA] = useState("#35e5f5");
  const [colorB, setColorB] = useState("#ff3564");
  const [angle, setAngle] = useState(135);

  const copyTimerRef = useRef(null);
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const parsedJson = useMemo(() => {
    const trimmed = jsonInput.trim();
    if (!trimmed) return { ok: false, output: "", error: copy.emptyError };
    try {
      const value = JSON.parse(trimmed);
      return {
        ok: true,
        output: jsonMode === "pretty" ? JSON.stringify(value, null, 2) : JSON.stringify(value),
        error: null,
      };
    } catch (err) {
      return {
        ok: false,
        output: "",
        error: err instanceof Error ? err.message : copy.invalidError,
      };
    }
  }, [jsonInput, jsonMode, copy.emptyError, copy.invalidError]);

  const gradientCss = `linear-gradient(${angle}deg, ${colorA}, ${colorB})`;

  const copyText = useCallback(async (text, key) => {
    if (!text) return;
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Clipboard API fallback safely ignored
    }
    setCopiedKey(key);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedKey(""), 1600);
  }, []);

  return (
    <div className="cs-devtools-stack">
      <div className="cs-exp cs-exp--devtools" data-tool={activeTool}>
        <div className="cs-exp-bar">
          <span className="cs-exp-badge tabular-nums-mono">
            <i aria-hidden="true" />
            {copy.localBanner}
          </span>

          <div className="cs-role-switcher" role="tablist" aria-label={copy.toolSwitchAria}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTool === "json"}
              className="cs-role-btn tabular-nums-mono"
              onClick={() => setActiveTool("json")}
            >
              <Code2 size={13} aria-hidden="true" />
              <strong>{copy.jsonTabLabel}</strong>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTool === "gradient"}
              className="cs-role-btn tabular-nums-mono"
              onClick={() => setActiveTool("gradient")}
            >
              <Palette size={13} aria-hidden="true" />
              <strong>{copy.gradientTabLabel}</strong>
            </button>
          </div>
        </div>

        {activeTool === "json" ? (
          <div className="cs-dt-panel" role="tabpanel">
            <div className="cs-dt-grid">
              <div className="cs-dt-col">
                <div className="cs-dt-head tabular-nums-mono">
                  <label htmlFor="cs-dt-json-input">{copy.inputLabel}</label>
                  <span>
                    {jsonInput.length}/{MAX_JSON_CHARS}
                  </span>
                </div>
                <textarea
                  id="cs-dt-json-input"
                  className="cs-dt-textarea tabular-nums-mono"
                  value={jsonInput}
                  maxLength={MAX_JSON_CHARS}
                  spellCheck={false}
                  rows={8}
                  aria-invalid={!parsedJson.ok}
                  onChange={(e) => setJsonInput(e.target.value.slice(0, MAX_JSON_CHARS))}
                />
              </div>

              <div className="cs-dt-col cs-dt-col--out">
                <div className="cs-dt-head tabular-nums-mono">
                  <span>{copy.outputLabel}</span>
                  <span className="cs-dt-pill" data-ok={parsedJson.ok ? "true" : "false"}>
                    {parsedJson.ok ? copy.validLabel : copy.invalidLabel}
                  </span>
                </div>

                {parsedJson.ok ? (
                  <pre className="cs-dt-pre tabular-nums-mono" aria-live="polite">
                    {parsedJson.output.split("\n").map((line, idx) => (
                      <span key={idx} className="cs-dt-line">
                        <em aria-hidden="true">{String(idx + 1).padStart(2, "0")}</em>
                        <code>{line}</code>
                      </span>
                    ))}
                  </pre>
                ) : (
                  <div className="cs-dt-err tabular-nums-mono" role="status" aria-live="polite">
                    <TriangleAlert size={16} aria-hidden="true" />
                    <div>
                      <strong>{copy.invalidTitle}</strong>
                      <p>{parsedJson.error}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="cs-exp-footer">
              <div className="cs-exp-controls">
                <button
                  type="button"
                  className="cs-ctrl-btn cs-ctrl-btn--primary"
                  onClick={() => {
                    setJsonMode("pretty");
                    try {
                      setJsonInput(JSON.stringify(JSON.parse(jsonInput.trim()), null, 2));
                    } catch {
                      // validation panel displays message
                    }
                  }}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  <span>{copy.formatBtn}</span>
                </button>
                <button
                  type="button"
                  className="cs-ctrl-btn"
                  onClick={() => {
                    setJsonMode("minified");
                    try {
                      setJsonInput(JSON.stringify(JSON.parse(jsonInput.trim())));
                    } catch {
                      // validation panel displays message
                    }
                  }}
                >
                  <Minimize2 size={14} aria-hidden="true" />
                  <span>{copy.minifyBtn}</span>
                </button>
                <button
                  type="button"
                  className="cs-ctrl-btn"
                  onClick={() => setJsonInput(INVALID_JSON)}
                >
                  <TriangleAlert size={14} aria-hidden="true" />
                  <span>{copy.invalidBtn}</span>
                </button>
              </div>

              <div className="cs-exp-controls">
                <button
                  type="button"
                  className="cs-ctrl-btn"
                  disabled={!parsedJson.ok}
                  onClick={() => copyText(parsedJson.output, "json")}
                >
                  {copiedKey === "json" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copiedKey === "json" ? copy.copiedBtn : copy.copyBtn}</span>
                </button>
                <button
                  type="button"
                  className="cs-ctrl-btn"
                  aria-label={copy.resetBtn}
                  onClick={() => {
                    setJsonInput(SAMPLE_JSON);
                    setJsonMode("pretty");
                  }}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="cs-grad-panel" role="tabpanel">
            <div
              className="cs-grad-swatch"
              style={{ background: gradientCss }}
              aria-hidden="true"
            >
              <span className="tabular-nums-mono">{gradientCss}</span>
            </div>

            <div className="cs-grad-controls">
              <label className="cs-color-field tabular-nums-mono">
                <span>{copy.colorStartLabel}</span>
                <div>
                  <input
                    type="color"
                    value={colorA}
                    onChange={(e) => setColorA(e.target.value)}
                  />
                  <code>{colorA.toUpperCase()}</code>
                  <small>{hexToRgb(colorA)}</small>
                </div>
              </label>

              <label className="cs-color-field tabular-nums-mono">
                <span>{copy.colorEndLabel}</span>
                <div>
                  <input
                    type="color"
                    value={colorB}
                    onChange={(e) => setColorB(e.target.value)}
                  />
                  <code>{colorB.toUpperCase()}</code>
                  <small>{hexToRgb(colorB)}</small>
                </div>
              </label>

              <label className="cs-slider-label tabular-nums-mono">
                <span>{copy.angleLabel}: {angle}°</span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={15}
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                />
              </label>

              <div className="cs-exp-controls">
                <button
                  type="button"
                  className="cs-ctrl-btn cs-ctrl-btn--primary"
                  onClick={() => copyText(`background: ${gradientCss};`, "css")}
                >
                  {copiedKey === "css" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copiedKey === "css" ? copy.copiedBtn : copy.copyCssBtn}</span>
                </button>
                <button
                  type="button"
                  className="cs-ctrl-btn"
                  onClick={() => {
                    setColorA("#35e5f5");
                    setColorB("#ff3564");
                    setAngle(135);
                  }}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{copy.resetBtn}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preserved Opt-In Actual Live Application (0 -> 1 -> 1 -> 0 iframe lifecycle) */}
      {demoUrl && (
        <div className="cs-live-embed-block">
          <div className="cs-live-embed-head">
            <h3 className="cs-live-embed-title">{liveDemoHeading}</h3>
            <p className="cs-live-embed-note">{copy.liveEmbedNote}</p>
          </div>
          <LiveDemoEmbed
            key="devtools-suite"
            url={demoUrl}
            title={projectTitle}
            copy={liveDemoCopy}
          />
        </div>
      )}
    </div>
  );
}
