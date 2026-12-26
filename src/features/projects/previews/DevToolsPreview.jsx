import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Minimize2, RotateCcw, Sparkles, TriangleAlert } from "lucide-react";

const SAMPLE_MINIFIED =
  '{"name":"Nguyen Anh","role":"Developer","skills":["React","Java"]}';
const SAMPLE_INVALID = '{"name":"Nguyen Anh","role":Developer}';
const MAX_CHARS = 1800;

/**
 * Interactive local JSON formatter & validator miniature workspace for DevTools Suite.
 * - Uses native JSON.parse / JSON.stringify only (zero eval, zero network, zero iframes)
 * - Caps input size safely and displays graceful validation errors on malformed JSON
 */
export default function DevToolsPreview({ copy }) {
  const [input, setInput] = useState(SAMPLE_MINIFIED);
  const [mode, setMode] = useState("pretty"); // pretty | minified
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const parsed = useMemo(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      return { ok: false, output: "", error: copy.emptyError };
    }
    try {
      const value = JSON.parse(trimmed);
      const formatted =
        mode === "pretty" ? JSON.stringify(value, null, 2) : JSON.stringify(value);
      return { ok: true, output: formatted, error: null };
    } catch (err) {
      return {
        ok: false,
        output: "",
        error: err instanceof Error ? err.message : copy.invalidError,
      };
    }
  }, [input, mode, copy.emptyError, copy.invalidError]);

  const handleFormat = useCallback(() => {
    setMode("pretty");
    try {
      const val = JSON.parse(input.trim());
      setInput(JSON.stringify(val, null, 2));
    } catch {
      // Error state is already shown cleanly in output panel
    }
  }, [input]);

  const handleMinify = useCallback(() => {
    setMode("minified");
    try {
      const val = JSON.parse(input.trim());
      setInput(JSON.stringify(val));
    } catch {
      // Error state is already shown cleanly in output panel
    }
  }, [input]);

  const handleTestInvalid = useCallback(() => {
    setInput(SAMPLE_INVALID);
  }, []);

  const handleReset = useCallback(() => {
    setInput(SAMPLE_MINIFIED);
    setMode("pretty");
  }, []);

  const handleCopy = useCallback(async () => {
    if (!parsed.ok || !parsed.output) return;
    try {
      await navigator.clipboard?.writeText(parsed.output);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts; still show feedback safely
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1600);
  }, [parsed.ok, parsed.output]);

  const outputLines = useMemo(
    () => (parsed.ok ? parsed.output.split("\n") : []),
    [parsed.ok, parsed.output]
  );

  return (
    <div className="sc-demo sc-demo--devtools" data-valid={parsed.ok ? "true" : "false"}>
      <div className="sc-demo-bar">
        <span className="sc-demo-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBadge}
        </span>
        <span className="sc-dt-meta tabular-nums-mono">
          {copy.localOnlyTag}
        </span>
      </div>

      {/* Split Browser Utility Workspace */}
      <div className="sc-dt-workspace">
        <div className="sc-dt-pane">
          <div className="sc-dt-pane-head tabular-nums-mono">
            <label htmlFor="sc-devtools-input">{copy.inputLabel}</label>
            <span>{input.length}/{MAX_CHARS}</span>
          </div>
          <textarea
            id="sc-devtools-input"
            className="sc-dt-textarea tabular-nums-mono"
            value={input}
            maxLength={MAX_CHARS}
            spellCheck={false}
            rows={7}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
            aria-invalid={!parsed.ok}
          />
        </div>

        <div className="sc-dt-pane sc-dt-pane--out">
          <div className="sc-dt-pane-head tabular-nums-mono">
            <span>{copy.outputLabel}</span>
            <span className="sc-dt-status-pill" data-ok={parsed.ok ? "true" : "false"}>
              {parsed.ok ? copy.validLabel : copy.invalidLabel}
            </span>
          </div>

          {parsed.ok ? (
            <pre className="sc-dt-output tabular-nums-mono" aria-live="polite">
              {outputLines.map((line, idx) => (
                <span key={idx} className="sc-dt-line">
                  <em aria-hidden="true">{String(idx + 1).padStart(2, "0")}</em>
                  <code>{line}</code>
                </span>
              ))}
            </pre>
          ) : (
            <div className="sc-dt-error tabular-nums-mono" role="status" aria-live="polite">
              <TriangleAlert size={16} aria-hidden="true" />
              <div>
                <strong>{copy.invalidTitle}</strong>
                <p>{parsed.error}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="sc-demo-footer sc-demo-footer--wrap">
        <div className="sc-demo-controls">
          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--primary"
            onClick={handleFormat}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>{copy.formatBtn}</span>
          </button>

          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--ghost"
            onClick={handleMinify}
          >
            <Minimize2 size={14} aria-hidden="true" />
            <span>{copy.minifyBtn}</span>
          </button>

          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--ghost"
            onClick={handleTestInvalid}
          >
            <TriangleAlert size={14} aria-hidden="true" />
            <span>{copy.testInvalidBtn}</span>
          </button>
        </div>

        <div className="sc-demo-controls">
          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--ghost"
            disabled={!parsed.ok}
            onClick={handleCopy}
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? copy.copiedBtn : copy.copyBtn}</span>
          </button>

          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--ghost"
            aria-label={copy.resetBtn}
            onClick={handleReset}
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
