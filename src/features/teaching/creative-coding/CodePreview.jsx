import { buildPseudocode } from "./drawingAlgorithms";
import { formatTemplate } from "@/content";

/**
 * Displays synchronized, safely generated educational pseudocode with
 * active-line highlighting, step counter, instruction explanation and central formula.
 */
export default function CodePreview({ model, visibleSteps, isPlaying, copy }) {
  const { lines, activeLine } = buildPseudocode(model, visibleSteps, isPlaying);
  const activeLineId = lines[activeLine]?.id ?? "init";
  const presetCopy = copy.presets[model.preset];
  const noteText = copy.lineNotes[activeLineId] ?? "";

  const angleModeNote =
    model.preset === "flower"
      ? model.params.fullCircle
        ? formatTemplate(presetCopy.closedCircleNote, {
            n: model.params.repetitions,
            angle: model.params.angle,
          })
        : presetCopy.customAngleNote
      : null;

  return (
    <div className="cc-code-panel">
      <div className="cc-panel-bar">
        <div className="cc-panel-bar-left">
          <span className="cc-panel-kicker tabular-nums-mono">{copy.programHeading}</span>
          <span className="cc-code-badge tabular-nums-mono">{copy.pseudocodeBadge}</span>
        </div>
        <span className="cc-step-pill tabular-nums-mono" aria-live={isPlaying ? "off" : "polite"}>
          {formatTemplate(copy.stepStatus, {
            step: visibleSteps,
            total: model.totalSteps,
          })}
        </span>
      </div>

      <pre className="cc-code-pre tabular-nums-mono" aria-label={copy.programHeading}>
        <code>
          {lines.map((line, index) => (
            <span
              key={line.id}
              className="cc-code-line"
              data-active={index === activeLine ? "true" : "false"}
            >
              <span className="cc-code-ln" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="cc-code-text">{line.text}</span>
            </span>
          ))}
        </code>
      </pre>

      <div className="cc-code-explain">
        <p className="cc-code-note">{noteText}</p>
        {angleModeNote && <p className="cc-code-subnote">{angleModeNote}</p>}
      </div>

      <div className="cc-equation-box">
        <div className="cc-equation-concept tabular-nums-mono">{presetCopy.concept}</div>
        <div className="cc-equation-math">{presetCopy.equation}</div>
        <p className="cc-equation-legend">{presetCopy.equationNote}</p>
      </div>
    </div>
  );
}
