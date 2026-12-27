import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Connected 6-stage learning progression with selectable rail nodes and one focused
 * editorial viewer — avoids six oversized identical cards while remaining scannable.
 */
export default function LearningRoadmap({ copy, onTryLab }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stages = copy.stages ?? [];
  const activeStage = stages[activeIndex] ?? stages[0];
  const progressRatio = stages.length > 1 ? activeIndex / (stages.length - 1) : 1;

  if (!activeStage) return null;

  return (
    <div className="rm-block">
      <div
        className="rm-rail-shell"
        style={{ "--rm-progress": `${Math.round(progressRatio * 100)}%` }}
      >
        <div className="rm-rail-track" aria-hidden="true">
          <span className="rm-rail-fill" />
        </div>

        <div className="rm-nodes" role="group" aria-label={copy.stageNavAria}>
          {stages.map((stage, idx) => {
            const selected = idx === activeIndex;
            const passed = idx < activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                className="rm-node-btn"
                aria-pressed={selected}
                data-state={selected ? "active" : passed ? "passed" : "upcoming"}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="rm-node-code tabular-nums-mono">{stage.code}</span>
                <span className="rm-node-title">{stage.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <article className="rm-stage-card" aria-live="polite">
        <div className="rm-stage-head">
          <span className="rm-stage-code tabular-nums-mono">
            {activeStage.code} / 0{stages.length}
          </span>
          <h3 className="rm-stage-title">{activeStage.title}</h3>
        </div>

        <dl className="rm-stage-details">
          <div>
            <dt className="tabular-nums-mono">{copy.exploreLabel}</dt>
            <dd>{activeStage.explore}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{copy.conceptLabel}</dt>
            <dd>{activeStage.concept}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{copy.projectLabel}</dt>
            <dd>{activeStage.project}</dd>
          </div>
        </dl>

        <div className="rm-stage-foot">
          <p className="rm-disclaimer">{copy.disclaimer}</p>
          <button
            type="button"
            className="teach-btn teach-btn--outline teach-btn--compact"
            onClick={() => onTryLab?.(activeStage.labTab)}
          >
            <span>{copy.tryInLab}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}
