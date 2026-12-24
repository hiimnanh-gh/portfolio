import { useState } from "react";
import AcademicIllustration from "./AcademicIllustration";
import CredentialDisplay from "./CredentialDisplay";

function parseAcademicPeriod(period) {
  const match = String(period || "").match(/^(\d{4})\s*[-–—]\s*(\d{4})\s*(.*)$/);
  if (!match) {
    return {
      start: null,
      end: null,
      range: String(period || ""),
      qualifier: "",
    };
  }
  return {
    start: match[1],
    end: match[2],
    range: `${match[1]} — ${match[2]}`,
    qualifier: match[3].trim(),
  };
}

export default function EducationTimeline({
  vi,
  items,
  revealed,
  inView,
  reducedMotion,
  timelineRef,
}) {
  const [activeEntry, setActiveEntry] = useState(0);

  const educationItem = items.find((item) => item.type === "education") ?? items[0];
  const credentialItem = items.find((item) => item.type === "certification") ?? items[1];
  const periodInfo = parseAcademicPeriod(educationItem?.period);

  return (
    <div
      ref={timelineRef}
      className="edu-archive"
      data-revealed={revealed ? "true" : "false"}
      data-in-view={inView ? "true" : "false"}
    >
      {/* Left Vertical Engineering Timeline Spine (scroll-driven progression) */}
      <div className="edu-spine" aria-hidden="true">
        <span className="edu-spine-track" />
        <span className="edu-spine-fill" />
        <span className="edu-spine-signal" />
      </div>

      {/* ENTRY 01 — CHRONOLOGICAL ACADEMIC FORMATION (CMC University) */}
      {educationItem && (
        <div
          className="edu-milestone edu-milestone-academic"
          data-active={activeEntry === 0 ? "true" : "false"}
          onPointerEnter={() => setActiveEntry(0)}
          onFocus={() => setActiveEntry(0)}
        >
          {/* Milestone Node + Orthogonal PCB Connector */}
          <div className="edu-node-wrap" aria-hidden="true">
            <span className="edu-node-ring" />
            <span className="edu-node-core" />
            <svg className="edu-connector" viewBox="0 0 64 20" fill="none">
              <path pathLength="1" d="M0 10 H24 L32 4 H64" />
            </svg>
          </div>

          <article className="edu-university-layout">
            {/* Academic Dossier Copy */}
            <div className="edu-university-copy">
              <div className="edu-period-block">
                <p className="edu-entry-kicker tabular-nums-mono">
                  <span>01</span>
                  <span aria-hidden="true">/</span>
                  <span>{educationItem.institution}</span>
                </p>

                <div className="edu-date-display">
                  {periodInfo.start && periodInfo.end ? (
                    <time
                      dateTime={`${periodInfo.start}/${periodInfo.end}`}
                      className="edu-date-years tabular-nums-mono"
                    >
                      {periodInfo.start}
                      <span className="edu-date-dash" aria-hidden="true">—</span>
                      {periodInfo.end}
                    </time>
                  ) : (
                    <span className="edu-date-years tabular-nums-mono">{periodInfo.range}</span>
                  )}

                  {periodInfo.qualifier && (
                    <span className="edu-date-qualifier tabular-nums-mono">
                      {periodInfo.qualifier}
                    </span>
                  )}
                </div>
              </div>

              <h4 className="edu-university-title">{educationItem.title}</h4>

              <p className="edu-university-desc">{educationItem.description}</p>

              {Array.isArray(educationItem.tags) && educationItem.tags.length > 0 && (
                <ul className="edu-tag-list tabular-nums-mono">
                  {educationItem.tags.map((tag) => (
                    <li key={tag}>
                      <span className="edu-tag-dot" aria-hidden="true" />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Isometric Architectural Blueprint Illustration */}
            <div className="edu-university-visual">
              <AcademicIllustration
                vi={vi}
                revealed={revealed}
                reducedMotion={reducedMotion}
                active={activeEntry === 0}
              />
            </div>
          </article>
        </div>
      )}

      {/* ENTRY 02 — INDEXED CREDENTIAL ARCHIVE (Undated Verified Qualification: IELTS) */}
      {credentialItem && (
        <div
          className="edu-milestone edu-milestone-credential"
          data-active={activeEntry === 1 ? "true" : "false"}
          onPointerEnter={() => setActiveEntry(1)}
          onFocus={() => setActiveEntry(1)}
        >
          <div className="edu-node-wrap" aria-hidden="true">
            <span className="edu-node-ring" />
            <span className="edu-node-core" />
            <svg className="edu-connector" viewBox="0 0 64 20" fill="none">
              <path pathLength="1" d="M0 10 H24 L32 16 H64" />
            </svg>
          </div>

          <div className="edu-credential-slot">
            <p className="edu-archive-divider tabular-nums-mono">
              <span>02</span>
              <span aria-hidden="true">/</span>
              <span>{vi ? "HỒ SƠ CHỨNG CHỈ" : "INDEXED CREDENTIAL"}</span>
            </p>

            <CredentialDisplay
              vi={vi}
              item={credentialItem}
              revealed={revealed}
              reducedMotion={reducedMotion}
              active={activeEntry === 1}
              onActivate={() => setActiveEntry(1)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
