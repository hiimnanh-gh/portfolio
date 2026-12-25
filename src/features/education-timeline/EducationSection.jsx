import { useRef } from "react";
import ScanText from "@/shared/motion/ScanText";
import EducationTimeline from "./EducationTimeline";
import { useEducationReveal } from "./useEducationReveal";
import "./education.css";

function splitEducationHeading(heading, vi) {
  if (vi && heading.includes("và ")) {
    const idx = heading.indexOf("và ") + 3;
    return [heading.slice(0, idx).trim(), heading.slice(idx).trim()];
  }
  if (!vi && heading.includes("and ")) {
    const idx = heading.indexOf("and ") + 4;
    return [heading.slice(0, idx).trim(), heading.slice(idx).trim()];
  }
  const words = String(heading || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [words[0] ?? "", ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function EducationSection({ credentials, vi }) {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const { revealed, inView, reducedMotion } = useEducationReveal(sectionRef, timelineRef);

  const [groupA, groupB] = splitEducationHeading(credentials.heading, vi);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      aria-labelledby="credentials-heading"
      className="edu-section scroll-mt-[68px]"
      data-revealed={revealed ? "true" : "false"}
      data-in-view={inView ? "true" : "false"}
    >
      {/* Fine horizontal engineering registration rule separating Capabilities & Archive */}
      <div className="edu-top-rule" aria-hidden="true">
        <span className="edu-top-rule-line" />
        <span className="edu-top-rule-node" />
      </div>

      {/* Cinematic Subsection Heading */}
      <div className="edu-header">
        <p className="edu-kicker" aria-hidden="true">
          <span className="edu-kicker-code">03.1</span>
          <span className="edu-kicker-rule" />
          <span>{vi ? "Hồ sơ học vấn & chứng chỉ" : "Academic archive & credentials"}</span>
        </p>

        <h3
          id="credentials-heading"
          aria-label={credentials.heading}
          className="edu-scan-title font-sans font-semibold text-ink-primary"
        >
          <ScanText text={groupA} />
          {groupB && <ScanText text={groupB} />}
        </h3>
      </div>

      {/* Interactive Engineering Timeline & Credential Visualizations */}
      <EducationTimeline
        vi={vi}
        items={credentials.items}
        revealed={revealed}
        inView={inView}
        reducedMotion={reducedMotion}
        timelineRef={timelineRef}
      />
    </section>
  );
}
