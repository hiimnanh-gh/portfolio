import { useEffect, useRef, useState } from "react";
import { RotateCcw, PenLine, Eraser, Pause, Play } from "lucide-react";
import "./plotter.css";

// Original lettering in plotter coordinates. Each path is a separate pen stroke.
const strokes = [
  "M68 193 C69 149 192 56 224 76 C244 90 107 281 120 251 C136 209 171 77 188 80 C210 82 192 265 223 244 C254 222 347 18 368 49 C387 78 239 241 250 234 L294 195",
  "M339 194 C324 163 256 241 289 237 Q311 235 344 187 C326 228 287 349 245 336 C208 324 311 260 381 191 C355 237 361 257 415 189 C375 273 442 218 461 186 C422 252 471 234 506 182 C481 236 431 347 394 326 C363 306 521 234 546 208 C598 158 540 178 531 214 C523 249 573 232 612 183 L584 235 Q659 155 635 202 C600 269 689 212 730 178",
  "M544 164 L580 142 L591 161",
  "M659 272 C738 190 893 24 892 62 C891 98 815 256 842 243 C863 232 902 207 920 182 L891 232 C920 204 967 157 944 201 C917 252 963 230 1004 175 C1071 85 1072 48 1046 78 Q1017 106 974 235 Q1054 151 1023 208 C990 267 1100 179 1136 196",
  "M692 210 Q770 176 940 158",
  "M147 307 C369 267 824 256 1046 251 Q1090 250 1023 268 L785 319 Q934 294 1110 296",
];

function Pulley({ x }) {
  return <g transform={"translate("+x+" 42)"}>
    <circle r="32" fill="#080e13" stroke="#74818d"/>
    <circle r="25" fill="url(#steel)" />
    <circle r="20" fill="#172330" stroke="#081018" strokeWidth="2"/>
    <g data-wheel="">
      <circle r="15" stroke="#82909b" fill="none" strokeWidth="5" strokeDasharray="1.5 4.39"/>
      <path d="M0 -22V-10" stroke="#ff7838" strokeWidth="4"/>
      <path d="M-8 0L-4-7H4L8 0L4 7H-4Z" fill="url(#steel)"/>
      <circle r="3" fill="#11161d"/>
    </g>
  </g>;
}

export default function Plotter({ lang, note }) {
  const vi = lang === "vi";
  const plot = useRef(null);
  const api = useRef(null);
  const [mode,setMode] = useState("done");

  useEffect(()=>{
    const svg = plot.current;
    const pen = svg.querySelector("[data-pen]");
    const cables = svg.querySelectorAll("line");
    const wheels = svg.querySelectorAll("[data-wheel]");
    const ink = svg.querySelector("[data-ink]");
    const sketch = svg.querySelector("[data-sketch]");
    const position = svg.parentElement.querySelector("output");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let total = 0;
    // Reserve travel time between strokes without drawing connecting lines.
    const lift = 110;
    const paths = Array.from(ink.children, (path,i)=>{
      if (i) total += lift;
      const length = path.getTotalLength();
      const start = total;
      total += length;
      path.style.strokeDasharray = String(length);
      return { path, start, length, origin:path.getPointAtLength(0) };
    });
    let frame, last, elapsed = 0, visible = false, started = false;
    let pointer = null, current = "done", drawing = "";
    function switchTo(next) {
      current = next;
      setMode(next);
    }
    function move(x,y) {
      pen.setAttribute("transform","translate("+x+" "+y+")");
      cables.forEach((line,i)=>{
        line.setAttribute("x2",x);
        line.setAttribute("y2",y-15);
        const distance = Math.hypot(x-(i?1158:42),y-57);
        wheels[i].setAttribute("transform","rotate("+distance*(i?-2:2)+")");
      });
      position.textContent = "X "+Math.round(x).toString().padStart(4,"0")+"   Y "+Math.round(y).toString().padStart(3,"0");
    }
    function render(progress) {
      const distance = progress*total;
      let point;
      for (const {path,start,length,origin} of paths) {
        const local = Math.min(length,Math.max(0,distance-start));
        path.style.strokeDashoffset = String(length-local);
        if (distance>=start) point = path.getPointAtLength(local);
        else if (start-distance < lift) {
          const t = (start-distance)/lift;
          point = {x:origin.x+(point.x-origin.x)*t, y:origin.y+(point.y-origin.y)*t};
        }
      }
      move(point.x,point.y);
    }
    function tick(now) {
      frame = 0;
      if (!visible || current!=="playing") return;
      elapsed += last ? Math.min(64,now-last) : 0;
      last = now;
      const t = Math.min(1,elapsed/4100);
      render(t);
      if (t===1) switchTo("done");
      else frame = requestAnimationFrame(tick);
    }
    function action(next) {
      started = true;
      cancelAnimationFrame(frame);
      last = 0;
      pointer = null;
      if (next==="draw") {
        ink.style.visibility = "hidden";
        drawing = "";
        sketch.removeAttribute("d");
        move(600,202);
      } else if (next==="replay") {
        ink.style.visibility = "visible";
        sketch.removeAttribute("d");
        elapsed = 0;
        next = reduce.matches ? "done" : "playing";
        render(next==="done"?1:0);
      }
      switchTo(next);
      if (next==="playing" && visible) frame = requestAnimationFrame(tick);
    }
    api.current = action;
    function trace(e) {
      if (pointer!==e.pointerId) return;
      const point = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      const x = Math.round(Math.max(22,Math.min(1178,point.x)));
      const y = Math.round(Math.max(36,Math.min(394,point.y)));
      const end = "L"+x+" "+y;
      if (e.type==="pointerdown") drawing += "M"+x+" "+y;
      else if (drawing.endsWith(end)) return;
      drawing += end;
      sketch.setAttribute("d",drawing);
      move(x,y);
    }
    function down(e) {
      if (current!=="draw" || pointer!==null || e.button!==0) return;
      pointer = e.pointerId;
      svg.setPointerCapture(pointer);
      trace(e);
    }
    function up(e) {
      if (e.pointerId===pointer) pointer = null;
    }
    const observer = new IntersectionObserver(([entry])=>{
      visible = entry.intersectionRatio >= .25;
      if (!visible) {
        cancelAnimationFrame(frame);
        last = 0;
      } else if (!started) action("replay");
      else if (current==="playing") frame = requestAnimationFrame(tick);
    },{threshold:.25});
    function preference() {
      if (reduce.matches && current!=="draw") action("replay");
    }
    render(1);
    observer.observe(svg);
    reduce.addEventListener("change",preference);
    svg.addEventListener("pointerdown",down);
    svg.addEventListener("pointermove",trace);
    svg.addEventListener("lostpointercapture",up);
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduce.removeEventListener("change",preference);
      svg.removeEventListener("pointerdown",down);
      svg.removeEventListener("pointermove",trace);
      svg.removeEventListener("lostpointercapture",up);
    };
  },[]);

  const playing = mode==="playing", paused = mode==="paused", manual = mode==="draw";
  return <footer className="plotter" data-manual={manual}>
    <div className="plotter-head">
      <span><i/>XY / {vi?"Máy vẽ dây":"Cable plotter"}</span>
      <output aria-live="off"/>
    </div>
    <svg preserveAspectRatio={manual?"none":"xMidYMid meet"} ref={plot} className="plotter-bed" viewBox="0 0 1200 410" role="img"
      aria-label={manual ? (vi?"Bảng vẽ tự do":"Sketch pad") : "Nguyên Anh"}>
      <defs>
        <linearGradient id="steel" x2=".8" y2="1">
          <stop stopColor="#84909d"/><stop offset=".3" stopColor="#f7f6ea"/>
          <stop offset=".6" stopColor="#627180"/><stop offset="1" stopColor="#dce2e4"/>
        </linearGradient>
        <pattern id="plot-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" stroke="#a6cfeb" opacity=".14" fill="none"/>
        </pattern>
        <pattern id="ticks" width="60" height="16" patternUnits="userSpaceOnUse">
          <path d="M1 16V1M11 16V10M21 16V10M31 16V6M41 16V10M51 16V10" stroke="#9bb5c2"/>
        </pattern>
      </defs>
      <rect width="1200" height="410" fill="url(#plot-grid)"/>
      <rect y="384" width="1200" height="16" fill="url(#ticks)"/>
      <path d="M0 238H1200M600 0V380" stroke="#9ab4c5" strokeDasharray="3 8" opacity=".5"/>
      <g stroke="#fff5df" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g data-ink="">{strokes.map((d,i)=><path key={d} d={d} stroke={i===5?"#ff7535":undefined}/>)}</g>
        <path data-sketch=""/>
      </g>
      {[42,1158].map(x=><line key={x} x1={x} y1="42" stroke="#adc2ce" strokeWidth="1.6" opacity=".78"/>)}
      <Pulley x={42}/><Pulley x={1158}/>
      <g data-pen="">
        <path d="M-21 -20L0 4L21-20Z" fill="url(#steel)" stroke="#04090d" strokeWidth="2"/>
        <circle cy="-18" r="19" fill="#ff722e" stroke="#131a20" strokeWidth="3"/>
        <circle cy="-18" r="12" fill="url(#steel)"/>
        <circle cy="-18" r="7" fill="#0b141a"/>
        <circle r="4" fill="#ff813c"/>
      </g>
    </svg>
    <div className="plotter-bar">
      <p>{manual ? (vi?"Kéo trên lưới để vẽ":"Drag on the grid to sketch") : note}</p>
      <div>
        <button type="button" onClick={()=>api.current(playing?"paused":paused?"playing":"replay")}>
          {playing?<Pause/>:paused?<Play/>:<RotateCcw/>}
          {playing?(vi?"Tạm dừng":"Pause"):paused?(vi?"Tiếp tục":"Resume"):manual?(vi?"Khôi phục":"Restore"):(vi?"Vẽ lại":"Replay")}
        </button>
        <button type="button" onClick={()=>api.current("draw")}>
          {manual?<Eraser/>:<PenLine/>}{manual?(vi?"Xóa nét":"Clear"):(vi?"Tự vẽ":"Sketch")}
        </button>
      </div>
    </div>
  </footer>;
}
