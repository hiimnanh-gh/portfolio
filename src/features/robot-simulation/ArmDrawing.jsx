// Two rigid links in SVG coordinates. Select the elbow-up solution.
const base = { x: 150, y: 390 };
const upper = 270;
const lower = 235;

function solve(x, y) {
  const dx = x - base.x;
  const dy = y - base.y;
  const bend = Math.acos(Math.min(1, Math.max(-1,
    (dx*dx + dy*dy - upper*upper - lower*lower) / (2 * upper * lower)
  )));
  const shoulder = Math.atan2(dy, dx) -
    Math.atan2(lower * Math.sin(bend), upper + lower * Math.cos(bend));
  return {
    ex: base.x + upper * Math.cos(shoulder),
    ey: base.y + upper * Math.sin(shoulder),
    a: shoulder * 180 / Math.PI,
    b: (shoulder + bend) * 180 / Math.PI,
  };
}

function Joint({ radius }) {
  return (
    <g transform={`scale(${radius / 50})`}>
      <circle r="50" fill="url(#arm-paint)" stroke="#842909" />
      <circle r="40" fill="#171c23" stroke="#ffb573" strokeWidth="2" />
      <circle r="33" fill="url(#arm-steel)" stroke="#05090e" strokeWidth="4" />
      <circle r="20" fill="#26313c" stroke="#faf3df" />
      <circle r="14" fill="url(#arm-steel)" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} transform={`rotate(${45*i})`} cy="-27" r="2.7" fill="#101419" />
      ))}
    </g>
  );
}

function Linkage({ x, y, angle, length, width }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${length/250} ${width/90})`}>
      <path d="M0-45H54L80-35H214L250-31V31L80 35L54 45H0Z" fill="url(#arm-paint)" stroke="#902905" strokeWidth="2" />
      <path d="M48-37L81-28H217M47 36L81 26H214" fill="none" stroke="#ffe0af" strokeOpacity=".68" strokeWidth="2" />
      <path d="M66-21L84-15H185L201 0L185 15H84L66 21Z" fill="#a53209" />
      <path d="M68-18L85-12H184L195 0L184 12H85L68 18Z" fill="url(#arm-paint)" />
      {[83,92,101,110,119].map(n => <path key={n} d={`M${n} 8l5-16`} stroke="#252120" strokeWidth="4" />)}
      <text x="141" y="6" fontSize="18" fontWeight="800" fill="#391707">NA</text>
    </g>
  );
}

export default function ArmDrawing({ pose, onDrag, label, phase, ready, goal }) {
  const { x, y, grip, blockX, blockY } = pose;
  const { ex, ey, a, b } = solve(x, y);

  function drag(event) {
    const matrix = event.currentTarget.ownerSVGElement.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    onDrag(p.x, p.y);
  }

  return (
    <svg viewBox="0 0 600 490" className="arm-drawing" role="img" aria-label={label}>
      <defs>
        <linearGradient id="arm-paint" x2="0" y2="1">
          <stop stopColor="#ffc786" /><stop offset=".09" stopColor="#ff8d3d" />
          <stop offset=".42" stopColor="#ff6117" /><stop offset=".75" stopColor="#f54b06" />
          <stop offset="1" stopColor="#8a2106" />
        </linearGradient>
        <linearGradient id="arm-steel" x2=".78" y2="1">
          <stop stopColor="#27303a" /><stop offset=".32" stopColor="#a8b5bf" />
          <stop offset=".46" stopColor="#fff" /><stop offset=".68" stopColor="#677581" />
          <stop offset="1" stopColor="#1b232f" />
        </linearGradient>
        <pattern id="arm-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1.1" fill="currentColor" opacity=".21" />
        </pattern>
      </defs>
      <path fill="url(#arm-dots)" d="M10 10H590V450H10Z" />
      <g fill="none" stroke="currentColor" strokeOpacity=".35">
        <path d="M10 450H590M150 24V445M25 390H580M420 390A270 270 0 0 0 27 150" strokeDasharray="4 6" />
        <path d="M10 450H590M330 442v16m185-16v16" />
        <path d={`M${x} 15V450M18 ${y}H585`} stroke="var(--arm-accent)" strokeDasharray="3 4" />
      </g>
      <g fill="currentColor" fontSize="16" textAnchor="middle">
        <text x="330" y="479">A</text><text x="515" y="479">B</text>
      </g>
      {phase !== "demo" && (
        <g fill="none" stroke={ready ? "var(--color-success)" : "var(--arm-accent)"} strokeWidth="3">
          {phase === "lift" ? (
            <path d="M330 320V275m-12 12 12-12 12 12M298 275h64" />
          ) : (
            <path transform={`translate(${goal} 429)`}
              d="M-31-15v-15h15m32 0h15v15M-31 6v15h15m32 0h15V6" />
          )}
          {phase === "done" && <path d="M558 430l8 8 16-21" strokeWidth="5" />}
        </g>
      )}
      <rect x={blockX-21} y={blockY-21} width="42" height="42" rx="4" fill="var(--color-link)" />
      <path d={`M${blockX-10} ${blockY}h20m-10-10v20`} stroke="var(--color-surface)" strokeWidth="3" />
      <path d="M60 449v-16l35-10 15-52h80l15 52 35 10v16Z" fill="#242c35" stroke="#07090c" />
      <path d="M62 435H238M88 425H212" stroke="url(#arm-steel)" strokeWidth="6" />
      <path d={`M103 408 Q${ex-125} ${ey-155} ${ex+52} ${ey-35} Q${x+40} ${y-45} ${x} ${y}`}
        fill="none" stroke="#39424c" strokeWidth="13" />
      <Linkage x={150} y={390} angle={a} length={upper} width={100} />
      <Linkage x={ex} y={ey} angle={b} length={lower} width={78} />
      <g transform="translate(150 390)"><Joint radius={56} /></g>
      <g transform={`translate(${ex} ${ey})`}><Joint radius={49} /></g>
      <g transform={`translate(${x} ${y})`}>
        <rect x="-22" width="44" height="47" fill="url(#arm-steel)" />
        <rect x="-42" y="36" width="84" height="15" rx="3" fill="#343d49" />
        {[-1,1].map(side => (
          <path key={side} transform={`scale(${side} 1) translate(${grip} 0)`}
            d="M0 49H14V75L6 86H0Z" fill="url(#arm-steel)" stroke="#101820" strokeWidth="2" />
        ))}
        <Joint radius={32} />
        {phase !== "demo" && ready && <circle r="39" stroke="var(--color-success)" strokeWidth="5" fill="none" />}
        {onDrag && <circle r="44" fill="transparent" stroke="var(--arm-accent)" strokeDasharray="6 5"
          className="arm-handle"
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag(event);
          }}
          onPointerMove={event => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) drag(event);
          }}
        />}
      </g>
    </svg>
  );
}
