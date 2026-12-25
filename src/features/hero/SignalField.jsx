import { useEffect, useRef } from "react";

export default function SignalField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;
    const cover = canvas.parentElement;
    const story = cover?.closest(".drive-story");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let frame = 0;
    let width = 0;
    let height = 0;
    let last = -100;
    let cursor = -1;
    let target = -1;
    let inViewport = false;
    let coverHidden = false;

    function isActive() {
      return inViewport && !document.hidden && !coverHidden;
    }

    function syncAttr() {
      canvas.dataset.inView = isActive() ? "true" : "false";
    }

    function stop() {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function schedule() {
      if (isActive() && !frame) frame = requestAnimationFrame(draw);
    }

    function draw(now) {
      frame = 0;
      if (!isActive() || !width || !height) return;
      const intro = reduce.matches ? 1 : Math.min(1, (now - start) / 3500);
      if (intro < 1 || Math.abs(target - cursor) > 0.001) schedule();
      if (now - last < 32 && frame) return;
      last = now;
      cursor += (target - cursor) * 0.16;
      const phase = 5 * (1 - intro) ** 3;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ff702b";
      const columns = Math.ceil(width / (width < 600 ? 7 : 5));
      for (let i = 0; i <= columns; i += 1) {
        const x = i / columns;
        const bump = 0.26 * Math.exp(-55 * (x - cursor) ** 2);
        for (let j = 0; j <= 28; j += 1) {
          const z = j / 28;
          const wave =
            Math.sin(9 * x + 3 * z - phase) * 0.16 +
            Math.cos(15 * x - 2 * z + phase) * 0.085;
          const y = 0.42 + z * 0.43 + wave - bump;
          ctx.globalAlpha = Math.min(0.95, 0.12 + z * 0.27 + bump + Math.max(0, -wave) * 2);
          const size = 1 + z * 0.7;
          ctx.fillRect(width * x, y * height, size, size);
        }
      }
    }

    function resize() {
      const ratio = Math.min(width < 600 ? 1.5 : 2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      last = -100;
      schedule();
    }

    function point(event) {
      if (reduce.matches || event.pointerType === "touch" || !isActive() || !width) return;
      target = event.clientX / width;
      schedule();
    }

    function rest() {
      target = -1;
      cursor = -1;
      schedule();
    }

    function syncLifecycle() {
      coverHidden = Boolean(cover?.inert);
      syncAttr();
      if (!isActive()) {
        stop();
      } else {
        schedule();
      }
    }

    const size = new ResizeObserver(resize);
    const view = new IntersectionObserver(([entry]) => {
      inViewport = Boolean(entry?.isIntersecting);
      syncLifecycle();
    });

    // Observe cover inert/running changes so SignalField stops drawing while the 3D motor is active
    let attrObserver = null;
    if (cover) {
      attrObserver = new MutationObserver(syncLifecycle);
      attrObserver.observe(cover, { attributes: true, attributeFilter: ["inert"] });
    }
    if (story) {
      attrObserver?.observe(story, { attributes: true, attributeFilter: ["data-running"] });
    }

    size.observe(canvas);
    view.observe(canvas);
    document.addEventListener("visibilitychange", syncLifecycle);
    cover?.addEventListener("pointermove", point, { passive: true });
    cover?.addEventListener("pointerleave", rest);
    reduce.addEventListener("change", rest);
    syncAttr();

    return () => {
      stop();
      size.disconnect();
      view.disconnect();
      attrObserver?.disconnect();
      document.removeEventListener("visibilitychange", syncLifecycle);
      cover?.removeEventListener("pointermove", point);
      cover?.removeEventListener("pointerleave", rest);
      reduce.removeEventListener("change", rest);
    };
  }, []);
  return <canvas className="signal-field" ref={ref} data-in-view="false" aria-hidden="true" />;
}
