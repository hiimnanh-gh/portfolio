import { useState } from "react";
import ParticleViewport from "@/features/particle-sculpture/ParticleViewport";
import CapabilitySelector from "./CapabilitySelector";

export default function SkillScope({ groups, sculptureCopy, disciplineGroupAria }) {
  const [mode, setMode] = useState(0);
  const [highlightTech, setHighlightTech] = useState(-1);

  const activeGroup = groups[mode] ?? groups[0];

  return (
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
  );
}
