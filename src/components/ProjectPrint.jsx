import { memo } from "react";

function Dispatch() {
  return <>
    <defs>
      <pattern id="avenue" width="87" height="64" patternUnits="userSpaceOnUse">
        <path fill="#29454a" stroke="#507073" strokeWidth=".7" d="M2 2H22V42H2ZM26 2H83V21H26ZM26 25H54V42H26ZM58 25H83V42H58ZM2 46H52V60H2ZM56 46H83V60H56Z"/>
        <path stroke="#193237" strokeWidth="1" d="M13 2V42M26 12H83M71 25V42M35 46V60"/>
      </pattern>
    </defs>
    <g transform="rotate(-23 300 160) skewX(12)">
      <path fill="url(#avenue)" d="M-400-300H990V680H-400z"/>
      <path fill="none" stroke="#0c2127" strokeWidth="44" d="M-150 4Q314-104 354 141T760 240"/>
      <path d="M375 128H475M350 193H435" stroke="#557377" strokeWidth="7"/>
      <path className="route" fill="none" stroke="#ff7738" strokeWidth="5" d="M85 192H174V128H260V64H347V128H435V193H489"/>
      {[ [85,192],[260,128],[435,128],[489,193] ].map(([x,y])=><g key={x} transform={"translate("+x+" "+y+")"}>
        <circle r="19" fill="#ff67284c" stroke="#ff7738"/><circle r="6" fill="white" stroke="#ff7738" strokeWidth="3"/>
      </g>)}
    </g>
    <g transform="translate(26 -3)"><path fill="#ff702b" d="M246 140Q210 101 210 81A36 36 0 0 1 282 81Q282 101 246 140"/>
    <path stroke="#10262b" strokeWidth="10" d="M246 64V98M229 81H263"/></g>
  </>;
}

function Security() {
  return <>
    {[2,1,0].map(n=><g key={n} className="layer" style={{"--shift": (n-1)*21+"px"}}>
      <g transform={"translate(300 "+(103+n*55)+") scale(1 .52) rotate(45)"}>
        <rect x="-105" y="-105" width="210" height="210" rx="18" fill={n===0?"var(--metal)":"#313238"} stroke="#111" strokeWidth="9"/>
        <rect x="-105" y="-105" width="210" height="210" rx="18" fill={n===1?"#ff702b":"none"} stroke="#faf7ea" strokeWidth="2"/>
        {n===0 && <g fill="#151618">
          <rect x="-45" y="-20" width="90" height="71" rx="10"/>
          <path d="M-30-18V-36A30 30 0 0 1 30-36V-18" fill="none" stroke="#151618" strokeWidth="14"/>
          <circle r="10" cy="7" fill="#ff702b"/><path stroke="#ff702b" strokeWidth="9" d="M0 8V32"/>
        </g>}
        {[-85,85].flatMap(x=>[-85,85].map(y=><circle key={x+"-"+y} cx={x} cy={y} r="6" fill="#141516" stroke="white"/>))}
      </g>
    </g>)}
  </>;
}

function Controller() {
  return <g transform="translate(300 164) scale(1 .8) rotate(-30)">
    {[0,90,180,270].map(a=><g key={a} transform={"rotate("+a+")"}>
      {Array.from({length:19},(_,i)=><g key={i} transform={"translate("+((i-9)*10)+" 0)"}>
        <path stroke="#542310" opacity=".55" d={"M0-118v-27l"+(i-9)*5+"-46V-320"} fill="none"/>
        <path fill="var(--metal)" stroke="#30180e" d="M-3-90V-131H3V-90Z"/>
      </g>)}
    </g>)}
    <rect x="-103" y="-100" width="206" height="212" rx="8" fill="#050505"/>
    <rect x="-103" y="-106" width="206" height="206" rx="7" stroke="#6b6864" fill="var(--chip)"/>
    <circle cx="-83" cy="-85" r="7" fill="#151515"/>
    <text x="-76" y="-13" fontSize="33" letterSpacing="-2" fontWeight="600" fill="#fff">STM32F4</text>
    <text x="-74" y="15" fontSize="13" fill="#ddd">C11  /  PID  /  CAN</text>
    {Array.from({length:34},(_,i)=><path key={i} stroke="#bbb" strokeWidth={1+(i*7%3)} d={"M"+(i*4-74)+" 36v25"}/>)}
  </g>;
}

function Editor() {
  return <g transform="translate(85 58) skewY(-7)">
    <rect width="425" height="255" rx="10" stroke="#91bafc" fill="#0b1425"/>
    <path stroke="#536381" d="M0 34H425M52 34V255"/>
    {["#ff722c","#ffe2a1","#99dddb"].map((c,i)=><circle key={c} cx={19+i*15} cy="17" r="4" fill={c}/>)}
    {Array.from({length:11},(_,i)=><g key={i} transform={"translate(21 "+(55+17*i)+")"}>
      <text fill="#7491b9" fontSize="10">{i+1}</text>
      <path stroke={i%3?"#80aee7":"#ff8254"} strokeWidth="6" d={"M"+(50+i%3*14)+"-3h"+(36+i*13%60)}/>
      <path stroke="#cfdeec" strokeWidth="6" d={"M"+(96+i%3*14+i*13%60)+"-3h"+(40+i*22%85)}/>
    </g>)}
    <g className="layer" style={{"--shift":"-24px"}}>
      <rect x="219" y="113" width="248" height="155" rx="9" fill="#f6f1e6" stroke="#1d2131" strokeWidth="4"/>
      <path d="M311 151L265 189L311 227M374 151L420 189L374 227" fill="none" stroke="#142137" strokeWidth="14"/>
      <path d="M357 142L327 236" stroke="#ff6825" strokeWidth="14"/>
    </g>
  </g>;
}

const plates = { "ems-cad": Dispatch, qlkhlt: Security, "stm32-embedded": Controller, "devtools-suite": Editor };

export default memo(function ProjectPrint({ id }) {
  const Plate = plates[id];
  return <svg className="print" style={{"--metal":"url(#metal-"+id+")","--chip":"url(#black-"+id+")"}} viewBox="0 0 600 320">
    <defs>
      <linearGradient id={"metal-"+id} x2="1" y2=".6">
        {["#787f89","#fff","#828b99","#fff","#adb5bb"].map((color,i)=><stop key={i} offset={i/4} stopColor={color}/>)}
      </linearGradient>
      <linearGradient id={"black-"+id} x2=".8" y2="1">
        <stop stopColor="#48494a"/><stop offset="1" stopColor="#101112"/>
      </linearGradient>
    </defs>
    <Plate/>
  </svg>;
});
