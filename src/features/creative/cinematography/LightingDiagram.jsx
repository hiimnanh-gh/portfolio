/**
 * Interactive top-down architectural floor plan for the Three-Point Lighting Setup.
 * Clicking or keyboard-activating Key, Fill, or Back lights selects that light's control tab.
 */
export default function LightingDiagram({
  copy,
  lightingEval,
  activeLight,
  onSelectLight,
}) {
  const { state, keyPower, fillPower, backPower, keyRgb, rimRgb, contrastRatioLabel } = lightingEval;

  const cx = 210;
  const cy = 128;
  const radius = 84;

  // Map key light angle (-75..+75 deg) around lower semicircle facing subject from camera side
  const keyRad = (state.key.angleDeg * Math.PI) / 180;
  const keyX = cx + Math.sin(keyRad) * radius;
  const keyY = cy + Math.cos(keyRad) * radius * 0.72;

  // Fill sits opposite side of camera axis
  const fillRad = -keyRad * 0.78 || 0.75;
  const fillX = cx + Math.sin(fillRad) * (radius + 6);
  const fillY = cy + Math.cos(fillRad) * radius * 0.72;

  // Back / Rim sits behind subject opposite camera
  const backX = cx - Math.sin(keyRad) * 28;
  const backY = cy - 72;

  const keyCss = `rgb(${keyRgb[0]}, ${keyRgb[1]}, ${keyRgb[2]})`;
  const rimCss = `rgb(${rimRgb[0]}, ${rimRgb[1]}, ${rimRgb[2]})`;

  const lights = [
    {
      id: "key",
      label: copy.key,
      x: keyX,
      y: keyY,
      enabled: state.key.enabled,
      power: keyPower,
      color: keyCss,
    },
    {
      id: "fill",
      label: copy.fill,
      x: fillX,
      y: fillY,
      enabled: state.fill.enabled,
      power: fillPower,
      color: "#8cc8ff",
    },
    {
      id: "back",
      label: copy.back,
      x: backX,
      y: backY,
      enabled: state.back.enabled,
      power: backPower,
      color: rimCss,
    },
  ];

  return (
    <div className="cine-diagram-card">
      <svg
        viewBox="0 0 420 250"
        className="cine-diagram-svg"
        role="img"
        aria-label={copy.aria}
      >
        {/* Studio floor reference rings */}
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="4 4" />
        <line x1={cx} y1="26" x2={cx} y2="232" stroke="currentColor" strokeOpacity="0.1" />
        <line x1="56" y1={cy} x2="364" y2={cy} stroke="currentColor" strokeOpacity="0.1" />

        {/* Camera frustum cone from bottom center */}
        <polygon
          points={`${cx},224 ${cx - 56},${cy + 14} ${cx + 56},${cy + 14}`}
          fill="currentColor"
          fillOpacity="0.06"
        />

        {/* Dynamic Light Beams */}
        {lights.map((lt) => (
          <line
            key={`beam-${lt.id}`}
            x1={lt.x}
            y1={lt.y}
            x2={cx}
            y2={cy}
            stroke={lt.enabled ? lt.color : "currentColor"}
            strokeOpacity={lt.enabled ? 0.25 + lt.power * 0.6 : 0.14}
            strokeWidth={activeLight === lt.id ? 3.5 : 2}
            strokeDasharray={lt.enabled ? undefined : "4 4"}
          />
        ))}

        {/* Subject center icon */}
        <circle cx={cx} cy={cy} r="18" fill="var(--cr-surface-elevated)" stroke="var(--cr-accent)" strokeWidth="2" />
        <text x={cx} y={cy + 30} textAnchor="middle" className="cine-diag-label">
          {copy.subject}
        </text>

        {/* Camera node */}
        <rect x={cx - 18} y="212" width="36" height="18" rx="4" fill="var(--cr-surface-elevated)" stroke="currentColor" strokeOpacity="0.55" />
        <text x={cx} y="244" textAnchor="middle" className="cine-diag-label">
          {copy.camera}
        </text>

        {/* Light source markers */}
        {lights.map((lt) => (
          <g
            key={lt.id}
            className="cine-diag-node"
            data-active={activeLight === lt.id ? "true" : "false"}
            onClick={() => onSelectLight(lt.id)}
          >
            <circle
              cx={lt.x}
              cy={lt.y}
              r={activeLight === lt.id ? 16 : 13}
              fill={lt.enabled ? lt.color : "transparent"}
              fillOpacity={lt.enabled ? 0.22 + lt.power * 0.45 : 0}
              stroke={lt.enabled ? lt.color : "currentColor"}
              strokeOpacity={lt.enabled ? 0.95 : 0.38}
              strokeWidth={activeLight === lt.id ? 2.5 : 1.5}
            />
            <circle cx={lt.x} cy={lt.y} r="4" fill={lt.enabled ? lt.color : "currentColor"} fillOpacity={lt.enabled ? 1 : 0.4} />
            <text x={lt.x} y={lt.y - 20} textAnchor="middle" className="cine-diag-label">
              {lt.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="cine-diagram-foot tabular-nums-mono">
        <span>
          {copy.ratioLabel}: <strong>{contrastRatioLabel}</strong>
        </span>
        <div className="cine-diagram-picks">
          {lights.map((lt) => (
            <button
              key={lt.id}
              type="button"
              className="cr-chip"
              aria-pressed={activeLight === lt.id}
              onClick={() => onSelectLight(lt.id)}
            >
              {lt.label} · {lt.enabled ? `${Math.round(lt.power * 100)}%` : "OFF"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
