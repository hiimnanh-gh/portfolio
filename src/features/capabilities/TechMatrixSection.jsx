import { useEffect, useRef, useState } from "react";
import SkillScope from "./SkillScope";
import EducationSection from "@/features/education-timeline/EducationSection";
import RevealSection from "@/shared/motion/RevealSection";
import ScanText from "@/shared/motion/ScanText";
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

      {/* Education & Credentials — Interactive Engineering Archive (Batch 04) */}
      <EducationSection credentials={credentials} vi={isVietnamese} />
    </RevealSection>
  );
}
