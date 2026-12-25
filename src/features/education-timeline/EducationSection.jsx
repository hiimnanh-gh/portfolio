import { useRef } from "react";
import ScanText from "@/shared/motion/ScanText";
import EducationTimeline from "./EducationTimeline";
import { useEducationReveal } from "./useEducationReveal";
import "./education.css";

function splitArchiveHeading(heading) {
  const words = String(heading || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [words[0] ?? "", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function EducationSection({ experiences, education, certifications, copy }) {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const { revealed, inView, reducedMotion } = useEducationReveal(sectionRef, timelineRef);

  const [groupA, groupB] = splitArchiveHeading(copy.heading);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      aria-labelledby="credentials-heading"
      className="edu-section scroll-mt-[var(--header-height)]"
      data-revealed={revealed ? "true" : "false"}
      data-in-view={inView ? "true" : "false"}
    >
      <div className="edu-top-rule" aria-hidden="true">
        <span className="edu-top-rule-line" />
        <span className="edu-top-rule-node" />
      </div>

      <div className="edu-header">
        <p className="edu-kicker" aria-hidden="true">
          <span className="edu-kicker-code">03.1</span>
          <span className="edu-kicker-rule" />
          <span>{copy.kicker}</span>
        </p>

        <h3
          id="credentials-heading"
          aria-label={copy.heading}
          className="edu-scan-title font-sans font-semibold text-ink-primary"
        >
          <ScanText text={groupA} />
          {groupB && <ScanText text={groupB} />}
        </h3>
      </div>

      <EducationTimeline
        experiences={experiences}
        education={education}
        certifications={certifications}
        copy={copy}
        revealed={revealed}
        inView={inView}
        reducedMotion={reducedMotion}
        timelineRef={timelineRef}
      />
    </section>
  );
}
