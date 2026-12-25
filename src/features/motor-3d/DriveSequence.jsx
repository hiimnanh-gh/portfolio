import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowDownRight, ArrowDown, Undo2, Play, Pause, MoveUpRight } from "lucide-react";
import ScanText from "@/shared/motion/ScanText";
import ActionLabel from "@/shared/ui/ActionLabel";
import { ROUTES } from "@/shared/routes/routePaths";
import "./drive.css";

const clamp = (n) => Math.max(0, Math.min(1, n));
function ramp(start, end, value) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export default function DriveSequence({
  copy,
  nextTo = ROUTES.development,
  children,
}) {
  const story = useRef(null);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const motor = useRef(null);
  const launch = useRef(null);

  useEffect(() => {
    motor.current?.(running, paused);
  }, [running, paused]);
  const display = useRef(null);
  const amount = useRef(null);
  const reset = useRef(null);

  useEffect(() => {
    const section = story.current;
    const pin = section.firstElementChild;
    const scene = display.current;
    const surface = scene.querySelector("canvas");
    const cover = pin.querySelector(".cover");
    const arm = pin.querySelector(".arm-study");
    const copyBlock = pin.querySelector(".cover-copy");
    const readout = scene.querySelector("output");
    const slider = amount.current;
    const restore = reset.current;
    const media = matchMedia("(prefers-reduced-motion: reduce), (max-height: 540px)");
    const abort = new AbortController();
    const { signal } = abort;
    let renderer;
    let frame = 0;
    let observer;
    let visible = false, inViewport = false;
    let orbitPaused = false, orbitTime = 0, orbit = 0;
    let scrollDirty = true;
    let dirty = true;
    let travel, origin, end, width;
    let angle = 0, pitch = 0, override = null;
    let drag, previous, lastScroll = -1;
    let powered = false;
    let rotation = 0;
    let lastTime = 0;
    const entry = section.querySelector(".motor-launch");

    function switchPower(value, pause = orbitPaused) {
      orbitPaused = pause;
      orbitTime = 0;
      powered = value;
      lastTime = 0;
      schedule();
    }
    motor.current = switchPower;

    function layout() {
      const base = pin.getBoundingClientRect();
      const photo = arm.getBoundingClientRect();
      const bounds = scene.getBoundingClientRect();
      const narrow = base.width < 900;
      travel = Math.max(1, section.offsetHeight - pin.offsetHeight);
      origin = {
        x: photo.left - base.left + photo.width * 0.114,
        y: photo.top - base.top + photo.height * 0.727,
        size: photo.width * 0.17,
      };
      width = narrow
        ? Math.min(base.width * 1.015, bounds.height * 0.61)
        : Math.min(bounds.width * 0.615, bounds.height * 1.02);
      end = {
        x: bounds.width * (narrow ? 0.5 : 0.666),
        y: bounds.height * (narrow ? 0.66 : 0.47),
      };
      scene.style.setProperty("--diameter", width + "px");
      entry.style.left = origin.x + "px";
      entry.style.top = origin.y + "px";
      entry.style.setProperty("--ring", origin.size * 0.92 + "px");
      dirty = false;
    }

    function render(now) {
      frame = 0;
      if (!visible || !renderer) return;
      if (dirty) layout();
      const reduced = media.matches;
      const progress = reduced ? 1 : scrollDirty ? clamp((68 - section.getBoundingClientRect().top) / travel) : lastScroll;
      scrollDirty = false;
      if (lastScroll !== -1 && progress !== lastScroll) override = null;
      lastScroll = progress;
      const emerge = ramp(0.065, 0.49, progress);
      const fade = ramp(0.08, 0.32, progress);
      const reveal = ramp(0.31, 0.49, progress);
      const expand = override ?? (reduced ? 0.72 : ramp(0.47, 0.935, progress));
      const show = progress > 0.35;
      const orbiting = !reduced && !orbitPaused && !drag && progress >= 0.49;
      if (orbiting) {
        schedule();
        if (!orbitTime) orbitTime = now;
        const elapsed = now - orbitTime;
        if (elapsed >= 32) {
          orbit = (orbit + Math.min(elapsed, 100) * Math.PI / 10000) % (2 * Math.PI);
          orbitTime = now;
        } else if (previous && progress === previous.progress && expand === previous.expand && !powered) return;
      } else orbitTime = 0;
      if (powered && show) {
        if (lastTime) rotation = (rotation + Math.PI * Math.min(100, now - lastTime) / 1000) % (Math.PI * 2);
        lastTime = now;
        scene.style.setProperty("--phase", -rotation / (Math.PI * 2));
        schedule();
      } else if (powered) {
        switchPower(false);
        setRunning(false);
      }
      const x = origin.x + (end.x - origin.x) * emerge;
      const y = origin.y + (end.y - origin.y) * emerge;
      const scale = origin.size / width + (1 - origin.size / width) * emerge;
      const yaw = 0.38 + 0.49 * emerge + 0.26 * expand + angle + orbit * emerge;
      const tilt = 0.32 + 0.21 * emerge + pitch;
      const draw = () => renderer.draw(yaw, tilt, progress * 5.2 + expand * 2.6 + rotation, expand);
      if (previous && previous.progress === progress && previous.expand === expand) {
        draw();
        return;
      }
      previous = { progress, expand };

      scene.inert = !show;
      entry.inert = show;
      entry.style.opacity = reduced ? 0 : 1 - ramp(0, 0.075, progress);
      cover.inert = show && !reduced;
      section.toggleAttribute("data-running", !reduced && progress > 0.008);
      scene.style.setProperty("--reveal", reveal);
      scene.style.setProperty("--spread", expand);
      scene.style.setProperty("--lift", (1 - reveal) * 38 + "px");
      scene.style.setProperty("--progress", progress * 100 + "%");
      cover.style.setProperty("--sweep", ramp(0.005, 0.265, progress) * 100 + "%");
      cover.style.setProperty("--extract", reduced ? "0" : ramp(0.04, 0.44, progress).toFixed(4));
      cover.style.opacity = reduced || progress <= 0.008 ? "" : String(1 - ramp(0.19, 0.455, progress));
      copyBlock.style.transform = reduced || fade <= 0.002 ? "" : `translate3d(0,${-fade * 54}px,0)`;
      copyBlock.style.opacity = reduced || fade <= 0.002 ? "" : String(1 - fade);
      surface.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${scale})`;
      const dprCap = window.innerWidth < 768 ? 1.5 : 1.75;
      const resolution = Math.min(1440, Math.max(192, Math.ceil(width * scale * Math.min(devicePixelRatio, dprCap) / 192) * 192));
      if (surface.width !== resolution) surface.width = surface.height = resolution;
      draw();
      const pct = Math.round(expand * 100);
      if (slider.valueAsNumber !== pct) slider.value = pct;
      if (readout.textContent !== pct + "%") readout.textContent = pct + "%";
    }

    function schedule() {
      if (!frame && visible) frame = requestAnimationFrame(render);
    }
    function onScroll() {
      scrollDirty = true;
      schedule();
    }
    function resize() {
      scrollDirty = true;
      dirty = true;
      previous = null;
      schedule();
    }
    function suspend() {
      cancelAnimationFrame(frame);
      frame = 0;
      orbitTime = lastTime = 0;
      window.removeEventListener("scroll", onScroll);
    }
    function configure() {
      suspend();
      override = null;
      switchPower(false);
      setRunning(false);
      angle = pitch = orbit = 0;
      if (visible && !media.matches) window.addEventListener("scroll", onScroll, { passive: true });
      resize();
    }
    function unavailable() {
      suspend();
      inViewport = visible = false;
      powered = false;
      section.dataset.drive = "fallback";
      scene.inert = true;
      cover.inert = false;
      section.removeAttribute("data-running");
      cover.style.removeProperty("opacity");
      copyBlock.style.removeProperty("opacity");
      copyBlock.style.removeProperty("transform");
    }
    function prepare() {
      import("./drive").then(({ createDrive }) => {
        if (signal.aborted) return;
        renderer = createDrive(surface);
        if (!renderer) return unavailable();
        section.dataset.drive = "ready";
        launch.current = () => {
          if (dirty) layout();
          const top = section.getBoundingClientRect().top + window.scrollY - 68;
          const destination = media.matches
            ? scene.getBoundingClientRect().top + window.scrollY - 68
            : top + travel * 0.79;
          window.scrollTo({ top: destination, behavior: media.matches ? "instant" : "smooth" });
        };
        slider.addEventListener("input", () => { override = slider.valueAsNumber / 100; schedule(); }, { signal });
        restore.addEventListener("click", () => {
          angle = pitch = rotation = orbit = 0;
          previous = null;
          setRunning(false);
          override = 0;
          schedule();
        }, { signal });
        surface.addEventListener("pointerdown", (e) => {
          if (!e.isPrimary) return;
          drag = { id: e.pointerId, x: e.clientX, y: e.clientY, angle, pitch };
          surface.setPointerCapture(e.pointerId);
        }, { signal });
        surface.addEventListener("pointermove", (e) => {
          if (drag?.id !== e.pointerId) return;
          angle = drag.angle - (e.clientX - drag.x) * 0.012;
          angle = Math.atan2(Math.sin(angle), Math.cos(angle));
          pitch = Math.max(-1.3, Math.min(0.85, drag.pitch + (e.clientY - drag.y) * 0.009));
          schedule();
        }, { signal });
        surface.addEventListener("lostpointercapture", () => { drag = null; schedule(); }, { signal });
        surface.addEventListener("webglcontextlost", () => {
          observer?.disconnect();
          unavailable();
        }, { signal });
        function syncVisibility() {
          visible = inViewport && !document.hidden;
          section.dataset.inView = visible ? "true" : "false";
          scene.toggleAttribute("data-visible", visible);
          if (!visible) return suspend();
          if (!media.matches) window.addEventListener("scroll", onScroll, { passive: true });
          resize();
        }
        observer = new IntersectionObserver((entries) => {
          inViewport = entries[entries.length - 1].isIntersecting;
          syncVisibility();
        }, { rootMargin: "-68px 0px 0px" });
        observer.observe(scene);
        document.addEventListener("visibilitychange", syncVisibility, { signal });
        media.addEventListener("change", configure, { signal });
        window.addEventListener("resize", resize, { signal });
        document.fonts.ready.then(() => { if (!signal.aborted) resize(); });
      }).catch(unavailable);
    }
    let layoutObserver = null;
    if (typeof ResizeObserver === "function") {
      layoutObserver = new ResizeObserver(resize);
      layoutObserver.observe(pin);
      layoutObserver.observe(arm);
    }
    const setMotorCue = () => { pin.dataset.ctaCue = "motor"; };
    const clearMotorCue = () => { delete pin.dataset.ctaCue; };
    entry?.addEventListener("pointerenter", setMotorCue, { signal });
    entry?.addEventListener("pointerleave", clearMotorCue, { signal });
    entry?.addEventListener("focus", setMotorCue, { signal });
    entry?.addEventListener("blur", clearMotorCue, { signal });

    let startedPrepare = false;
    let idleHandle = 0;
    let timer = 0;
    function kickPrepare() {
      if (startedPrepare || signal.aborted) return;
      startedPrepare = true;
      window.removeEventListener("scroll", kickPrepare);
      section.removeEventListener("pointerdown", kickPrepare);
      section.removeEventListener("pointermove", kickPrepare);
      clearTimeout(timer);
      if (idleHandle && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      prepare();
    }
    window.addEventListener("scroll", kickPrepare, { passive: true, once: true });
    section.addEventListener("pointerdown", kickPrepare, { passive: true, once: true });
    section.addEventListener("pointermove", kickPrepare, { passive: true, once: true });
    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(kickPrepare, { timeout: 650 });
    } else {
      timer = setTimeout(kickPrepare, 220);
    }
    return () => {
      motor.current = null;
      launch.current = null;
      clearTimeout(timer);
      if (idleHandle && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      window.removeEventListener("scroll", kickPrepare);
      section.removeEventListener("pointerdown", kickPrepare);
      section.removeEventListener("pointermove", kickPrepare);
      abort.abort();
      suspend();
      observer?.disconnect();
      layoutObserver?.disconnect();
      renderer?.dispose();
    };
  }, []);

  const orbitLabel = paused ? copy.resumeOrbit : copy.pauseOrbit;
  const [lineOne, lineTwo] = copy.headingLines;

  return (
    <section ref={story} id="hero" className="drive-story" data-in-view="true" aria-labelledby="hero-heading">
      <div className="drive-pin">
        {children}
        <button type="button" className="motor-launch" onClick={() => launch.current?.()}>
          <span className="rotor-target" aria-hidden="true" />
          <svg className="rotor-lock" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <path d="M5 23V5H23M77 5H95V23M95 77V95H77M23 95H5V77" />
            <path d="M50 0V12M50 88V100M0 50H12M88 50H100" />
          </svg>
          <span className="launch-label">
            <b>3D</b>
            <ActionLabel>{copy.inspect3d}</ActionLabel>
            <MoveUpRight size={14} aria-hidden="true" />
          </span>
        </button>
        <button className="cover-index" type="button" onClick={() => launch.current?.()}>
          <ArrowDown size={16} /> {copy.scrollToDisassemble}
        </button>
        <div className="drive-scene" ref={display}>
          <div className="drive-paper" aria-hidden="true">
            <svg viewBox="-320 -320 640 640">
              <circle r="273" /><circle r="242" strokeDasharray="2 7" />
              <circle r="177" /><path d="M-320 0H320M0-320V320" strokeDasharray="3 6" />
              {Array.from({ length: 72 }, (_, i) => (
                <path key={i} d={i % 6 ? "M0 -274v5" : "M0 -279v18"} transform={`rotate(${i * 5})`} />
              ))}
              <path className="angle-sweep" d="M-273 0A273 273 0 0 1 273 0" pathLength="1" />
            </svg>
          </div>
          <canvas className="drive-object" role="img" aria-label={copy.canvasAria} />
          <div className="drive-caption">
            <p className="drive-kicker">J.02 <span /> {copy.kicker}</p>
            <h2 aria-label={copy.headingAria}>
              <ScanText text={lineOne} />{" "}
              <ScanText text={lineTwo} last />
            </h2>
            <p className="drive-description">{copy.description}</p>
            <div className="drive-controls">
              <label>
                <span>{copy.explodeLabel} <output>0%</output></span>
                <input aria-label={copy.separationAria} ref={amount} type="range" min="0" max="100" defaultValue="0" />
              </label>
              <button
                type="button"
                className="orbit-toggle"
                title={orbitLabel}
                aria-label={orbitLabel}
                onClick={() => setPaused((value) => !value)}
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
              <button
                type="button"
                className="motor-reset"
                ref={reset}
                title={copy.assembleLabel}
                aria-label={copy.assembleLabel}
              >
                <Undo2 size={18} />
              </button>
            </div>
            <Link to={nextTo} className="drive-next">
              <ActionLabel>{copy.nextSectionLabel}</ActionLabel>
              <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="motor-power">
            <button type="button" aria-pressed={running} onClick={() => setRunning((value) => !value)}>
              {running ? <Pause size={15} /> : <Play size={15} />}
              <ActionLabel>{running ? copy.stopMotor : copy.runMotor}</ActionLabel>
            </button>
            <svg viewBox="0 0 110 32" aria-hidden="true">
              <path d="M0 16H110" strokeDasharray="2 3" stroke="#b8d4e562" />
              {["#ff7436", "#abdbee", "#fff"].map((stroke, i) => (
                <path
                  key={stroke}
                  stroke={stroke}
                  strokeWidth="1.35"
                  style={{ "--offset": i / 3 }}
                  d="M-55 16q13.75-24 27.5 0t27.5 0 27.5 0 27.5 0 27.5 0 27.5 0 27.5 0 27.5 0"
                />
              ))}
            </svg>
          </div>
          <div className="drive-scale" aria-hidden="true"><span>01</span><i /><span>06</span></div>
        </div>
      </div>
    </section>
  );
}
