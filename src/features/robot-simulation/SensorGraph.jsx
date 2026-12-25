import { forwardRef, useImperativeHandle, useRef } from "react";

// Fixed true-aspect SVG coordinate space so circular markers NEVER distort
const W = 420;
const H = 152;
const PAD_L = 44;
const PAD_R = 18;
const PAD_T = 16;
const PAD_B = 28;
const PLOT_W = W - PAD_L - PAD_R;
const PLOT_H = H - PAD_T - PAD_B;

function yForCm(cm) {
  const clamped = Math.max(0, Math.min(100, cm));
  return PAD_T + ((100 - clamped) / 100) * PLOT_H;
}

const SensorGraph = forwardRef(function SensorGraph({ vi, thresholdCm }, ref) {
  const traceLineRef = useRef(null);
  const traceAreaRef = useRef(null);
  const dotOuterRef = useRef(null);
  const dotCoreRef = useRef(null);
  const stopRingRef = useRef(null);
  const xEndLabelRef = useRef(null);
  const readoutTagRef = useRef(null);

  useImperativeHandle(ref, () => ({
    update(frame) {
      const { trace, tTotal, status, distanceCm, elapsedS } = frame;
      const tMax = Math.max(1.2, tTotal || 2.2);

      const xForT = (t) => PAD_L + (Math.min(tMax, Math.max(0, t)) / tMax) * PLOT_W;

      if (xEndLabelRef.current) {
        const label = `${tMax.toFixed(1)}s`;
        if (xEndLabelRef.current.textContent !== label) {
          xEndLabelRef.current.textContent = label;
        }
      }

      if (!trace || trace.length === 0) return;

      let lineD = "";
      for (let i = 0; i < trace.length; i += 1) {
        const pt = trace[i];
        const x = xForT(pt.t).toFixed(1);
        const y = yForCm(pt.distanceCm).toFixed(1);
        lineD += i === 0 ? `M${x} ${y}` : `L${x} ${y}`;
      }

      const last = trace[trace.length - 1];
      const lx = xForT(last.t);
      const ly = yForCm(last.distanceCm);
      const baseY = (PAD_T + PLOT_H).toFixed(1);
      const firstX = xForT(trace[0].t).toFixed(1);

      if (traceLineRef.current) {
        traceLineRef.current.setAttribute("d", trace.length > 1 ? lineD : `M${lx.toFixed(1)} ${ly.toFixed(1)}h0.1`);
      }
      if (traceAreaRef.current) {
        traceAreaRef.current.setAttribute(
          "d",
          trace.length > 1 ? `${lineD}L${lx.toFixed(1)} ${baseY}L${firstX} ${baseY}Z` : ""
        );
      }
      if (dotOuterRef.current) {
        dotOuterRef.current.setAttribute("cx", lx.toFixed(1));
        dotOuterRef.current.setAttribute("cy", ly.toFixed(1));
      }
      if (dotCoreRef.current) {
        dotCoreRef.current.setAttribute("cx", lx.toFixed(1));
        dotCoreRef.current.setAttribute("cy", ly.toFixed(1));
      }
      if (stopRingRef.current) {
        stopRingRef.current.setAttribute("cx", lx.toFixed(1));
        stopRingRef.current.setAttribute("cy", ly.toFixed(1));
        stopRingRef.current.style.opacity = status === "stopped" ? "1" : "0";
      }
      if (readoutTagRef.current) {
        const tag = `${Math.round(distanceCm)} cm · ${elapsedS.toFixed(2)}s`;
        if (readoutTagRef.current.textContent !== tag) {
          readoutTagRef.current.textContent = tag;
        }
      }
    },
  }));

  const thresholdY = yForCm(thresholdCm);

  return (
    <div className="sensor-graph-panel">
      <div className="sensor-graph-header">
        <span className="sensor-graph-title">
          {vi ? "Đồ thị khoảng cách theo thời gian" : "Distance vs. time telemetry"}
        </span>
        <span ref={readoutTagRef} className="sensor-graph-live tabular-nums-mono">
          100 cm · 0.00s
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="sensor-graph-svg"
        role="img"
        aria-label={
          vi
            ? `Đồ thị khoảng cách cảm biến theo thời gian với ngưỡng dừng ${thresholdCm} cm`
            : `Distance sensor telemetry graph with ${thresholdCm} cm stop threshold`
        }
      >
        <defs>
          <linearGradient id="sensor-trace-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF7736" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FF7736" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Oscilloscope horizontal grid lines (100, 75, 50, 25, 0 cm) */}
        {[100, 75, 50, 25, 0].map((cm) => {
          const y = yForCm(cm);
          return (
            <g key={cm}>
              <line
                x1={PAD_L}
                y1={y}
                x2={W - PAD_R}
                y2={y}
                stroke={cm === 0 ? "rgba(204, 226, 235, 0.38)" : "rgba(204, 226, 235, 0.11)"}
                strokeWidth="1"
              />
              {(cm === 100 || cm === 50 || cm === 0) && (
                <text
                  x={PAD_L - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#9CB8C9"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                >
                  {cm === 100 ? "100 cm" : cm}
                </text>
              )}
            </g>
          );
        })}

        {/* Vertical time grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const x = PAD_L + frac * PLOT_W;
          return (
            <line
              key={frac}
              x1={x}
              y1={PAD_T}
              x2={x}
              y2={PAD_T + PLOT_H}
              stroke={frac === 0 ? "rgba(204, 226, 235, 0.38)" : "rgba(204, 226, 235, 0.08)"}
              strokeWidth="1"
            />
          );
        })}

        {/* Stop-threshold horizontal reference line */}
        <line
          x1={PAD_L}
          y1={thresholdY}
          x2={W - PAD_R}
          y2={thresholdY}
          stroke="#FF6825"
          strokeWidth="1.4"
          strokeDasharray="5 4"
        />
        <rect
          x={W - PAD_R - 44}
          y={Math.max(PAD_T, thresholdY - 15)}
          width="44"
          height="13"
          rx="2.5"
          fill="#0B1B26"
          stroke="rgba(255, 104, 37, 0.6)"
          strokeWidth="0.9"
        />
        <text
          x={W - PAD_R - 22}
          y={Math.max(PAD_T, thresholdY - 15) + 9.5}
          textAnchor="middle"
          fill="#FF8B4F"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          {thresholdCm} cm
        </text>

        {/* Live area & real kinematic trace curve */}
        <path ref={traceAreaRef} fill="url(#sensor-trace-fill)" d="" />
        <path
          ref={traceLineRef}
          fill="none"
          stroke="#FFD2AF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          d={`M${PAD_L} ${yForCm(100)}h0.1`}
        />

        {/* Circular endpoint marker & stop confirmation lock ring (true 1:1 circles) */}
        <circle
          ref={stopRingRef}
          cx={PAD_L}
          cy={yForCm(100)}
          r="9"
          fill="none"
          stroke="#FF6825"
          strokeWidth="1.35"
          strokeDasharray="3 2.5"
          style={{ opacity: 0 }}
        />
        <circle
          ref={dotOuterRef}
          cx={PAD_L}
          cy={yForCm(100)}
          r="5"
          fill="#0B1C28"
          stroke="#FF6825"
          strokeWidth="2"
        />
        <circle ref={dotCoreRef} cx={PAD_L} cy={yForCm(100)} r="2.2" fill="#FFF4DB" />

        {/* X-axis labels */}
        <text
          x={PAD_L}
          y={H - 8}
          fill="#9CB8C9"
          fontSize="9.5"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          0.0s
        </text>
        <text
          x={PAD_L + PLOT_W * 0.5}
          y={H - 8}
          textAnchor="middle"
          fill="#8BA8BA"
          fontSize="9.5"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          {vi ? "Thời gian mô phỏng (t)" : "Elapsed time (t)"}
        </text>
        <text
          ref={xEndLabelRef}
          x={W - PAD_R}
          y={H - 8}
          textAnchor="end"
          fill="#9CB8C9"
          fontSize="9.5"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          2.2s
        </text>
      </svg>
    </div>
  );
});

export default SensorGraph;
