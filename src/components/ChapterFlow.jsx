import { useEffect, useRef } from "react";
import "./chapter-flow.css";

const tau = 2 * Math.PI;
const clamp = n => Math.max(0, Math.min(1, n));

// Scroll positions the chapter. Only the ribbon and its marker oscillate.
function paint(ctx, width, height, progress, chapter, colour, time) {
  const p = progress * progress * (3 - 2 * progress);
  const direction = chapter % 2 ? 1 : -1;
  const phase = (p - .5) * 3.8 + chapter * 1.17;
  const segments = Math.ceil(width / 6);
  const strands = width < 700 ? 25 : 43;
  const path = new Path2D();
  const spine = [];
  const amp = height * (.11 + .12 * Math.sin(p * Math.PI));
  path.moveTo(0, height);
  for (let i = 0; i <= segments; i++) {
    const x = i / segments;
    const u = direction > 0 ? x : 1-x;
    const wave = u * tau;
    const ripple = .042 * Math.sin(wave*1.25 - time*1.95)
      + .012 * Math.sin(wave*2.5 + time*3.4);
    const y = height * (.69 - .38*p + ripple) + amp * (
      .78 * Math.sin(wave + phase) + .21 * Math.cos(wave * 2 - phase)
    );
    const twist = wave * (chapter === 1 ? 1.45 : 1) - phase * 1.7 + .16 * Math.sin(time*1.6 + wave);
    const spread = height * .174 * Math.cos(twist);
    const curl = height * .06 * Math.sin(twist);
    spine.push({ x:x*width, y, spread, curl });
    path.lineTo(x*width, y);
  }
  path.lineTo(width, height);
  path.closePath();
  ctx.clearRect(0,0,width,height);
  // The next chapter rises behind the moving edge, like a paper cut-out.
  if (chapter < 5) {
    const size = Math.min(height*.72, width*.31);
    ctx.save();
    ctx.fillStyle = direction === 1 ? "#f4f1ea" : "#161614";
    ctx.font = "600 " + size + "px 'Be Vietnam Pro',sans-serif";
    ctx.letterSpacing = -size*.085 + "px";
    ctx.textAlign = "center";
    const x = width * (.5 + direction * (p-.5)*.46);
    const baseline = height * (.66 - .13 * (p-.5));
    ctx.fillText("0"+chapter,x,baseline);
    ctx.clip(path);
    ctx.strokeStyle = direction === 1 ? "#161614" : "#f4f1ea";
    ctx.fillStyle = colour;
    ctx.fillRect(0,0,width,height);
    ctx.lineWidth = Math.max(1,size*.007);
    ctx.strokeText("0"+chapter,x,baseline);
    ctx.restore();
  } else {
    ctx.fillStyle = colour;
    ctx.fill(path);
  }

  const metal = ctx.createLinearGradient(0,0,width,0);
  for (let i=0; i<=64; i++) {
    const x = i/64;
    const shine = (.5 + .5*Math.cos((x*direction - p*.8)*tau*2.3 + chapter))**5;
    metal.addColorStop(x, "rgb(255," + (95+136*shine) + "," + (26+170*shine) + ")");
  }
  ctx.lineWidth = Math.max(1, height / strands * .17);
  ctx.strokeStyle = metal;
  for (let i=0; i<strands; i++) {
    const offset = 2*i/(strands-1) - 1;
    ctx.beginPath();
    for (const point of spine) {
      ctx.lineTo(point.x, point.y + point.spread*offset + point.curl*offset*offset);
    }
    ctx.globalAlpha = .58 + .42*Math.abs(offset);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // A travelling point of light marks the hand-off between sections.
  const cursor = spine[Math.round(clamp((direction === 1 ? p : 1-p)*1.55-.275)*segments)];
  if (cursor.x <= 0 || cursor.x >= width) return;
  const r = Math.min(height*.05,13);
  ctx.beginPath();
  ctx.arc(cursor.x,cursor.y,r,0,tau);
  ctx.fillStyle = "#151515";
  ctx.fill();
  ctx.strokeStyle = "#ff722b";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cursor.x,cursor.y,r*.42,0,tau);
  ctx.fillStyle = "#fff8e4";
  ctx.fill();
}

export default function ChapterFlow({ chapter }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    let frame = 0, visible = false, width, height;
    let last = 0, time = 0, progress = .5, dirty = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const colour = getComputedStyle(node).getPropertyValue("--out").trim();
    function draw(now) {
      frame = 0;
      if (!visible || document.hidden || !width || !height) return;
      if (!reduced.matches) {
        frame = requestAnimationFrame(draw);
        // Cap idle rendering near 30 fps, but respond immediately to scroll.
        if (!dirty && now - last < 32) return;
        if (last) time += Math.min(now - last, 80) / 1000;
        last = now;
      }
      if (dirty) {
        progress = reduced.matches ? .5 :
          clamp((innerHeight - node.getBoundingClientRect().top)/(innerHeight + height - 68));
        dirty = false;
      }
      paint(ctx,width,height,progress,chapter,colour,reduced.matches ? 0 : time);
    }
    function refresh() {
      dirty = true;
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    }
    function listen() {
      window.removeEventListener("scroll",refresh);
      cancelAnimationFrame(frame);
      frame = last = 0;
      if (!visible || document.hidden) return;
      if (!reduced.matches) window.addEventListener("scroll",refresh,{ passive:true });
      refresh();
    }
    document.addEventListener("visibilitychange",listen);
    document.fonts.addEventListener("loadingdone",refresh);
    const resize = new ResizeObserver(()=>{
      width = node.clientWidth;
      height = node.clientHeight;
      const ratio = Math.min(2, devicePixelRatio);
      node.width = width * ratio;
      node.height = height * ratio;
      ctx.setTransform(ratio,0,0,ratio,0,0);
      refresh();
    });
    const observer = new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      listen();
    }, {rootMargin:"-68px 0px 0px"});
    resize.observe(node);
    observer.observe(node);
    reduced.addEventListener("change",listen);
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.fonts.removeEventListener("loadingdone",refresh);
      reduced.removeEventListener("change",listen);
      window.removeEventListener("scroll",refresh);
      document.removeEventListener("visibilitychange",listen);
    };
  },[chapter]);

  return <canvas ref={ref} aria-hidden="true" className="chapter-flow" data-flow={chapter}/>;
}
