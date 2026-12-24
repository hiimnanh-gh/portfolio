import { memo, useEffect, useRef } from "react";

// Semicircular 0–9 IELTS Band Scale (true circular SVG geometry, zero distortion)
const CX = 140;
const CY = 128;
const R = 98;
const MAX_BAND = 9.0;

function polar(radius, bandValue) {
  // Band 0 -> 180 deg (left), Band 9 -> 0 deg (right)
  const ratio = Math.max(0, Math.min(1, bandValue / MAX_BAND));
  const angleRad = Math.PI * (1 - ratio);
  return {
    x: CX + Math.cos(angleRad) * radius,
    y: CY - Math.sin(angleRad) * radius,
    deg: -90 + ratio * 180, // -90deg (left) to +90deg (right) for needle rotation
  };
}

export default memo(function BandScoreInstrument({
  vi,
  score = 6.0,
  revealed,
  reducedMotion,
}) {
  const integerRef = useRef(null);
  const decimalRef = useRef(null);
  const arcFillRef = useRef(null);
  const needleRef = useRef(null);
  const markerDotRef = useRef(null);

  const clampedScore = Math.max(0, Math.min(MAX_BAND, score));
  const scoreFraction = clampedScore / MAX_BAND;
  const formatted = clampedScore.toFixed(1);
  const [wholeStr, fracStr] = formatted.split(".");

  useEffect(() => {
    const intEl = integerRef.current;
    const decEl = decimalRef.current;
    const arcEl = arcFillRef.current;
    const needleEl = needleRef.current;
    const dotEl = markerDotRef.current;

    function applyValue(val) {
      const f = Math.max(0, Math.min(1, val / MAX_BAND));
      const str = val.toFixed(1);
      const [w, d] = str.split(".");
      if (intEl && intEl.textContent !== w) intEl.textContent = w;
      if (decEl && decEl.textContent !== d) decEl.textContent = d;
      if (arcEl) {
        arcEl.style.strokeDashoffset = String((1 - f).toFixed(4));
      }
      const pt = polar(R, val);
      if (needleEl) {
        needleEl.setAttribute("transform", `rotate(${pt.deg.toFixed(2)} ${CX} ${CY})`);
      }
      if (dotEl) {
        dotEl.setAttribute("cx", pt.x.toFixed(1));
        dotEl.setAttribute("cy", pt.y.toFixed(1));
      }
    }

    if (!revealed) {
      applyValue(reducedMotion ? clampedScore : 0);
      return undefined;
    }

    if (reducedMotion) {
      applyValue(clampedScore);
      return undefined;
    }

    let raf = 0;
    let start = 0;
    const duration = 880;

    function tick(now) {
      raf = 0;
      if (!start) start = now;
      const t = Math.min(1, (now - start) / duration);
      // Smooth ease-out cubic: resolves cleanly to exact score with zero overshoot
      const eased = 1 - Math.pow(1 - t, 3);
      applyValue(clampedScore * eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        applyValue(clampedScore);
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [revealed, reducedMotion, clampedScore]);

  const arcPath = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`;
  const finalPt = polar(R, clampedScore);

  return (
    <div className="ielts-instrument" data-revealed={revealed ? "true" : "false"}>
      {/* Calibrated 0–9 IELTS Band Semicircular Gauge */}
      <svg
        viewBox="0 0 280 148"
        className="ielts-gauge-svg"
        role="img"
        aria-label={
          vi
            ? `Thang điểm IELTS Academic từ 0 đến 9, kết quả Overall ${formatted}`
            : `IELTS Academic 0 to 9 band scale showing Overall ${formatted}`
        }
      >
        {/* Subtle inner reference arc */}
        <path
          d={`M ${CX - (R - 14)} ${CY} A ${R - 14} ${R - 14} 0 0 1 ${CX + (R - 14)} ${CY}`}
          fill="none"
          stroke="rgba(22, 22, 20, 0.1)"
          strokeWidth="1"
          strokeDasharray="2 4"
        />

        {/* Base 0–9 calibration track */}
        <path
          d={arcPath}
          fill="none"
          stroke="rgba(22, 22, 20, 0.16)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Active calibrated fill arc (0 -> exact score) */}
        <path
          ref={arcFillRef}
          pathLength="1"
          d={arcPath}
          fill="none"
          stroke="#FF6825"
          strokeWidth="5"
          strokeLinecap="round"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: revealed ? 1 - scoreFraction : 1,
          }}
        />

        {/* Major (0..9) and Minor (0.5..8.5) calibration ticks */}
        {Array.from({ length: 19 }, (_, idx) => {
          const val = idx * 0.5;
          const isMajor = idx % 2 === 0;
          const isReached = val <= clampedScore;
          const inner = polar(R - (isMajor ? 10 : 6), val);
          const outer = polar(R + (isMajor ? 5 : 2), val);
          const lbl = polar(R + 18, val);
          const showLabel = val === 0 || val === 3 || val === 6 || val === 9;
          return (
            <g key={val}>
              <line
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={isReached && isMajor ? "#142F40" : "rgba(22, 22, 20, 0.34)"}
                strokeWidth={isMajor ? "1.4" : "0.9"}
              />
              {showLabel && (
                <text
                  x={lbl.x}
                  y={lbl.y + 3.5}
                  textAnchor="middle"
                  fill={val === clampedScore ? "#B54624" : "#636058"}
                  fontSize="10"
                  fontWeight={val === clampedScore ? "700" : "500"}
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                >
                  {val.toFixed(0)}
                </text>
              )}
            </g>
          );
        })}

        {/* Precision machined indicator needle (rotates around exact pivot CX, CY) */}
        <g
          ref={needleRef}
          transform={`rotate(${finalPt.deg.toFixed(2)} ${CX} ${CY})`}
          className="ielts-needle"
        >
          <line
            x1={CX}
            y1={CY - 12}
            x2={CX}
            y2={CY - R + 12}
            stroke="#142F40"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* Exact band marker target bead */}
        <circle
          ref={markerDotRef}
          className="ielts-score-bead"
          cx={finalPt.x}
          cy={finalPt.y}
          r="6.2"
          fill="#FAF8F4"
          stroke="#FF6825"
          strokeWidth="2.4"
        />

        {/* Scale baseline */}
        <line x1={CX - R - 8} y1={CY} x2={CX + R + 8} y2={CY} stroke="rgba(22, 22, 20, 0.22)" strokeWidth="1" />
        <circle cx={CX} cy={CY} r="3.5" fill="#142F40" />
      </svg>

      {/* Oversized Editorial Band Score Readout (accessible static value + animated visual) */}
      <div className="ielts-score-readout">
        <span className="sr-only">
          {vi ? `IELTS Academic Overall ${formatted} trên thang điểm 9` : `IELTS Academic Overall ${formatted} out of 9`}
        </span>
        <div className="ielts-score-digits" aria-hidden="true">
          <span ref={integerRef}>{wholeStr}</span>
          <span className="ielts-score-dot">.</span>
          <span ref={decimalRef}>{fracStr}</span>
        </div>
        <div className="ielts-score-caption tabular-nums-mono">
          <span>OVERALL BAND</span>
          <span aria-hidden="true">·</span>
          <span>0 — 9</span>
        </div>
      </div>
    </div>
  );
});
