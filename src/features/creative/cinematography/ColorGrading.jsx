import { useId, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import rooftopImg from "@/features/creative-studio/rooftop.jpg";
import {
  GRADING_LOOKS,
  buildGradingStyle,
  clampSplitPosition,
} from "./lightingModel";

const LOOK_IDS = ["neutral", "warmFilm", "coolNight", "softMatte", "highContrast", "monochrome"];

const SLIDER_SPECS = [
  { key: "exposure", min: -40, max: 40, step: 2 },
  { key: "contrast", min: -40, max: 50, step: 2 },
  { key: "saturation", min: -100, max: 60, step: 5 },
  { key: "temperature", min: -50, max: 50, step: 2 },
  { key: "shadowTint", min: -40, max: 40, step: 2 },
  { key: "highlightTint", min: -40, max: 40, step: 2 },
];

export default function ColorGrading({ copy, alt }) {
  const uid = useId();
  const stageRef = useRef(null);
  const draggingRef = useRef(false);
  const [grade, setGrade] = useState(() => ({ lookId: "warmFilm", ...GRADING_LOOKS.warmFilm }));
  const [splitPos, setSplitPos] = useState(50);

  const computed = useMemo(() => buildGradingStyle(grade), [grade]);

  function selectLook(lookId) {
    const preset = GRADING_LOOKS[lookId] ?? GRADING_LOOKS.neutral;
    setGrade({ lookId: preset.id, ...preset });
  }

  function updateSlider(key, value) {
    setGrade((prev) => ({ ...prev, lookId: "custom", [key]: value }));
  }

  function handleReset() {
    setGrade({ lookId: "neutral", ...GRADING_LOOKS.neutral });
    setSplitPos(50);
  }

  function updateSplitFromClientX(clientX) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(clampSplitPosition(pct));
  }

  function handleHandleKeyDown(e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplitPos((prev) => clampSplitPosition(prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplitPos((prev) => clampSplitPosition(prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplitPos(5);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplitPos(95);
    }
  }

  return (
    <div className="cine-grading-panel">
      <div className="cine-grading-head">
        <div>
          <h3 className="cr-sub-heading">{copy.heading}</h3>
          <p className="cr-body-text">{copy.lead}</p>
        </div>

        <div className="cine-grading-quick">
          <button
            type="button"
            className="cr-chip"
            aria-pressed={splitPos >= 92}
            onClick={() => setSplitPos(95)}
          >
            {copy.originalBtn}
          </button>
          <button
            type="button"
            className="cr-chip"
            aria-pressed={splitPos > 42 && splitPos < 58}
            onClick={() => setSplitPos(50)}
          >
            {copy.splitBtn}
          </button>
          <button
            type="button"
            className="cr-chip"
            aria-pressed={splitPos <= 8}
            onClick={() => setSplitPos(5)}
          >
            {copy.gradedBtn}
          </button>
        </div>
      </div>

      {/* Original Looks selector */}
      <div className="cine-looks-row" role="group" aria-label={copy.looksLabel}>
        {LOOK_IDS.map((id) => (
          <button
            key={id}
            type="button"
            className="cr-chip"
            aria-pressed={grade.lookId === id}
            onClick={() => selectLook(id)}
          >
            {copy.looks[id]}
          </button>
        ))}
      </div>

      <div className="cine-grading-grid">
        {/* Before / After Interactive Comparison Stage */}
        <div
          ref={stageRef}
          className="cine-compare-stage"
          onPointerDown={(e) => {
            if (e.button !== 0 && e.pointerType === "mouse") return;
            draggingRef.current = true;
            try {
              e.currentTarget.setPointerCapture?.(e.pointerId);
            } catch {
              // Ignore synthetic or already-released pointer IDs
            }
            updateSplitFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateSplitFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
        >
          {/* Base Original Image (visible left of splitPos) */}
          <img
            src={rooftopImg}
            width="1672"
            height="941"
            loading="lazy"
            alt={alt}
            className="cine-compare-img"
            draggable={false}
          />

          {/* Graded Image Layer clipped to right of splitPos */}
          <div
            className="cine-compare-graded"
            style={{ clipPath: `inset(0 0 0 ${splitPos}%)` }}
          >
            <img
              src={rooftopImg}
              width="1672"
              height="941"
              loading="lazy"
              alt=""
              aria-hidden="true"
              className="cine-compare-img"
              style={{ filter: computed.filter }}
              draggable={false}
            />
            <div
              className="cine-compare-tint"
              style={{ background: computed.overlayGradient }}
              aria-hidden="true"
            />
          </div>

          <span className="cine-compare-tag cine-compare-tag--left tabular-nums-mono">
            {copy.originalTag}
          </span>
          <span className="cine-compare-tag cine-compare-tag--right tabular-nums-mono">
            {copy.gradedTag}
          </span>

          {/* Accessible draggable + keyboard comparison divider */}
          <div
            role="slider"
            tabIndex={0}
            className="cine-compare-divider"
            style={{ left: `${splitPos}%` }}
            aria-label={copy.compareAria}
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={splitPos}
            aria-valuetext={`${splitPos}%`}
            onKeyDown={handleHandleKeyDown}
          >
            <span className="cine-compare-knob tabular-nums-mono" aria-hidden="true">
              ↔
            </span>
          </div>
        </div>

        {/* Bounded Grading Sliders */}
        <div className="cine-sliders-col">
          {SLIDER_SPECS.map((sp) => {
            const val = computed.state[sp.key];
            return (
              <div key={sp.key} className="cine-slider-row">
                <div className="cine-slider-head">
                  <label htmlFor={`${uid}-${sp.key}`}>{copy.sliders[sp.key]}</label>
                  <strong className="tabular-nums-mono">
                    {val > 0 ? `+${val}` : val}
                  </strong>
                </div>
                <input
                  id={`${uid}-${sp.key}`}
                  type="range"
                  min={sp.min}
                  max={sp.max}
                  step={sp.step}
                  value={val}
                  onChange={(e) => updateSlider(sp.key, Number(e.target.value))}
                  className="cr-range"
                />
              </div>
            );
          })}

          <div className="cine-sliders-foot">
            <button type="button" className="cr-btn cr-btn--ghost cr-btn--sm" onClick={handleReset}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>{copy.reset}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
