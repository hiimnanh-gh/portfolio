import { useEffect, useRef, useState } from "react";
import SkillScope from "./SkillScope";
import EducationSection from "@/features/education-timeline/EducationSection";
import RevealSection from "@/shared/motion/RevealSection";
import ScanText from "@/shared/motion/ScanText";
import {
  getCapabilityDisciplinesView,
  getCertificationsView,
  getEducationView,
  getExperienceView,
  getSkillCategoriesView,
} from "@/content";
import "./capabilities.css";

function splitHeading(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [words[0] ?? "", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function TechMatrixSection({
  lang,
  copy,
  includeEducation = true,
}) {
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

  const disciplines = getCapabilityDisciplinesView(lang);
  const skillCategories = getSkillCategoriesView(lang);
  const experiences = getExperienceView(lang);
  const education = getEducationView(lang);
  const certifications = getCertificationsView(lang);
  const [groupA, groupB] = splitHeading(copy.heading);

  return (
    <RevealSection
      id="capabilities"
      showRule={false}
      ariaLabelledBy="capabilities-heading"
      className="scroll-mt-[var(--header-height)] py-12 sm:py-16 lg:py-20"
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
            <span>{copy.kicker}</span>
          </p>

          <h2
            id="capabilities-heading"
            aria-label={copy.heading}
            className="cap-scan-title font-sans font-semibold text-ink-primary"
          >
            <ScanText text={groupA} />
            {groupB && <ScanText text={groupB} />}
          </h2>

          <p className="cap-profile-lead">{copy.lead}</p>
        </div>

        <SkillScope
          groups={disciplines}
          sculptureCopy={copy.sculpture}
          disciplineGroupAria={copy.disciplineGroupAria}
        />

        {/* Qualitative 6-Category Skill Matrix (no percentage bars) */}
        <div className="mt-12 border-t border-hairline pt-10">
          <h3 className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
            {copy.skillMatrixHeading}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-studio-md border border-hairline bg-sheet p-5"
              >
                <h4 className="flex items-baseline justify-between gap-2 text-base font-semibold text-ink-primary">
                  <span>{category.title}</span>
                  <span className="tabular-nums-mono text-xs text-ink-muted">
                    {String(category.order).padStart(2, "0")}
                  </span>
                </h4>
                <div className="mt-3.5 space-y-3">
                  {category.tiers.map((tier) => (
                    <div key={tier.level}>
                      <p className="tabular-nums-mono text-[11px] font-medium uppercase tracking-[0.04em] text-ink-muted">
                        {tier.label}
                      </p>
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {tier.items.map((skill) => (
                          <li
                            key={skill}
                            className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2 py-0.5 text-xs text-ink-secondary"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Experience, Education & Credentials Archive (mounted on /about in multipage mode) */}
      {includeEducation && (
        <EducationSection
          experiences={experiences}
          education={education}
          certifications={certifications}
          copy={copy.archive}
        />
      )}
    </RevealSection>
  );
}
