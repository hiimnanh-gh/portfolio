import { useEffect, useRef } from "react";

export default function SignalField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const cover = canvas.parentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let frame, width, height, last = -100;
    let cursor = -1, target = -1, active = false;

    function schedule() {
      if (active && !frame) frame = requestAnimationFrame(draw);
    }
    function draw(now) {
      frame = 0;
      const intro = reduce.matches ? 1 : Math.min(1, (now - start) / 3500);
      if (intro < 1 || Math.abs(target - cursor) > .001) schedule();
      if (now - last < 32 && frame) return;
      last = now;
      cursor += (target - cursor) * .16;
      const phase = 5 * (1 - intro) ** 3;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ff702b";
      const columns = Math.ceil(width / 5);
      for (let i = 0; i <= columns; i++) {
        const x = i / columns;
        const bump = .26 * Math.exp(-55 * (x - cursor) ** 2);
        for (let j = 0; j <= 28; j++) {
          const z = j / 28;
          const wave = Math.sin(9 * x + 3 * z - phase) * .16 +
            Math.cos(15 * x - 2 * z + phase) * .085;
          const y = .42 + z * .43 + wave - bump;
          ctx.globalAlpha = Math.min(.95, .12 + z * .27 + bump + Math.max(0, -wave) * 2);
          const size = 1 + z * .7;
          ctx.fillRect(width * x, y * height, size, size);
        }
      }
    }
    function resize() {
      const ratio = Math.min(2, devicePixelRatio);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      last = -100;
      schedule();
    }
    function point(event) {
      if (reduce.matches || event.pointerType === "touch") return;
      target = event.clientX / width;
      schedule();
    }
    function rest() {
      target = cursor = -1;
      schedule();
    }
    const size = new ResizeObserver(resize);
    const view = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      schedule();
    });
    size.observe(canvas);
    view.observe(canvas);
    cover.addEventListener("pointermove", point);
    cover.addEventListener("pointerleave", rest);
    reduce.addEventListener("change", rest);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      cover.removeEventListener("pointermove", point);
      cover.removeEventListener("pointerleave", rest);
      reduce.removeEventListener("change", rest);
    };
  }, []);
  return <canvas className="signal-field" ref={ref} aria-hidden="true" />;
}
