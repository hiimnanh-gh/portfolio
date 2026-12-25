// One shared axonometric projection keeps furniture and room hit areas aligned.
const point = (x, y, z) => [x-y, (x+y)*.52-z].join(",");
const floor = "matrix(1 .52 -1 .52 0 0)";

function Block({ at, size, color }) {
  const [x,y,z] = at;
  const [w,d,h] = size;
  const a = point(0,0,h), b = point(w,0,h), c = point(w,d,h), e = point(0,d,h);
  return (
    <g transform={`translate(${point(x,y,z)})`} fill={color} stroke="#092a2d" strokeOpacity=".28" strokeWidth=".65">
      <polygon points={`${a} ${b} ${c} ${e}`} />
      <path d={`M${e} L${c} ${point(w,d,0)} ${point(0,d,0)}Z`} />
      <path d={`M${b} L${c} ${point(w,d,0)} ${point(w,0,0)}Z`} />
      <path fill="#002433" fillOpacity=".21" stroke="none" d={`M${e} L${c} ${point(w,d,0)} ${point(0,d,0)}Z`} />
      <path fill="#001627" fillOpacity=".43" stroke="none" d={`M${b} L${c} ${point(w,d,0)} ${point(w,0,0)}Z`} />
    </g>
  );
}

function Plant({ x, y }) {
  return (
    <g transform={`translate(${point(x,y,0)})`}>
      <Block at={[-7,-7,0]} size={[14,14,14]} color="#efae75" />
      {[-55,-22,12,48].map(angle =>
        <ellipse key={angle} transform={`translate(0 -13) rotate(${angle})`} cy="-11" rx="5" ry="14" fill={angle > 0 ? "#51bc92" : "#1d856d"} />
      )}
    </g>
  );
}

function Screen({ x, y, z, width, on }) {
  return (
    <g transform={`translate(${point(x,y,z)}) skewY(27.47)`}>
      <rect width={width} height={width*.58} rx="2" fill="#102732" stroke="#738d97" />
      <rect x="2" y="2" width={width-4} height={width*.58-4} fill={on ? "url(#house-screen)" : "#071920"} />
      {on && <path d={`M6 7h${width*.48}M6 12h${width*.25}M6 17h${width*.38}`} stroke="#eeffed" strokeWidth="2" />}
    </g>
  );
}

function Furniture({ room, on }) {
  switch (room) {
    case "kitchen":
      return <>
        <Block at={[6,8,0]} size={[126,26,29]} color="#578083" />
        <Block at={[5,7,29]} size={[128,28,4]} color="#e1e8db" />
        <Block at={[6,36,0]} size={[26,78,32]} color="#dce7d9" />
        <Block at={[43,11,33]} size={[44,21,2]} color="#21323c" />
        <Block at={[40,5,59]} size={[49,19,7]} color="#aac1c8" />
        <Block at={[43,24,60]} size={[43,1,3]} color={on ? "#62ffe4" : "#234044"} />
        <Block at={[106,9,33]} size={[20,18,2]} color="#53717c" />
        <Block at={[64,70,0]} size={[51,28,26]} color="#1b5654" />
        <Block at={[60,67,26]} size={[59,34,4]} color="#e9ac76" />
        {[67,95].map(x => <Block key={x} at={[x,107,0]} size={[15,15,16]} color="#ffd398" />)}
      </>;
    case "study":
      return <>
        <Block at={[22,13,0]} size={[19,29,25]} color="#618c8c" />
        <Block at={[104,13,0]} size={[7,29,25]} color="#618c8c" />
        <Block at={[20,12,25]} size={[94,32,4]} color="#dea672" />
        <Screen x={41} y={21} z={61} width={52} on={on} />
        <Block at={[53,32,29]} size={[30,8,2]} color="#24404b" />
        <Block at={[54,57,0]} size={[26,24,16]} color="#183540" />
        <Block at={[54,78,15]} size={[26,5,26]} color="#246d69" />
        <Plant x={126} y={38} />
      </>;
    case "bedroom":
      return <>
        <Block at={[9,32,0]} size={[103,74,13]} color="#b68867" />
        <Block at={[9,32,13]} size={[7,74,23]} color="#bf895e" />
        <Block at={[16,32,13]} size={[96,74,8]} color="#fff4dc" />
        {[38,71].map(y => <Block key={y} at={[19,y,21]} size={[19,28,5]} color="#fff9ec" />)}
        <Block at={[46,31,18]} size={[67,76,8]} color="#6ca6bb" />
        <Block at={[85,31,26]} size={[13,76,1]} color="#aecdd6" />
        <Block at={[9,111,0]} size={[21,19,18]} color="#cb9165" />
        <Block at={[14,115,18]} size={[11,11,14]} color={on ? "#fff4b0" : "#566d78"} />
        {on && <circle cx="-101" cy="46" r="30" fill="url(#house-glow)" />}
      </>;
    default:
      return <>
        <Block at={[22,33,0]} size={[101,86,1]} color="#9db6ae" />
        <Block at={[25,9,0]} size={[88,17,14]} color="#895a41" />
        <Screen x={33} y={19} z={57} width={71} on={on} />
        <Plant x={127} y={23} />
        <Block at={[40,52,1]} size={[53,23,12]} color="#e7b881" />
        <Block at={[18,87,1]} size={[105,37,15]} color="#217369" />
        {[24,56,88].map(x => <Block key={x} at={[x,87,16]} size={[30,29,5]} color="#50b6a1" />)}
        <Block at={[18,116,15]} size={[105,9,20]} color="#349889" />
        {[18,115].map(x => <Block key={x} at={[x,87,16]} size={[8,29,12]} color="#49aa94" />)}
      </>;
  }
}

const origins = { kitchen: [0,0], bedroom: [0,150], study: [150,0], living: [150,150] };

export default function HousePlan({ daylight, rooms, selected, choose, copy }) {
  return (
    <svg className="house-plan" viewBox="0 0 660 444" role="group" aria-label={copy.plan}>
      <defs>
        <linearGradient id="house-screen" x2="1" y2="1">
          <stop stopColor="#286795"/><stop offset="1" stopColor="#47ebc1"/>
        </linearGradient>
        <radialGradient id="house-glow">
          <stop stopColor="#fffaca" stopOpacity=".95"/><stop offset="1" stopColor="#ffc561" stopOpacity="0"/>
        </radialGradient>
        <pattern id="house-wood" patternUnits="userSpaceOnUse" width="54" height="16">
          <path d="M0 0H54M0 8H54M12 0V8M39 8V16" stroke="#402f18" opacity=".25" fill="none" />
        </pattern>
      </defs>
      <g transform="translate(330 90)">
        <Block at={[-6,-6,-15]} size={[312,312,14]} color="#38525d" />
        {Object.entries(origins).map(([room, [x,y]]) => (
          <g key={room} transform={`translate(${point(x,y,0)})`}
            className="house-room" data-lit={rooms[room].light} data-selected={room === selected}
            onClick={() => choose(room)} aria-hidden="true">
            <g transform={floor}>
              <rect width="150" height="150" className="house-floor" />
              <rect width="150" height="150" fill="#fff6de" opacity={daylight * .52} />
              <rect width="150" height="150" fill="url(#house-wood)" />
            </g>
            <Block at={[0,0,0]} size={[150,6,y ? 14 : 69]} color={y ? "#90ada8" : "#c5d5ca"} />
            <Block at={[0,0,0]} size={[6,150,x ? 14 : 69]} color={x ? "#90ada8" : "#a5c4c1"} />
            {!x && <g transform="translate(-6 3) skewY(-27.47)">
              <rect x="-119" y="-56" width="76" height="35" fill={`hsl(194 65% ${22 + daylight * 64}%)`} stroke="#e2f2ea" strokeWidth="4" />
              <path d="M-81-56v35" stroke="#e2f2ea" strokeWidth="4" />
            </g>}
            <path className="house-edge" d="M0 0L150 78 0 156 -150 78Z" fill="none" />
            <Furniture room={room} on={rooms[room].device} />
          </g>
        ))}
      </g>
    </svg>
  );
}
