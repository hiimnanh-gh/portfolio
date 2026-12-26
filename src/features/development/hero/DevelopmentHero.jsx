import { useCallback } from "react";
import { ArrowDown, Layers } from "lucide-react";
import ArchitectureExplorer from "./ArchitectureExplorer";
import "./architecture.css";

/**
 * Chapter 00 — Software Engineering Hero.
 * Communicates Full-stack Developer positioning (frontend emphasis + backend & DB)
 * in the first 5 seconds alongside an interactive exploded architecture diagram.
 */
export default function DevelopmentHero({ lang, copy, reducedMotion }) {
  const scrollToSection = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      target.scrollIntoView({
        block: "start",
        behavior: reducedMotion ? "auto" : "smooth",
      });
      requestAnimationFrame(() => {
        if (target.isConnected) {
          target.focus({ preventScroll: true });
        }
      });
    },
    [reducedMotion]
  );

  return (
    <section
      className="dev-hero"
      aria-labelledby="dev-hero-heading"
    >
      <div className="dev-hero-copy">
        <p className="dev-hero-kicker tabular-nums-mono">
          <span className="dev-hero-code">00</span>
          <span className="dev-hero-rule" aria-hidden="true" />
          <span>{copy.kicker}</span>
        </p>

        <h1 id="dev-hero-heading" className="dev-hero-title">
          <span>Full-stack</span>
          <span>
            Developer<i className="dev-hero-dot" aria-hidden="true">.</i>
          </span>
        </h1>

        <p className="dev-hero-lead">{copy.intro}</p>

        <div className="dev-hero-actions">
          <button
            type="button"
            className="dev-hero-cta dev-hero-cta--primary"
            onClick={() => scrollToSection("works")}
          >
            <span className="dev-hero-cta-fill" aria-hidden="true" />
            <span className="dev-hero-cta-label">{copy.primaryCta}</span>
            <ArrowDown size={17} aria-hidden="true" className="dev-hero-cta-icon" />
          </button>

          <button
            type="button"
            className="dev-hero-cta dev-hero-cta--secondary"
            onClick={() => scrollToSection("capabilities")}
          >
            <Layers size={16} aria-hidden="true" />
            <span>{copy.secondaryCta}</span>
          </button>
        </div>

        <dl className="dev-hero-facts tabular-nums-mono" aria-label={copy.factsAria}>
          <div>
            <dt>{copy.facts.focusLabel}</dt>
            <dd>{copy.facts.focusValue}</dd>
          </div>
          <div>
            <dt>{copy.facts.stackLabel}</dt>
            <dd>{copy.facts.stackValue}</dd>
          </div>
        </dl>
      </div>

      <ArchitectureExplorer
        lang={lang}
        copy={copy.architecture}
        reducedMotion={reducedMotion}
      />
    </section>
  );
}
