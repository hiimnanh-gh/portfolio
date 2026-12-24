import { useEffect, useRef, useState } from "react";
import SkillScope from "./SkillScope";
import RevealSection from "./RevealSection";
import ScanText from "./ScanText";
import "./capabilities.css";

function splitHeading(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [words[0] ?? "", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function TechMatrixSection({ capabilities, credentials, lead }) {
  const headerRef = useRef(null);
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === "undefined") return true;
    return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  });

  useEffect(() => {
    if (revealed) return undefined;
    const node = headerRef.current;
    if (!node) return undefined;

    function checkNear() {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120 && rect.bottom >= -120) {
        setRevealed(true);
        return true;
      }
      return false;
    }

    if (checkNear()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );
    observer.observe(node);

    function onScroll() {
      if (checkNear()) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [revealed]);

  const isVietnamese = /[^\x20-\x7E]/.test(capabilities.heading);
  const [groupA, groupB] = splitHeading(capabilities.heading);

  return (
    <RevealSection
      id="capabilities"
      showRule={false}
      ariaLabelledBy="capabilities-heading"
      className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
    >
      {/* Capabilities — Cinematic Heading + Interactive 3D Particle Sculpture */}
      <div className="cap-section-inner">
        <div
          ref={headerRef}
          className="cap-heading-block"
          data-revealed={revealed ? "true" : "false"}
        >
          <p className="cap-kicker" aria-hidden="true">
            <span className="cap-kicker-code">03</span>
            <span className="cap-kicker-rule" />
            <span>
              {isVietnamese ? "Năng lực kỹ thuật · Tương tác 3D" : "Engineering in motion · 3D Index"}
            </span>
          </p>

          <h2
            id="capabilities-heading"
            aria-label={capabilities.heading}
            className="cap-scan-title font-sans font-semibold text-ink-primary"
          >
            <ScanText text={groupA} />
            {groupB && <ScanText text={groupB} />}
          </h2>

          <p className="cap-profile-lead">{lead}</p>
        </div>

        <SkillScope groups={capabilities.groups} vi={isVietnamese} />
      </div>

      {/* Credentials — Horizontal Drafting Strip (preserved intact for Batch 04) */}
      <div
        id="credentials"
        aria-labelledby="credentials-heading"
        className="mt-14 scroll-mt-[68px] lg:mt-16"
      >
        <h3
          id="credentials-heading"
          className="font-sans text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[1.65rem]"
        >
          {credentials.heading}
        </h3>

        <div className="mt-6 grid grid-cols-1 divide-y divide-hairline border-b border-t border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
          {credentials.items.map((item) => (
            <article
              key={item.id}
              className="min-w-0 py-6 md:px-6 first:md:pl-0 last:md:pr-0"
            >
              <p className="tabular-nums-mono flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <span className="font-medium text-blueprint">{item.period}</span>
                <span aria-hidden="true" className="text-hairline">/</span>
                <span className="text-ink-muted">{item.institution}</span>
              </p>

              <h4 className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-ink-primary">
                {item.title}
              </h4>

              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                {item.description}
              </p>

              {Array.isArray(item.tags) && item.tags.length > 0 && (
                <ul className="tabular-nums-mono mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                  {item.tags.map((tag) => (
                    <li key={tag} className="inline-flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-hairline" />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
