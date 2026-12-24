import { Suspense, lazy, useEffect, useRef } from "react";
import { ArrowDown, FileText } from "lucide-react";

const DraftingWorkbench = lazy(() => import("./DraftingWorkbench"));

function WorkbenchFallback({ modes }) {
  return (
    <div aria-busy="true" className="flex flex-col">
      <div className="flex min-h-[60px] flex-wrap items-center justify-between gap-2 border-b border-hairline bg-recessed/55 px-3 py-2">
        <div className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-studio-sm border border-hairline bg-recessed p-0.5">
          <span className="tabular-nums-mono inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] border border-hairline bg-sheet px-2.5 text-[11px] font-medium text-ink-muted sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-blueprint/50" />
            {modes.obb}
          </span>
          <span className="tabular-nums-mono inline-flex min-h-[44px] items-center gap-1.5 rounded-[5px] border border-transparent px-2.5 text-[11px] font-medium text-ink-muted/70 sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-hairline" />
            {modes.pid}
          </span>
        </div>
        <span className="h-6 w-20 rounded-studio-sm border border-hairline bg-sheet/80" />
      </div>

      <div className="surface-drafting-grid relative aspect-[4/3] w-full min-h-[240px] bg-sheet">
        <span
          aria-hidden="true"
          className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-hairline"
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-4 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-hairline"
        />
      </div>

      <div className="min-h-[134px] border-t border-hairline bg-sheet px-3.5 py-3">
        <div className="space-y-1">
          <div className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
            <div className="min-w-0">
              <div className="h-4 w-24 rounded-sm bg-recessed" />
              <div className="flex h-11 items-center">
                <div className="h-1.5 w-full rounded-full bg-hairline/75" />
              </div>
            </div>
            <div className="min-w-0">
              <div className="h-4 w-24 rounded-sm bg-recessed" />
              <div className="flex h-11 items-center">
                <div className="h-1.5 w-full rounded-full bg-hairline/75" />
              </div>
            </div>
          </div>
          <div className="flex min-h-[44px] items-center justify-between gap-2 pt-0.5">
            <div className="h-3.5 w-36 rounded-sm bg-recessed" />
            <div className="h-11 w-20 rounded-studio-sm border border-hairline bg-sheet" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({ content, cvLabel, onOpenCv }) {
  const headlineRef = useRef(null);
  const leadRef = useRef(null);
  const ctaRef = useRef(null);
  const hairlineRef = useRef(null);
  const workbenchFrameRef = useRef(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const easing = "cubic-bezier(0.16, 1, 0.3, 1)";
    const animations = [];

    const runAnim = (el, keyframes, options) => {
      if (!el || typeof el.animate !== "function") return;
      animations.push(el.animate(keyframes, options));
    };

    // Keep LCP headline immediately opaque on initial paint; subtle compositor settle only
    runAnim(
      headlineRef.current,
      [
        { transform: "translate3d(0, 8px, 0)" },
        { transform: "translate3d(0, 0, 0)" },
      ],
      { duration: 380, easing, fill: "backwards" }
    );

    runAnim(
      leadRef.current,
      [
        { transform: "translate3d(0, 8px, 0)", opacity: 0.88 },
        { transform: "translate3d(0, 0, 0)", opacity: 1 },
      ],
      { duration: 380, delay: 70, easing, fill: "backwards" }
    );

    runAnim(
      ctaRef.current,
      [
        { transform: "translate3d(0, 8px, 0)", opacity: 0.88 },
        { transform: "translate3d(0, 0, 0)", opacity: 1 },
      ],
      { duration: 380, delay: 130, easing, fill: "backwards" }
    );

    runAnim(
      hairlineRef.current,
      [
        { transform: "scaleX(0)" },
        { transform: "scaleX(1)" },
      ],
      { duration: 460, delay: 160, easing, fill: "backwards" }
    );

    runAnim(
      workbenchFrameRef.current,
      [
        { transform: "translate3d(0, 10px, 0)", opacity: 0.9 },
        { transform: "translate3d(0, 0, 0)", opacity: 1 },
      ],
      { duration: 460, delay: 100, easing, fill: "backwards" }
    );

    return () => {
      for (const anim of animations) anim.cancel();
    };
  }, []);

  const secondaryLabel = cvLabel ?? content.secondaryCta;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="scroll-mt-[68px] py-10 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12">
        {/* Left Column — Editorial Drafting Intro (7/12 on lg+) */}
        <div className="min-w-0 lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 text-sm font-medium text-forest">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-forest" />
            <span>{content.status}</span>
          </p>

          <h1
            ref={headlineRef}
            id="hero-heading"
            className="mt-5 font-sans text-[clamp(2.35rem,5vw,4.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink-primary text-balance"
          >
            {content.headlinePrefix}{" "}
            <em className="font-serif italic font-medium tracking-[-0.02em] text-blueprint">
              {content.headlineAccent}
            </em>{" "}
            {content.headlineSuffix}
          </h1>

          <p
            ref={leadRef}
            className="mt-6 max-w-[60ch] text-base leading-relaxed text-ink-secondary sm:text-lg sm:leading-relaxed"
          >
            {content.lead}
          </p>

          <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            <a className="btn-primary min-h-[44px]" href="#works">
              {content.primaryCta}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <button type="button" className="btn-secondary min-h-[44px]" onClick={onOpenCv}>
              {secondaryLabel}
              <FileText size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 sm:mt-12">
            <div
              ref={hairlineRef}
              aria-hidden="true"
              className="h-px w-full origin-left bg-hairline motion-reduce:transform-none"
            />
            <ul className="tabular-nums-mono flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs text-ink-muted">
              {content.positioningStrip.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-hairline" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column — Lazy-Loaded Interactive Drafting Workbench (5/12 on lg+) */}
        <div className="min-w-0 lg:col-span-5">
          <div
            ref={workbenchFrameRef}
            className="overflow-hidden rounded-studio-md border border-hairline bg-sheet"
          >
            <Suspense fallback={<WorkbenchFallback modes={content.workbench.modes} />}>
              <DraftingWorkbench workbench={content.workbench} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
