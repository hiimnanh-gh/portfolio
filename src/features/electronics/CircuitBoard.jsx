const rows = Array.from({ length: 14 }, (_, i) => i);
const pins = Array.from({ length: 10 }, (_, i) => i);

function Header({ y }) {
  return (
    <g transform={`translate(120 ${y})`}>
      <rect x="-14" y="-14" width="368" height="28" rx="3" fill="#101e22" stroke="#779c90" />
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i} transform={`translate(${i*20} 0)`}>
          <rect x="-7" y="-7" width="14" height="14" rx="2" fill="#000b0f" stroke="#334749" />
          <rect x="-4" y="-4" width="8" height="8" fill="url(#pcb-gold)" />
        </g>
      ))}
    </g>
  );
}

function Fan({ on }) {
  return (
    <g transform="translate(481 285)">
      <rect x="-58" y="-58" width="116" height="116" rx="12" fill="#0e191c" stroke="#628683" />
      <circle r="51" fill="#050d11" stroke="#25373a" strokeWidth="4" />
      <g className="pcb-fan" data-on={on}>
        {Array.from({ length: 7 }, (_, i) =>
          <path key={i} transform={`rotate(${i*360/7})`} d="M-6-8Q-25-22-10-46Q7-50 20-41Q-1-33 6-8Z"
            fill="url(#pcb-blade)" stroke="#89b4ad" strokeWidth=".6" />
        )}
      </g>
      <circle r="15" fill="#162a30" stroke={on ? "#55ffd5" : "#769289"} strokeWidth="3" />
      <circle r="5" fill="url(#pcb-metal)" />
      {[-49,49].flatMap(x => [-49,49].map(y => <circle key={x+"-"+y} cx={x} cy={y} r="3" fill="#91a4a5" />))}
    </g>
  );
}

export default function CircuitBoard({ light, fan, temperature, label, active }) {
  return (
    <svg viewBox="0 0 600 456" className="pcb-art" data-active={active} role="img" aria-label={label}>
      <defs>
        <linearGradient id="pcb-base" x2=".75" y2="1">
          <stop stopColor="#176050"/><stop offset=".55" stopColor="#0b3d39"/><stop offset="1" stopColor="#062b2b"/>
        </linearGradient>
        <linearGradient id="pcb-metal" x2=".78" y2="1">
          <stop stopColor="#8da4a7"/><stop offset=".28" stopColor="#ebf2e9"/><stop offset=".65" stopColor="#a3b6b6"/><stop offset="1" stopColor="#657e83"/>
        </linearGradient>
        <linearGradient id="pcb-blade" x2=".4" y2="1">
          <stop stopColor="#819b9d"/><stop offset="1" stopColor="#17282f"/>
        </linearGradient>
        <linearGradient id="pcb-gold" x2=".8" y2="1">
          <stop stopColor="#ffedaf"/><stop offset=".5" stopColor="#dda954"/><stop offset="1" stopColor="#926131"/>
        </linearGradient>
        <radialGradient id="pcb-light">
          <stop stopColor="#fff"/><stop offset=".18" stopColor="#fcffab"/><stop offset=".55" stopColor="#ffc854" stopOpacity=".5"/><stop offset="1" stopColor="#efac2b" stopOpacity="0"/>
        </radialGradient>
        <pattern id="pcb-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r=".85" fill="#9bd3a8" opacity=".25"/>
        </pattern>
      </defs>
      <rect x="31" y="34" width="538" height="404" rx="22" fill="#072325" stroke="#092121" strokeWidth="3"/>
      <rect x="31" y="23" width="538" height="404" rx="22" fill="url(#pcb-base)" stroke="#5e9f85" strokeWidth="2"/>
      <rect x="36" y="28" width="528" height="394" rx="20" fill="url(#pcb-grid)" stroke="#95d8ad" strokeOpacity=".45"/>
      <g fill="none" stroke="#458b72" strokeWidth="2" strokeLinejoin="round">
        {pins.map(i => (
          <g key={i}>
            <path d={`M${120+i*20} 58v${25+i*4}l42 42v32l32 32h100`}/>
            <path d={`M${460-i*20} 390v-${24+i*4}l-38-38v-37l-34-34h-93`}/>
            <path d={`M${460-i*12} 63v${20+i*6}l-60 60H295`}/>
            <path d={`M${120+i*12} 390v-${27+i*6}l60-60H300`}/>
          </g>
        ))}
      </g>
      {[[58,50],[542,50],[58,400],[542,400]].map(([x,y]) => (
        <g key={x+"-"+y}>
          <circle cx={x} cy={y} r="13" fill="url(#pcb-gold)"/>
          <circle cx={x} cy={y} r="8" fill="#08191b" stroke="#774b29"/>
        </g>
      ))}
      <Header y={56}/><Header y={392}/>
      <g strokeWidth="3" fill="none" strokeLinejoin="round">
        <path className="pcb-route" d="M118 283h45l35-35h42" />
        <path className="pcb-route" data-off={!light} d="M370 205h38l63-63h39" />
        <path className="pcb-route" data-off={!fan} d="M366 246h27l39 39h60" />
      </g>
      <g transform="translate(300 221)">
        {rows.map(i => (
          <g key={i} fill="url(#pcb-gold)">
            <rect x="-99" y={-80+i*14} width="196" height="7" rx="2"/>
          </g>
        ))}
        <rect x="-88" y="-124" width="176" height="244" rx="5" fill="#0b2025" stroke="#e3ca83" strokeWidth="1.5"/>
        <path d="M-64-84v-27h21v21h21v-21h21v21h21v-21h21v21h21v-21h13" stroke="#dfb46f" strokeWidth="5" fill="none"/>
        <rect x="-79" y="-72" width="158" height="183" rx="9" fill="#425961"/>
        <rect x="-79" y="-78" width="158" height="183" rx="9" fill="url(#pcb-metal)" stroke="#e0e6db" strokeWidth="2"/>
        <rect x="-70" y="-69" width="140" height="165" rx="6" stroke="#334650" strokeOpacity=".4" fill="none"/>
        <g fill="#1d383d">
          <text x="-56" y="-31" fontSize="25" fontWeight="800">NA</text>
          <text x="-56" y="12" fontSize="31" fontWeight="700">ESP32</text>
          <text x="-55" y="36" fontSize="14">IoT / SIM</text>
          {rows.map(i => <rect key={i} x={-55+8*i} y="59" height="14" width={i%3+1}/>)}
        </g>
      </g>
      <g transform="translate(116 274)">
        <rect x="-44" y="-50" width="88" height="101" rx="6" fill="url(#pcb-metal)" stroke="#071e23" strokeWidth="4"/>
        {Array.from({length:5}, (_,i) => <path key={i} d={`M-31 ${-33+i*11}h62`} stroke="#1f4248" strokeWidth="6" />)}
        <text textAnchor="middle" y="39" fontSize="18" fontWeight="700" fill="#163439">{temperature}°C</text>
      </g>
      <g transform="translate(113 144)">
        <rect x="-47" y="-33" width="94" height="66" rx="7" fill="#112a2d" stroke="#76ae96"/>
        {rows.map(i => <rect key={i} x={-38+(i%7)*12} y={i<7 ? -21 : 6} width="6" height="15" fill="url(#pcb-gold)"/>)}
      </g>
      <Fan on={fan}/>
      {[434,480,526].map(x => (
        <g key={x} transform={`translate(${x} 142)`}>
          <rect x="-15" y="-22" width="30" height="44" rx="4" fill="url(#pcb-metal)" stroke="#17292c" strokeWidth="3"/>
          <rect x="-12" y="-13" width="24" height="26" rx="3" fill="#685f37"/>
          <circle r="53" fill="url(#pcb-light)" opacity={light/100} />
        </g>
      ))}
      <g textAnchor="middle" fill="#d1ead4" fontSize="15">
        <text x="113" y="201">GPIO</text><text x="116" y="349">TEMP</text>
        <text x="480" y="195">LED · {light}%</text><text x="481" y="368">FAN · {fan ? "1" : "0"}</text>
      </g>
    </svg>
  );
}
