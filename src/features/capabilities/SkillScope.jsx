import { useMemo, useState } from "react";
import ParticleViewport from "@/features/particle-sculpture/ParticleViewport";
import CapabilitySelector from "./CapabilitySelector";

export default function SkillScope({
  groups,
  skillCategories = [],
  sculptureCopy,
  disciplineGroupAria,
  contextCopy,
}) {
  const [mode, setMode] = useState(0);
  const [highlightTech, setHighlightTech] = useState(-1);

  const activeGroup = groups[mode] ?? groups[0];
  const activeTechName =
    highlightTech >= 0 ? activeGroup?.skills?.[highlightTech] ?? null : null;

  const linkedCategories = useMemo(() => {
    const ids = activeGroup?.skillCategoryIds ?? [];
    if (!ids.length) return [];
    return skillCategories.filter((cat) => ids.includes(cat.id));
  }, [activeGroup, skillCategories]);

  return (
    <div className="cap-scope-wrap">
      <div className="cap-scope">
        <div className="cap-stage-col">
          <ParticleViewport
            copy={sculptureCopy}
            mode={mode}
            highlightTech={highlightTech}
            activeGroupTitle={activeGroup?.title ?? ""}
          />
        </div>

        <div className="cap-selector-col">
          <CapabilitySelector
            groupAria={disciplineGroupAria}
            groups={groups}
            activeMode={mode}
            highlightTech={highlightTech}
            onSelectMode={setMode}
            onHighlightTech={setHighlightTech}
          />
        </div>
      </div>

      {/* Contextual verified skill readout for the active capability group (no fake percentages) */}
      {activeGroup && contextCopy && (
        <div
          className="cap-context-strip"
          aria-live="polite"
          aria-atomic="false"
        >
          <div className="cap-context-head">
            <span className="cap-context-kicker tabular-nums-mono">
              {String(mode + 1).padStart(2, "0")} / {activeGroup.title}
            </span>
            {activeTechName ? (
              <span className="cap-context-active-tech tabular-nums-mono">
                {contextCopy.highlightedPrefix}: <strong>{activeTechName}</strong>
              </span>
            ) : (
              <span className="cap-context-hint tabular-nums-mono">
                {contextCopy.selectHint}
              </span>
            )}
          </div>

          {linkedCategories.length > 0 && (
            <div className="cap-context-tiers">
              {linkedCategories.map((cat) => (
                <div key={cat.id} className="cap-context-cat">
                  <span className="cap-context-cat-title tabular-nums-mono">
                    {cat.title}
                  </span>
                  <div className="cap-context-tier-rows">
                    {cat.tiers.map((tier) => (
                      <div key={tier.level} className="cap-context-tier-row">
                        <span className="cap-context-tier-label tabular-nums-mono">
                          {tier.label}:
                        </span>
                        <span className="cap-context-tier-items">
                          {tier.items.join(" · ")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
