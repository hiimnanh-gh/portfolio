import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import RevealSection from "./RevealSection";
import { PORTFOLIO_CONTENT } from "../data/portfolioData";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const PARTICLE_TEXT = "NGUYEN ANH // DEV";
const REPULSE_RADIUS = 75;
const REPULSE_RADIUS_SQ = REPULSE_RADIUS * REPULSE_RADIUS;
const TWO_PI = Math.PI * 2;

function subscribeReducedMotion(notify) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const MARQUEE_STYLES = `
@keyframes cf-marquee-scroll {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}
.cf-marquee-track {
  animation: cf-marquee-scroll var(--cf-marquee-duration, 28s) linear infinite;
}
@media (hover: hover) and (pointer: fine) {
  .cf-marquee:hover .cf-marquee-track,
  .cf-marquee:focus-within .cf-marquee-track {
    animation-play-state: paused;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cf-marquee-track {
    animation: none;
    transform: none;
    width: 100%;
    flex-wrap: wrap;
    row-gap: 0.5rem;
  }
  .cf-marquee-dup {
    display: none;
  }
}
`;

const PARTICLE_COLORS = ["#161614", "#1B4965", "#B54624"];

function sampleParticleText(width, height) {
  const emptyBuckets = { "#161614": [], "#1B4965": [], "#B54624": [] };
  if (width < 20 || height < 20) return { particles: [], buckets: emptyBuckets };

  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { particles: [], buckets: emptyBuckets };

  const padX = Math.max(12, Math.round(width * 0.04));
  const maxTextWidth = Math.max(40, width - padX * 2);
  let fontSize = Math.min(height * 0.62, width * 0.135);

  ctx.font = `800 ${fontSize}px "Be Vietnam Pro", system-ui, -apple-system, sans-serif`;
  const measured = ctx.measureText(PARTICLE_TEXT).width;
  if (measured > maxTextWidth && measured > 0) {
    fontSize = Math.max(18, Math.floor(fontSize * (maxTextWidth / measured)));
  }

  ctx.clearRect(0, 0, width, height);
  ctx.font = `800 ${fontSize}px "Be Vietnam Pro", system-ui, -apple-system, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#000000";
  ctx.fillText(PARTICLE_TEXT, width / 2, height / 2);

  // Locate the "//" slash span for crisp Signal Vermilion accenting
  const fullW = ctx.measureText(PARTICLE_TEXT).width;
  const textLeft = width / 2 - fullW / 2;
  const slashStart = textLeft + ctx.measureText("NGUYEN ANH ").width;
  const slashEnd = textLeft + ctx.measureText("NGUYEN ANH //").width;

  const { data } = ctx.getImageData(0, 0, width, height);
  const gap = width < 480 ? 3 : width < 900 ? 4 : 5;
  const radius = width < 480 ? 1.15 : width < 900 ? 1.45 : 1.75;

  const particles = [];
  const buckets = { "#161614": [], "#1B4965": [], "#B54624": [] };

  for (let y = 1; y < height; y += gap) {
    for (let x = 1; x < width; x += gap) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha < 110) continue;

      const hash = (x * 31 + y * 17) % 100;
      let color = "#161614";
      if (x >= slashStart && x <= slashEnd) {
        color = hash < 22 ? "#1B4965" : "#B54624";
      } else if (hash < 13) {
        color = "#1B4965";
      } else if (hash === 97 || hash === 98 || hash === 99) {
        color = "#B54624";
      }

      const particle = {
        ox: x,
        oy: y,
        x,
        y,
        vx: 0,
        vy: 0,
        r: radius,
        color,
      };
      particles.push(particle);
      buckets[color].push(particle);
    }
  }

  return { particles, buckets };
}

function ParticleTextCanvas({ reducedMotion, lang }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const finePointerMedia = window.matchMedia(FINE_POINTER_QUERY);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let buckets = { "#161614": [], "#1B4965": [], "#B54624": [] };
    const initialRect = container.getBoundingClientRect();
    let isInView =
      initialRect.bottom > 0 && initialRect.top < (window.innerHeight || 0);
    let rafId = 0;
    let lastTime = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    function paint() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (let c = 0; c < PARTICLE_COLORS.length; c++) {
        const color = PARTICLE_COLORS[c];
        const list = buckets[color];
        if (list.length === 0) continue;
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, TWO_PI);
        }
        ctx.fill();
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function step(now) {
      rafId = 0;
      if (!isInView || reducedMotion) return;

      const dt = lastTime
        ? Math.min(32, Math.max(8, now - lastTime)) / 16.6667
        : 1;
      lastTime = now;

      const spring = 0.11;
      const damping = Math.pow(0.8, dt);
      const repulseForce = 5.4;
      let allSettled = true;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < REPULSE_RADIUS_SQ && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const push = ((REPULSE_RADIUS - dist) / REPULSE_RADIUS) * repulseForce * dt;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }

        p.vx += (p.ox - p.x) * spring * dt;
        p.vy += (p.oy - p.y) * spring * dt;
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const delta =
          Math.abs(p.ox - p.x) +
          Math.abs(p.oy - p.y) +
          Math.abs(p.vx) +
          Math.abs(p.vy);
        if (delta >= 0.05) {
          allSettled = false;
        }
      }

      if (allSettled && !pointer.active) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x = p.ox;
          p.y = p.oy;
          p.vx = 0;
          p.vy = 0;
        }
        paint();
        return;
      }

      paint();
      rafId = requestAnimationFrame(step);
    }

    function ensureLoop() {
      if (reducedMotion || !isInView || rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    }

    function rebuildCanvas() {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(0, Math.round(rect.width));
      const nextHeight = Math.max(0, Math.round(rect.height));
      if (nextWidth === 0 || nextHeight === 0) return;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const sampled = sampleParticleText(width, height);
      particles = sampled.particles;
      buckets = sampled.buckets;
      paint();
    }

    rebuildCanvas();

    let resizeObserver = null;
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(() => {
        rebuildCanvas();
      });
      resizeObserver.observe(container);
    }

    let fontsCancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!fontsCancelled) rebuildCanvas();
      });
    }

    if (reducedMotion) {
      return () => {
        fontsCancelled = true;
        resizeObserver?.disconnect();
      };
    }

    function handlePointerMove(event) {
      if (!finePointerMedia.matches || event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      ensureLoop();
    }

    function handlePointerLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      if (isInView && !rafId) {
        ensureLoop();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (!isInView) {
          pointer.active = false;
          stopLoop();
        } else {
          // Check if any particle still needs settling
          let needsSettle = false;
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (Math.abs(p.ox - p.x) + Math.abs(p.oy - p.y) >= 0.05) {
              needsSettle = true;
              break;
            }
          }
          if (needsSettle) ensureLoop();
        }
      },
      { threshold: 0 }
    );

    function handleVisibilityChange() {
      if (document.hidden) {
        pointer.active = false;
        stopLoop();
      }
    }

    observer.observe(container);
    canvas.addEventListener("pointermove", handlePointerMove, { passive: true });
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("pointercancel", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      fontsCancelled = true;
      stopLoop();
      observer.disconnect();
      resizeObserver?.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("pointercancel", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [reducedMotion]);

  const hintText = reducedMotion
    ? lang === "vi"
      ? "CHẾ ĐỘ TĨNH"
      : "STATIC MATRIX"
    : lang === "vi"
      ? "DI CHUỘT ĐỂ TƯƠNG TÁC HẠT"
      : "HOVER TO DISPERSE MATRIX";

  return (
    <div className="mt-6">
      <div
        ref={containerRef}
        className="surface-drafting-grid relative h-[120px] w-full overflow-hidden rounded-studio-md border border-hairline bg-sheet sm:h-[150px] lg:h-[180px]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={PARTICLE_TEXT}
          className="block h-full w-full"
        />
        <span
          aria-hidden="true"
          className="tabular-nums-mono pointer-events-none absolute right-2.5 top-2 hidden rounded-studio-sm border border-hairline bg-paper/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.05em] text-ink-muted sm:inline-block"
        >
          {hintText}
        </span>
      </div>
    </div>
  );
}

export default function ContactFooter({
  contact,
  profileMeta,
  lang,
  copiedEmail,
  onCopyEmail,
}) {
  const [marqueeMode, setMarqueeMode] = useState("projects");
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const cvPath = `/${profileMeta.cvFileName}`;

  const marqueeItems = useMemo(() => {
    const content = PORTFOLIO_CONTENT[lang] ?? PORTFOLIO_CONTENT.vi;
    if (marqueeMode === "projects") {
      const projects = [content.works.flagship, ...content.works.items];
      return projects.map((project, index) => ({
        id: project.id,
        code: String(index).padStart(2, "0"),
        label: project.title,
        meta: project.stack[0] ?? "",
        isSignal: index === 0,
      }));
    }

    const seen = new Set();
    const skills = [];
    for (const group of content.capabilities.groups) {
      for (const skill of group.skills) {
        if (seen.has(skill)) continue;
        seen.add(skill);
        skills.push({
          id: `${group.id}-${skill}`,
          code: group.id.slice(0, 3).toUpperCase(),
          label: skill,
          meta: "",
          isSignal: group.id === "embedded",
        });
      }
    }
    return skills;
  }, [lang, marqueeMode]);

  const toggleLabels =
    lang === "vi"
      ? {
          group: "Chuyển dải chạy giữa dự án và kỹ năng",
          projects: "DỰ ÁN",
          skills: "KỸ NĂNG",
          pauseHint: "DI CHUỘT ĐỂ TẠM DỪNG",
        }
      : {
          group: "Switch marquee between projects and skills",
          projects: "PROJECTS",
          skills: "SKILLS",
          pauseHint: "HOVER TO PAUSE",
        };

  const marqueeDuration = marqueeMode === "projects" ? "26s" : "36s";

  return (
    <>
      <RevealSection
        id="contact"
        ariaLabelledBy="contact-heading"
        className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column — Editorial Invitation */}
          <div className="min-w-0 lg:col-span-7">
            <h2
              id="contact-heading"
              className="font-sans text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink-primary text-balance"
            >
              {contact.heading}
              <span
                aria-hidden="true"
                className="font-serif italic font-medium text-blueprint"
              >
                .
              </span>
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              {contact.lead}
            </p>
          </div>

          {/* Right Column — High-Contrast Tactile Action Sheet */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-studio-md border border-hairline bg-sheet p-5 sm:p-6">
              <a
                href={`mailto:${profileMeta.email}`}
                className="tabular-nums-mono block break-words text-base font-medium text-blueprint underline decoration-blueprint/40 underline-offset-4 transition-colors hover:text-blueprint-hover hover:decoration-blueprint [overflow-wrap:anywhere] sm:text-lg"
              >
                {profileMeta.email}
              </a>

              <div className="mt-5 flex flex-col gap-3 text-sm">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-primary min-h-[44px] w-full"
                >
                  <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                    <Copy
                      size={16}
                      className={`absolute inset-0 transition-[transform,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none ${
                        copiedEmail ? "scale-75 opacity-0" : "scale-100 opacity-100"
                      }`}
                    />
                    <Check
                      size={16}
                      className={`absolute inset-0 transition-[transform,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none ${
                        copiedEmail ? "scale-100 opacity-100" : "scale-75 opacity-0"
                      }`}
                    />
                  </span>
                  <span>{copiedEmail ? contact.copiedLabel : contact.copyEmailLabel}</span>
                </button>

                <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                  <a href={cvPath} download className="btn-secondary min-h-[44px]">
                    <Download size={16} aria-hidden="true" />
                    <span>{contact.downloadCvLabel}</span>
                  </a>
                  <a
                    href={profileMeta.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary min-h-[44px]"
                  >
                    <span>{contact.githubLabel}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Footer with Switchable CSS Marquee, Colophon & Interactive Particle Matrix */}
      <footer className="border-t border-hairline pb-8 pt-6">
        <style>{MARQUEE_STYLES}</style>

        {/* Interactive Switchable Marquee */}
        <div className="mb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label={toggleLabels.group}
              className="tabular-nums-mono inline-flex rounded-studio-sm border border-hairline bg-recessed p-0.5 text-xs"
            >
              {[
                { id: "projects", label: toggleLabels.projects },
                { id: "skills", label: toggleLabels.skills },
              ].map((tab) => {
                const isActive = marqueeMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setMarqueeMode(tab.id)}
                    className={`min-h-[44px] rounded-[5px] px-3.5 font-semibold tracking-[0.06em] transition-colors duration-150 sm:min-h-[36px] ${
                      isActive
                        ? "bg-ink-primary text-sheet"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span
              aria-hidden="true"
              className="tabular-nums-mono hidden text-[11px] font-medium tracking-[0.06em] text-ink-muted sm:inline motion-reduce:hidden"
            >
              {toggleLabels.pauseHint}
            </span>
          </div>

          <div className="cf-marquee relative w-full overflow-hidden rounded-studio-sm border border-hairline bg-sheet py-2.5">
            <div
              key={marqueeMode}
              className="cf-marquee-track flex w-max items-center"
              style={{ "--cf-marquee-duration": marqueeDuration }}
            >
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  aria-hidden={dup === 1 ? "true" : undefined}
                  className={`flex shrink-0 items-center ${
                    dup === 1 ? "cf-marquee-dup" : "motion-reduce:flex-wrap motion-reduce:gap-y-2 motion-reduce:px-3"
                  }`}
                >
                  {marqueeItems.map((item) => (
                    <li
                      key={`${dup}-${item.id}`}
                      className="inline-flex shrink-0 items-center gap-2.5 pr-6 text-xs sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className={`tabular-nums-mono text-[11px] font-semibold ${
                          item.isSignal ? "text-signal" : "text-blueprint"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="font-medium text-ink-primary">
                        {item.label}
                      </span>
                      {item.meta && (
                        <span className="tabular-nums-mono rounded-studio-sm border border-hairline bg-paper px-1.5 py-0.5 text-[10px] text-ink-muted">
                          {item.meta}
                        </span>
                      )}
                      <span aria-hidden="true" className="pl-2 text-hairline">
                        /
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Colophon */}
        <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-secondary">{contact.footerNote}</p>
          <p className="tabular-nums-mono inline-flex items-center gap-2 text-xs text-ink-muted">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rotate-45 border border-blueprint bg-blueprint shadow-[inset_0_0_0_2px_var(--bg-paper)]"
            />
            <span>{profileMeta.location[lang]}</span>
          </p>
        </div>

        {/* Interactive Particle Typography Canvas */}
        <ParticleTextCanvas reducedMotion={reducedMotion} lang={lang} />
      </footer>
    </>
  );
}
