import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const tau = Math.PI * 2;
const { cos, sin } = Math;

// Reuse the same sampling grid so a point keeps its identity across forms.
function surface(mode, u, v) {
  const a = u * tau, b = v * tau;
  switch (mode) {
    case 0: {
      const r = .56 + .24 * cos(3*a) + .115 * cos(b);
      return [r*cos(2*a), r*sin(2*a), .32*sin(3*a) + .115*sin(b)];
    }
    case 1:
      return [(u-.5)*1.36, (Math.floor(v*4)-1.5)*.36, (v*4%1-.5)*1.36];
    case 2:
      return [(u-.5)*1.7, .37*sin(2*a+b)*sin(a/2), (v-.5)*1.4];
    default: {
      const r = .74 + .09*cos(a*8)*sin(b*2);
      return [r*cos(a)*sin(b/2), r*cos(b/2), r*sin(a)*sin(b/2)];
    }
  }
}

function Cloud({ mode }) {
  const canvas = useRef(null);
  const select = useRef(null);
  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame, visible, current = 0, start = 0;
    let targetX = 0, targetY = 0, x = 0, y = 0;
    const forms = new Map();
    function sample(index) {
      if (!forms.has(index)) {
        forms.set(index, Array.from({length: 144*44}, (_,i) =>
          surface(index, (i%144)/144, Math.floor(i/144)/44)));
      }
      return forms.get(index);
    }
    let from, to, points;
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    function draw(now) {
      frame = 0;
      if (!visible) return;
      if (!points) {
        to = sample(current);
        points = to.map(p=>p.slice());
        from = to;
      }
      const t = reduce.matches ? 1 : 1 - Math.max(0, 1-(now-start)/950)**4;
      x += (targetX-x)*.1;
      y += (targetY-y)*.1;
      const a = .5 + x + (1-t)*2, b = -.53 + y;
      const ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
      const w = node.width, h = node.height;
      ctx.clearRect(0,0,w,h);
      const scale = Math.min(w,h) * .46;
      for (let i=0; i<points.length; i++) {
        const p = points[i];
        for (let j=0;j<3;j++) p[j] = from[i][j] + (to[i][j]-from[i][j])*t;
        const z = p[2]*ca - p[0]*sa;
        const depth = p[1]*sb + z*cb;
        const r = scale*(.008 + depth*.004);
        ctx.globalAlpha = Math.max(.12,.65 + depth*.52);
        ctx.fillStyle = i%144<29 || depth>.53 ? "#ff732b" : "#ffe9cb";
        ctx.fillRect(w/2 + (p[0]*ca+p[2]*sa)*scale, h/2 + (p[1]*cb-z*sb)*scale, r,r);
      }
      if (t<1 || Math.abs(targetX-x)+Math.abs(targetY-y)>.002) schedule();
    }
    select.current = index => {
      if (index===current) return;
      current = index;
      if (points) {
        from = points.map(p=>p.slice());
        to = sample(index);
        start = performance.now();
      }
      schedule();
    };
    function move(e) {
      if (reduce.matches || e.pointerType==="touch") return;
      const bounds = node.getBoundingClientRect();
      targetX = ((e.clientX-bounds.left)/bounds.width-.5)*2.6;
      targetY = ((e.clientY-bounds.top)/bounds.height-.5)*1.6;
      schedule();
    }
    function reset() {
      targetX = targetY = 0;
      if (reduce.matches) x = y = 0;
      schedule();
    }
    const size = new ResizeObserver(()=>{
      const ratio = Math.min(devicePixelRatio,2);
      node.width = node.clientWidth*ratio;
      node.height = node.clientHeight*ratio;
      schedule();
    });
    const view = new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      schedule();
    });
    view.observe(node);
    size.observe(node);
    node.addEventListener("pointermove",move);
    node.addEventListener("pointerleave",reset);
    reduce.addEventListener("change",reset);
    return ()=>{
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      node.removeEventListener("pointermove",move);
      node.removeEventListener("pointerleave",reset);
      reduce.removeEventListener("change",reset);
    };
  },[]);
  useEffect(()=>select.current?.(mode),[mode]);
  return <canvas ref={canvas} aria-hidden="true"/>;
}

export default function SkillScope({ groups }) {
  const [mode, setMode] = useState(0);
  return <div className="scope">
    <div className="scope-figure" aria-hidden="true">
      <Cloud mode={mode}/>
      <span>FIG. 0{mode+1} / {groups[mode].id.toUpperCase()}</span>
      <b>+</b>
    </div>
    <div className="scope-menu">
      {groups.map(({id,title,skills},i)=>
        <div key={id} data-selected={i===mode}>
          <h3><button type="button" aria-pressed={i===mode}
            onPointerMove={e=>{ if (mode!==i && e.pointerType==="mouse" && (e.movementX || e.movementY)) setMode(i); }}
            onClick={()=>setMode(i)} onFocus={()=>setMode(i)}>
            <small>0{i+1}</small>{title}<ArrowUpRight aria-hidden="true"/>
          </button></h3>
          <ul>{skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
        </div>
      )}
    </div>
  </div>;
}
