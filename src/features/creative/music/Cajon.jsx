import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { formatTemplate } from "@/content";
import { CAJON_ZONES } from "./audio/noteFrequencies";

const STEP_COUNT = 8;

function createEmptyGrid() {
  return {
    bass: Array(STEP_COUNT).fill(false),
    tone: Array(STEP_COUNT).fill(false),
    slap: Array(STEP_COUNT).fill(false),
  };
}

// Simple original educational 4/4 rock/ballad pulse (never preloaded automatically)
function createBasicGroove() {
  return {
    bass: [true, false, false, false, true, false, false, false],
    tone: [false, false, false, true, false, false, true, false],
    slap: [false, false, true, false, false, false, true, false],
  };
}

export default function Cajon({ copy, onStrike, getCurrentTime, isVisible }) {
  const uid = useId();
  const [grid, setGrid] = useState(createEmptyGrid);
  const [tempo, setTempo] = useState(96);
  const [playing, setPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [activeZone, setActiveZone] = useState(null);

  const pulseTimerRef = useRef(0);
  const seqTimerRef = useRef(0);
  const gridRef = useRef(grid);
  const tempoRef = useRef(tempo);

  useEffect(() => {
    gridRef.current = grid;
  }, [grid]);
  useEffect(() => {
    tempoRef.current = tempo;
  }, [tempo]);

  const strikeZone = useCallback(
    (zoneId, scheduledTime = null) => {
      const z = CAJON_ZONES.find((item) => item.id === zoneId) ?? CAJON_ZONES[0];
      onStrike(zoneId, z.freq, scheduledTime);
      setActiveZone(zoneId);
      window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = window.setTimeout(() => setActiveZone(null), 150);
    },
    [onStrike]
  );

  // Cleanly stop rhythm sequencer when paused, offscreen, tab hidden, or unmounted
  useEffect(() => {
    if (!playing || !isVisible) {
      window.clearInterval(seqTimerRef.current);
      return undefined;
    }

    let stepCursor = 0;

    function tickStep() {
      if (document.hidden) {
        setPlaying(false);
        setCurrentStep(-1);
        return;
      }
      const stepIdx = stepCursor % STEP_COUNT;
      stepCursor += 1;
      setCurrentStep(stepIdx);

      const nowAudio = getCurrentTime?.() ?? null;
      const g = gridRef.current;
      for (const z of CAJON_ZONES) {
        if (g[z.id][stepIdx]) {
          strikeZone(z.id, nowAudio ? nowAudio + 0.015 : null);
        }
      }
    }

    tickStep();
    const eighthNoteMs = Math.round((60 / tempoRef.current / 2) * 1000);
    seqTimerRef.current = window.setInterval(tickStep, eighthNoteMs);

    function onVis() {
      if (document.hidden) {
        setPlaying(false);
        setCurrentStep(-1);
      }
    }
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.clearInterval(seqTimerRef.current);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [playing, isVisible, tempo, strikeZone, getCurrentTime]);

  useEffect(() => {
    return () => {
      window.clearTimeout(pulseTimerRef.current);
      window.clearInterval(seqTimerRef.current);
    };
  }, []);

  function toggleCell(zoneId, stepIdx) {
    setGrid((prev) => ({
      ...prev,
      [zoneId]: prev[zoneId].map((val, i) => (i === stepIdx ? !val : val)),
    }));
  }

  function handleClear() {
    setPlaying(false);
    setCurrentStep(-1);
    setGrid(createEmptyGrid());
  }

  function handleLoadBasic() {
    setGrid(createBasicGroove());
  }

  return (
    <div
      className="cr-cajon-wrap"
      data-ui-silent
      role="group"
      aria-label={copy.aria}
      onKeyDown={(e) => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        const tag = e.target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        const key = e.key.toLowerCase();
        if (key === "z") {
          e.preventDefault();
          strikeZone("bass");
        } else if (key === "x") {
          e.preventDefault();
          strikeZone("tone");
        } else if (key === "c") {
          e.preventDefault();
          strikeZone("slap");
        }
      }}
    >
      {/* Left: Tactile Wooden Cajon Surface */}
      <div className="cr-cajon-box">
        {CAJON_ZONES.map((z) => {
          const zCopy = copy.zones[z.id];
          return (
            <button
              key={z.id}
              type="button"
              className="cr-cajon-pad"
              data-zone={z.id}
              data-struck={activeZone === z.id ? "true" : "false"}
              onPointerDown={() => strikeZone(z.id)}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                  e.preventDefault();
                  strikeZone(z.id);
                }
              }}
            >
              <span className="cr-cajon-title">{zCopy.title}</span>
              <span className="cr-cajon-sub">{zCopy.subtitle}</span>
              <span className="cr-cajon-key tabular-nums-mono">{zCopy.shortcut}</span>
            </button>
          );
        })}
      </div>

      {/* Right: Optional 8-Step User-Controlled Rhythm Sequencer */}
      <div className="cr-seq-panel">
        <div className="cr-seq-head">
          <h4 className="cr-subhead tabular-nums-mono">{copy.sequencerHeading}</h4>
          <div className="cr-seq-tempo">
            <label htmlFor={`${uid}-bpm`} className="tabular-nums-mono">
              {copy.tempoLabel}: <strong>{tempo}</strong>
            </label>
            <input
              id={`${uid}-bpm`}
              type="range"
              min={70}
              max={140}
              step={2}
              value={tempo}
              aria-valuetext={`${tempo} BPM`}
              onChange={(e) => setTempo(Number(e.target.value))}
              className="cr-range"
            />
          </div>
        </div>

        <div className="cr-seq-grid">
          {CAJON_ZONES.map((z) => (
            <div key={z.id} className="cr-seq-row">
              <span className="cr-seq-label tabular-nums-mono">{copy.zones[z.id].title}</span>
              <div className="cr-seq-cells">
                {grid[z.id].map((active, sIdx) => (
                  <button
                    key={sIdx}
                    type="button"
                    className="cr-seq-cell tabular-nums-mono"
                    aria-pressed={active}
                    aria-label={formatTemplate(copy.stepAria, {
                      step: sIdx + 1,
                      zone: copy.zones[z.id].title,
                    })}
                    data-current={playing && currentStep === sIdx ? "true" : "false"}
                    onClick={() => toggleCell(z.id, sIdx)}
                  >
                    {sIdx + 1}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="cr-seq-actions">
          <button
            type="button"
            className="cr-btn cr-btn--primary cr-btn--sm"
            onClick={() => setPlaying((prev) => !prev)}
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            <span>{playing ? copy.pause : copy.play}</span>
          </button>
          <button type="button" className="cr-btn cr-btn--secondary cr-btn--sm" onClick={handleLoadBasic}>
            <Sparkles size={14} aria-hidden="true" />
            <span>{copy.sampleBeat}</span>
          </button>
          <button type="button" className="cr-btn cr-btn--ghost cr-btn--sm" onClick={handleClear}>
            <RotateCcw size={14} aria-hidden="true" />
            <span>{copy.clear}</span>
          </button>
        </div>

        <p className="cr-instrument-hint">{copy.emptyHint}</p>
      </div>
    </div>
  );
}
