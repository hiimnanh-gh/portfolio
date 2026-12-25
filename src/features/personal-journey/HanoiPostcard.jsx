import { useState } from "react";
import { Moon, Sunset, Sun } from "lucide-react";

const skies = {
  day: ["#5cacc5", "#faefce", "#ffe9ad", "#286276", "#153f4d", "#91c4be", "#fff9de"],
  dusk: ["#674b83", "#ff9d74", "#ffcc85", "#654363", "#241f41", "#bd6373", "#fff2ae"],
  night: ["#091435", "#294a78", "#6e88bd", "#1c3558", "#0c1633", "#224674", "#e6fbff"],
};
const modes = { day: Sun, dusk: Sunset, night: Moon };
const series = (length, draw) => Array.from({ length }, (_, i) => draw(i));

function TowerFloor({ y, width, height, arches }) {
  const gap = width / arches;
  return (
    <g transform={`translate(${-width / 2} ${y})`}>
      <rect width={width} height={height} fill="var(--wall)" />
      <path fill="var(--ink)" opacity=".36" d={`M0 0H${width}v6H0z`} />
      {series(arches, i => (
        <g key={i} transform={`translate(${gap * (i + .5)} ${height})`}>
          <path d={`M-8 0V-${height - 17}q8 -15 16 0V0`} fill="var(--ink)" />
          <path d="M-5 0v-12q5-10 10 0V0" fill="var(--horizon)" opacity=".55" />
        </g>
      ))}
      <path d={`M-5 0h${width + 10}l4 -6H-9Z`} fill="var(--ink)" />
      <path d={`M-7 -6h${width + 14}`} stroke="var(--sun)" strokeOpacity=".65" />
    </g>
  );
}

function Branch({ transform }) {
  return (
    <g transform={transform} fill="var(--ink)">
      <path d="M-8 106Q34 30 85 24L184 -8H125Q58 15 42 26L0 52Z" />
      {series(14, i => (
        <g key={i} transform={`translate(${i * 13} ${Math.max(0, 48 - i * 5)}) rotate(${9 - i % 5 * 4})`}>
          <path d="M0 -30Q-12 43 0 70" fill="none" stroke="var(--ink)" />
          {series(7, j => <path key={j} transform={`translate(${-5 * Math.sin(j * .48)} ${j * 12 - 20}) scale(${j % 2 ? -1 : 1} 1)`}
            d={`M0 0Q18 5 13 ${18 + i % 4 * 4}Q4 15 0 0`} />)}
        </g>
      ))}
    </g>
  );
}

export default function HanoiPostcard({ copy, city }) {
  const [mode, setMode] = useState("dusk");
  const [sky, horizon, mist, trees, ink, water, sun] = skies[mode];
  return (
    <figure className="hanoi-print" style={{ "--ink": ink, "--horizon": horizon,
      "--wall": mode === "night" ? "#edaf6e" : "#c68461", "--sun": sun }}>
      <svg role="img" aria-label={copy.lake + " · " + copy[mode]} viewBox="0 0 620 490">
        <defs>
          <linearGradient id="hn-sky" x2="0" y2="1">
            <stop stopColor={sky}/><stop offset=".73" stopColor={horizon}/><stop offset="1" stopColor={mist}/>
          </linearGradient>
          <linearGradient id="hn-water" x2="0" y2="1">
            <stop stopColor={water}/><stop offset="1" stopColor={ink}/>
          </linearGradient>
          <g id="hn-island">
            <path d="M-138 0q12-12 48-11l76-7 94 6q33 0 58 12Z" fill={ink}/>
            <TowerFloor y={-53} width={140} height={42} arches={5} />
            <TowerFloor y={-93} width={106} height={34} arches={3} />
            <TowerFloor y={-127} width={55} height={28} arches={1} />
            <path d="M-45 -143Q-20 -135 0 -165Q20 -135 45 -143L30 -133H-30Z" fill={ink} />
            <path d="M0 -167v13M-45 -145l5 6M45 -145l-5 6" stroke={ink} strokeWidth="3"/>
            {series(15, i => <circle key={i} cx={(i % 2 ? -1 : 1) * (69 + i * 3)} cy={-12 - i % 4 * 3} r={8 + i % 5} fill={ink}/>)}
          </g>
        </defs>
        <path fill="url(#hn-sky)" d="M0 0H620V310H0Z" />
        {mode === "night" && series(42, i => <circle key={i} cx={i * 97 % 620} cy={i * 43 % 180} r={i % 3 ? 1 : 1.7} fill={sun}/>)}
        <circle cx="384" cy={mode === "dusk" ? 170 : 104} r={mode === "night" ? 40 : 86} fill={sun}/>
        {series(12, i => <path key={i} d={`M${i * 133 % 616 - 50} ${68 + i * 51 % 149}h${60 + i * 23 % 133}l-65 -3Z`} fill={mist} opacity=".6"/>)}
        {series(4, i => <path key={i} transform={`translate(${195 + i * 23} ${122 - i * 19 + i % 2 * 28}) scale(${1 - i * .13})`} d="M-13 -5Q-3 -5 0 2Q5 -6 13 -5Q5 -3 0 6Z" fill={ink}/>)}
        {series(52, i => <rect key={i} x={i * 12} width={12 + i % 5 * 3} y={228 + i * 53 % 43} height="65" fill={trees} opacity=".42"/>)}
        {series(38, i => <circle key={i} cx={i * 17} cy={284 - i * 7 % 14} r={17 + i * 11 % 17} fill={trees}/>)}
        <path d="M0 283H620V490H0Z" fill="url(#hn-water)"/>
        {series(31, i => <path key={i} d={`M${347 + i * 29 % 54} ${284 + i * 5}h${8 + (31 - i) * (i % 4)}`} stroke={sun} opacity=".55" strokeWidth={i % 3 + 1}/>)}
        <use href="#hn-island" transform="translate(296 320) scale(1 -.75)" opacity=".32"/>
        <use href="#hn-island" transform="translate(296 320)" />
        {series(90, i => <path key={i} d={`M${i * 107 % 620} ${292 + i * 31 % 196}h${12 + i % 11 * 8}`} stroke={i % 3 ? water : sun} opacity=".45" strokeWidth={1 + i % 3}/>)}
        <Branch transform="scale(1.15)" />
        <Branch transform="translate(620 0) scale(-.72 .8)" />
        <text x="31" y="451" fill="#fff6dd" fontSize="37" fontFamily="Georgia,serif" fontStyle="italic">{city}</text>
        <text x="586" y="450" textAnchor="end" fill="#fff6dd" fontSize="15" letterSpacing="2" fontFamily="monospace">VN / 01</text>
      </svg>
      <figcaption>
        <span>{copy.lake}</span>
        <div role="group" aria-label={copy.time}>
          {Object.entries(modes).map(([id, Icon]) => (
            <button key={id} type="button" title={copy[id]} aria-label={copy[id]}
              aria-pressed={mode === id} onClick={() => setMode(id)}><Icon size={18} /></button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
