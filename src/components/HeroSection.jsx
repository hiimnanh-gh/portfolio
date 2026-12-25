import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, FileText, ScanLine, Image as Photo } from "lucide-react";
import ScanText from "./ScanText";
import ActionLabel from "./ActionLabel";
import SignalField from "./SignalField";
import DriveSequence from "./DriveSequence";
import { SectionLink } from "./Navbar";

// On-demand edge pass on the local photograph supplies both the inspection lens
// and the full drawing. Runs lazily on hover, Blueprint toggle, or motor sweep
// at max 768px so initial page load never pays a synchronous 1.57M-pixel readback.
function traceContours(image, canvas) {
  if (!image || !canvas || canvas.dataset.ready || !image.naturalWidth) return;
  const maxDim = 768;
  const scale = Math.min(1, maxDim / Math.max(image.naturalWidth, image.naturalHeight));
  const w = Math.max(1, Math.round(image.naturalWidth * scale));
  const h = Math.max(1, Math.round(image.naturalHeight * scale));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  ctx.drawImage(image, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h);
  const data = pixels.data;
  const light = new Uint8Array(w * h);
  for (let i = 0; i < light.length; i++) {
    light[i] = (data[i*4] + 2*data[i*4+1] + data[i*4+2]) / 4;
  }
  for (let i = 0; i < light.length; i++) {
    const dx = Math.abs(light[i+1] - light[i-1]);
    const dy = Math.abs(light[i+w] - light[i-w]);
    const line = Math.min(1, ((dx + dy) || 0) / 66);
    const grid = i % w % 24 === 0 || Math.floor(i / w) % 24 === 0 ? 13 : 0;
    const tone = line * 208 + grid + light[i] * 0.12;
    data[i*4] = 10 + tone;
    data[i*4+1] = 35 + tone;
    data[i*4+2] = 54 + tone;
  }
  ctx.putImageData(pixels, 0, 0);
  canvas.dataset.ready = "true";
}

function ArmStudy({ vi }) {
  const stage = useRef(null);
  const photo = useRef(null);
  const drawing = useRef(null);
  const [blueprint, setBlueprint] = useState(false);

  useEffect(() => {
    const node = stage.current;
    const image = photo.current;
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    let cachedRect = null;
    function cacheRect() {
      cachedRect = node.getBoundingClientRect();
    }
    function paint() {
      frame = 0;
      const rect = cachedRect ?? node.getBoundingClientRect();
      node.style.setProperty("--lx", `${x - rect.left}px`);
      node.style.setProperty("--ly", `${y - rect.top}px`);
      node.dataset.inspect = "";
    }
    function ensureContours() {
      if (image.complete && image.naturalWidth) {
        traceContours(image, drawing.current);
      }
    }
    function move(event) {
      if (!fine.matches || event.pointerType === "touch" || !image.naturalWidth) return;
      ensureContours();
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function leave() {
      cancelAnimationFrame(frame);
      frame = 0;
      delete node.dataset.inspect;
    }
    const story = node.closest(".drive-story");
    const runObserver = story
      ? new MutationObserver(() => {
          if (story.hasAttribute("data-running")) ensureContours();
        })
      : null;
    runObserver?.observe(story, { attributes: true, attributeFilter: ["data-running"] });
    cacheRect();
    const ro = new ResizeObserver(cacheRect);
    ro.observe(node);
    window.addEventListener("scroll", cacheRect, { passive: true });
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    fine.addEventListener("change", leave);
    return () => {
      leave();
      runObserver?.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", cacheRect);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      fine.removeEventListener("change", leave);
    };
  }, []);

  return (
    <>
      <div className="arm-study" ref={stage} data-blueprint={blueprint} aria-hidden="true">
        <img ref={photo} src="/arm-studio.webp" alt="" width="1254" height="1254" decoding="async" fetchPriority="high"
          onLoad={() => {
            if (blueprint || stage.current?.closest(".drive-story")?.hasAttribute("data-running")) {
              traceContours(photo.current, drawing.current);
            }
          }} />
        <canvas ref={drawing} />
        <span className="inspection-lens" />
        <svg className="arm-datum" viewBox="0 0 1000 1000" fill="none" stroke="currentColor">
          <circle cx="877" cy="189" r="152" strokeDasharray="2 7" />
          <path d="M877 18v25m-12-12h24M877 335v26m-12-12h24M710 189h26m-13-12v24" />
          <path d="M322 408 456 523h138" />
          <circle cx="322" cy="408" r="6" fill="#ff641c" strokeWidth="2" />
          <text x="467" y="513" fill="currentColor" stroke="none" fontSize="14">J.02 / WRIST</text>
        </svg>
      </div>
      <button type="button" aria-pressed={blueprint} className="scan-switch" onClick={() => {
        if (!blueprint) traceContours(photo.current, drawing.current);
        setBlueprint(!blueprint);
      }}>
        <span className="scan-icon" aria-hidden="true">
          {blueprint ? <Photo size={18} /> : <ScanLine size={18} />}
        </span>
        <ActionLabel>{blueprint ? (vi ? "Ảnh gốc" : "Photo") : (vi ? "Bản vẽ" : "Blueprint")}</ActionLabel>
      </button>
    </>
  );
}

export default function HeroSection({ content, lang, name, cvLabel, onOpenCv }) {
  const vi = lang === "vi";
  const actions = useRef(null);

  useEffect(() => {
    const buttons = Array.from(actions.current.children);
    const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    function reset() {
      for (const button of buttons) button.style.removeProperty("transform");
    }
    function pull(event) {
      if (!motion.matches || event.pointerType === "touch") return;
      const button = event.currentTarget;
      const box = button.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      button.style.transform = `translate3d(${x * 12}px,${y * 12}px,0)`;
    }
    for (const button of buttons) {
      button.addEventListener("pointermove", pull);
      button.addEventListener("pointerleave", reset);
    }
    motion.addEventListener("change", reset);
    return () => {
      motion.removeEventListener("change", reset);
      for (const button of buttons) {
        button.removeEventListener("pointermove", pull);
        button.removeEventListener("pointerleave", reset);
      }
    };
  }, []);

  const split = name.lastIndexOf(" ");
  return (
    <DriveSequence vi={vi}>
      <div className="cover">
        <SignalField />
        <ArmStudy vi={vi} />
        <div className="cover-copy">
          <p className="availability"><span />{content.status}</p>
          <h1 id="hero-heading" aria-label={name}>
            <ScanText text={name.slice(0, split)} />
            <ScanText text={name.slice(split + 1)} last />
          </h1>
          <p className="cover-intro">{content.headlinePrefix} <em>{content.headlineAccent}</em> {content.headlineSuffix}</p>
          <div ref={actions} className="cover-actions">
            <SectionLink href="#works" className="project-action">
              <ActionLabel>{content.primaryCta}</ActionLabel>
              <ArrowDownRight size={19} aria-hidden="true" />
            </SectionLink>
            <SectionLink href="#sensor-lab" className="try-rover">
              <ActionLabel>{vi ? "Thử robot" : "Try the rover"}</ActionLabel>
              <svg className="bot-face" viewBox="0 0 24 24" width="22" height="22" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M12 8V4H9M2 12v4M22 12v4"/>
                <rect x="5" y="8" width="14" height="12" rx="3"/>
                <path className="bot-eyes" d="M10 13v2m4-2v2"/>
                <path className="bot-signal" d="M15 4q2 0 2 2M16 .5Q21 1 21 6"/>
              </svg>
            </SectionLink>
            <button onClick={onOpenCv}>{cvLabel} <FileText size={16} /></button>
          </div>
        </div>
      </div>
    </DriveSequence>
  );
}
