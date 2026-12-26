import { useEffect, useRef } from "react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import { useTheme } from "@/shared/contexts/themeContext";

const { sin, cos, PI } = Math;
const tau = 2 * PI;

// Each strand follows a closed curve in 3D. Its phase across the bundle
// creates the folds; projection and depth shading share the same camera.
function point(key, t, s) {
  const u = s * 2 - 1;
  if (key === "robotics") {
    // Sweep a helical gear from its bore across the face and down the teeth.
    const z = .32 - .64 * Math.max(0, 2*s - 1);
    const angle = t + .24*z;
    const tooth = Math.max(-1, Math.min(1, 2*cos(12*t)));
    const r = .31 + (.51 + .075*tooth)*Math.min(1, 2*s);
    return [r*cos(angle), r*sin(angle), z];
  }
  if (key === "creative") {
    const r = .68 + .18 * cos(8*t + 2*u) + .13*u;
    return [r*cos(t), r*sin(t), .38*sin(4*t + 2*u)];
  }
  if (key === "embedded") {
    const square = v => Math.sign(v) * Math.abs(v) ** .28;
    const r = .61 + .18 * cos(6*t + 2*u);
    return [r*square(cos(t)), r*square(sin(t)), .58*u];
  }
  if (key === "teaching") {
    const r = .64 + .23*cos(3*t + u);
    return [r*cos(t), r*sin(t), .52*sin(3*t + 1.6*u)];
  }
  const a = 3*t + 1.02*u;
  const radius = .62 + .34*cos(a);
  return [radius*cos(2*t), radius*sin(2*t), .42*sin(a) + .13*u];
}

function sculpture(key, compact) {
  const count = compact ? 54 : 82;
  const steps = compact ? 192 : 288;
  const strands = [];
  for (let i = 0; i < count; i++) {
    const s = i / (count - 1);
    const points = new Float32Array((steps + 1) * 3);
    for (let j = 0; j <= steps; j++) {
      const [x, y, z] = point(key, tau*j/steps, s);
      points[3*j] = x;
      points[3*j + 1] = y;
      points[3*j + 2] = z;
    }
    strands.push(points);
  }
  return strands;
}

function renderer(key, dark, compact, strands) {
  const count = strands.length;
  const colors = {
    development: dark ? ["#33f3fa","#408dfa","#ff336d"] : ["#007988","#3757c1","#e21c54"],
    robotics: dark ? ["#ffdc77","#ff792f","#ff3358"] : ["#ac5000","#df5815","#ac1839"],
    teaching: dark ? ["#aaeaff","#678dff","#caaaff"] : ["#11368e","#2d74e2","#814cea"],
    embedded: dark ? ["#5effbd","#0bb89e","#58dfff"] : ["#057452","#008e88","#233fa5"],
    creative: dark ? ["#ffa978","#ff3064","#ff84ed"] : ["#cf5720","#de0044","#9a209d"],
  };
  return (ctx, size, time, dx, dy) => {
    const base = key === "embedded" ? .91 : .34;
    const pitch = base + .21*sin(time*.71) + dy*.38;
    const yaw = .36*cos(time*.81) + dx*.45;
    const roll = (key === "robotics" ? time*.46 : 0) - .31 + .18*sin(time*.52);
    const cp = cos(pitch), sp = sin(pitch), cy = cos(yaw), sy = sin(yaw);
    const [first, middle, last] = colors[key];
    ctx.clearRect(0,0,size,size);
    ctx.save();
    ctx.translate(size/2, size/2);
    const scale = size * (key === "embedded" ? .375 : .46);
    ctx.scale(scale,scale);
    ctx.rotate(roll);
    const gradient = ctx.createLinearGradient(-.74,-.56,.7,.49);
    gradient.addColorStop(0,first);
    gradient.addColorStop(.47,middle);
    gradient.addColorStop(.91,last);
    ctx.strokeStyle = gradient;
    ctx.lineJoin = "round";
    ctx.globalCompositeOperation = dark ? "lighter" : "multiply";
    for (let i=0; i<count; i++) {
      const line = strands[i];
      ctx.beginPath();
      for (let j=0; j<line.length; j+=3) {
        const x = cy*line[j] + sy*line[j+2];
        const z = cy*line[j+2] - sy*line[j];
        const y = cp*line[j+1] - sp*z;
        const depth = 1/(1-.14*(sp*line[j+1]+cp*z));
        ctx.lineTo(x*depth, y*depth);
      }
      ctx.closePath();
      const edge = i === 0 || i === count-1;
      ctx.lineWidth = (edge ? 1.65 : .82) / (compact ? 150 : 255);
      ctx.globalAlpha = edge ? .93 : .48 + .18*cos(i*.25 - time);
      ctx.stroke();
    }
    ctx.restore();
  };
}

export default function WorldArtwork({ world, paused }) {
  const ref = useRef(null);
  const { isActive } = useAnimationVisibility(ref);
  const reduced = useMotionPreference();
  const { resolvedTheme } = useTheme();
  const phase = useRef(0);
  // Retain only the current mesh across pause, visibility, theme and size changes.
  const mesh = useRef(null);

  useEffect(() => {
    if (!isActive) return;
    const canvas = ref.current.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame, last, render, compact;
    let x = 0, y = 0, tx = 0, ty = 0;
    function resize() {
      const width = canvas.clientWidth;
      const size = Math.min(1250, Math.round(width * Math.min(devicePixelRatio, 2)));
      if (!size) return;
      const nextCompact = width < 450;
      if (render && canvas.width === size && compact === nextCompact) return;
      if (canvas.width !== size || canvas.height !== size) canvas.width = canvas.height = size;
      if (!render || compact !== nextCompact) {
        compact = nextCompact;
        if (mesh.current?.world !== world || mesh.current.compact !== compact) {
          mesh.current = { world, compact, strands: sculpture(world, compact) };
        }
        render = renderer(world, resolvedTheme === "dark", compact, mesh.current.strands);
      }
      render(ctx, size, phase.current, x, y);
    }
    function tick(now) {
      if (render && now - last >= 32) {
        phase.current += Math.min(64, now - last) * .00068;
        last = now;
        x += (tx - x) * .12;
        y += (ty - y) * .12;
        render(ctx, canvas.width, phase.current, x, y);
      }
      frame = requestAnimationFrame(tick);
    }
    function move(event) {
      if (event.pointerType === "touch") return;
      tx = event.offsetX / canvas.clientWidth - .5;
      ty = event.offsetY / canvas.clientHeight - .5;
    }
    function reset() { tx = ty = 0; }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (!paused && !reduced) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
      canvas.addEventListener("pointermove",move);
      canvas.addEventListener("pointerleave",reset);
    }
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove",move);
      canvas.removeEventListener("pointerleave",reset);
    };
  }, [world, isActive, paused, reduced, resolvedTheme]);

  return (
    <div className="world-art" ref={ref} aria-hidden="true">
      <div key={world} className="world-reveal">
        <canvas />
      </div>
    </div>
  );
}
