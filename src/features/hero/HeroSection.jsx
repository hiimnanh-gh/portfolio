import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowDownRight, ScanLine, Image as Photo } from "lucide-react";
import ScanText from "@/shared/motion/ScanText";
import ActionLabel from "@/shared/ui/ActionLabel";
import SignalField from "./SignalField";
import DriveSequence from "@/features/motor-3d/DriveSequence";
import HeroAtmosphere from "./HeroAtmosphere";
import HeroCalibration from "./HeroCalibration";
import { ROUTES } from "@/shared/routes/routePaths";
import { getInitialHeroPhase, useHeroEntrance } from "./useHeroEntrance";
import "./legacy-cover.css";
import "./hero-cinematic.css";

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
    light[i] = (data[i * 4] + 2 * data[i * 4 + 1] + data[i * 4 + 2]) / 4;
  }
  for (let i = 0; i < light.length; i++) {
    const dx = Math.abs(light[i + 1] - light[i - 1]);
    const dy = Math.abs(light[i + w] - light[i - w]);
    const line = Math.min(1, ((dx + dy) || 0) / 66);
    const grid = i % w % 24 === 0 || Math.floor(i / w) % 24 === 0 ? 13 : 0;
    const tone = line * 208 + grid + light[i] * 0.12;
    data[i * 4] = 10 + tone;
    data[i * 4 + 1] = 35 + tone;
    data[i * 4 + 2] = 54 + tone;
  }
  ctx.putImageData(pixels, 0, 0);
  canvas.dataset.ready = "true";
}

function ArmStudy({ toggleCopy, coverRef, onSetCue }) {
  const stage = useRef(null);
  const photo = useRef(null);
  const drawing = useRef(null);
  const [blueprint, setBlueprint] = useState(false);

  useEffect(() => {
    const node = stage.current;
    const image = photo.current;
    if (!node || !image) return undefined;

    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const story = node.closest(".drive-story");
    const pin = node.closest(".drive-pin");
    let frame = 0;
    let x = 0;
    let y = 0;
    let cachedRect = null;

    function cacheRect() {
      cachedRect = node.getBoundingClientRect();
    }

    function setArmHover(mode) {
      const cover = coverRef.current;
      if (mode) {
        if (cover) cover.dataset.armHover = mode;
        if (pin) pin.dataset.armHover = mode;
      } else {
        if (cover) delete cover.dataset.armHover;
        if (pin) delete pin.dataset.armHover;
      }
    }

    function paint() {
      frame = 0;
      const rect = cachedRect ?? node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const localX = x - rect.left;
      const localY = y - rect.top;
      node.style.setProperty("--lx", `${localX}px`);
      node.style.setProperty("--ly", `${localY}px`);
      node.dataset.inspect = "";

      const rx = localX / rect.width;
      const ry = localY / rect.height;
      const nearMotor = Math.hypot(rx - 0.114, ry - 0.727) < 0.22;
      setArmHover(nearMotor ? "motor" : "arm");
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
      setArmHover(null);
    }

    const runObserver = story
      ? new MutationObserver(() => {
          if (story.hasAttribute("data-running")) {
            ensureContours();
            leave();
          }
        })
      : null;
    runObserver?.observe(story, { attributes: true, attributeFilter: ["data-running"] });

    cacheRect();
    const ro = new ResizeObserver(cacheRect);
    ro.observe(node);
    window.addEventListener("scroll", cacheRect, { passive: true });
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    node.addEventListener("pointercancel", leave);
    fine.addEventListener("change", leave);

    return () => {
      leave();
      runObserver?.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", cacheRect);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      node.removeEventListener("pointercancel", leave);
      fine.removeEventListener("change", leave);
    };
  }, [coverRef]);

  return (
    <>
      <div className="arm-study" ref={stage} data-blueprint={blueprint} aria-hidden="true">
        <div className="arm-stage">
          <img
            ref={photo}
            src="/arm-studio.webp"
            alt=""
            width="1254"
            height="1254"
            decoding="async"
            fetchPriority="high"
            onLoad={() => {
              if (blueprint || stage.current?.closest(".drive-story")?.hasAttribute("data-running")) {
                traceContours(photo.current, drawing.current);
              }
            }}
          />
          <canvas ref={drawing} />
          <span className="inspection-lens" />
          <HeroCalibration />
        </div>
      </div>

      <button
        type="button"
        aria-pressed={blueprint}
        className="scan-switch"
        onPointerEnter={() => onSetCue("blueprint")}
        onPointerLeave={() => onSetCue(null)}
        onFocus={() => onSetCue("blueprint")}
        onBlur={() => onSetCue(null)}
        onClick={() => {
          if (!blueprint) traceContours(photo.current, drawing.current);
          setBlueprint(!blueprint);
        }}
      >
        <span className="scan-icon" aria-hidden="true">
          {blueprint ? <Photo size={18} /> : <ScanLine size={18} />}
        </span>
        <ActionLabel>{blueprint ? toggleCopy.toPhoto : toggleCopy.toBlueprint}</ActionLabel>
      </button>
    </>
  );
}

function splitDisplayName(displayName) {
  const trimmed = String(displayName || "").trim();
  const split = trimmed.lastIndexOf(" ");
  if (split <= 0) return [trimmed, ""];
  return [trimmed.slice(0, split), trimmed.slice(split + 1)];
}

export default function HeroSection({ homeCopy, profile }) {
  const { hero, motor } = homeCopy;
  const coverRef = useRef(null);
  const actions = useRef(null);
  const [initialPhase] = useState(getInitialHeroPhase);

  useHeroEntrance({ coverRef });

  function setCtaCue(cue) {
    const cover = coverRef.current;
    if (!cover) return;
    if (cue) cover.dataset.ctaCue = cue;
    else delete cover.dataset.ctaCue;
  }

  useEffect(() => {
    const container = actions.current;
    if (!container) return undefined;
    const buttons = Array.from(container.children);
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

  const [firstLine, secondLine] = splitDisplayName(profile.displayName);

  return (
    <DriveSequence copy={motor}>
      <div className="cover" ref={coverRef} data-hero-phase={initialPhase}>
        <HeroAtmosphere />
        <SignalField />
        <ArmStudy toggleCopy={hero.blueprintToggle} coverRef={coverRef} onSetCue={setCtaCue} />
        <div className="cover-copy">
          <p className="availability"><span />{profile.availabilityLabel}</p>
          <h1 id="hero-heading" aria-label={profile.fullName}>
            <ScanText text={firstLine} last={!secondLine} />
            {secondLine && <ScanText text={secondLine} last />}
          </h1>
          <p className="tabular-nums-mono mb-3 text-xs font-medium uppercase tracking-[0.08em] text-[#ffb085]/90 sm:text-[13px]">
            {hero.roleSubtitle}
          </p>
          <p className="cover-intro">
            {hero.introPrefix} <em>{hero.introAccent}</em> {hero.introSuffix}
          </p>
          <div ref={actions} className="cover-actions">
            <Link to={ROUTES.development} className="project-action">
              <ActionLabel>{hero.primaryCta}</ActionLabel>
              <ArrowDownRight size={19} aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.robotics}
              className="try-rover"
              onPointerEnter={() => setCtaCue("rover")}
              onPointerLeave={() => setCtaCue(null)}
              onFocus={() => setCtaCue("rover")}
              onBlur={() => setCtaCue(null)}
            >
              <ActionLabel>{hero.secondaryCta}</ActionLabel>
              <svg
                className="bot-face"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 8V4H9M2 12v4M22 12v4" />
                <rect x="5" y="8" width="14" height="12" rx="3" />
                <path className="bot-eyes" d="M10 13v2m4-2v2" />
                <path className="bot-signal" d="M15 4q2 0 2 2M16 .5Q21 1 21 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </DriveSequence>
  );
}
