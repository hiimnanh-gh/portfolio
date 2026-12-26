import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import AcademicIllustration from "./AcademicIllustration";
import CredentialDisplay from "./CredentialDisplay";

export default function EducationTimeline({
  experiences,
  education,
  certifications,
  copy,
  revealed,
  inView,
  reducedMotion,
  timelineRef,
}) {
  const [activeEntry, setActiveEntry] = useState(0);

  const educationItem = education[0] ?? null;
  const certificationItem = certifications[0] ?? null;

  return (
    <div
      ref={timelineRef}
      className="edu-archive"
      data-revealed={revealed ? "true" : "false"}
      data-in-view={inView ? "true" : "false"}
    >
      {/* Left Vertical Engineering Timeline Spine */}
      <div className="edu-spine" aria-hidden="true">
        <span className="edu-spine-track" />
        <span className="edu-spine-fill" />
        <span className="edu-spine-signal" />
      </div>

      {/* ENTRY 01 — WORK EXPERIENCE */}
      {experiences.length > 0 && (
        <div
          className="edu-milestone"
          data-active={activeEntry === 0 ? "true" : "false"}
          onPointerEnter={() => setActiveEntry(0)}
          onFocus={() => setActiveEntry(0)}
        >
          <div className="edu-node-wrap" aria-hidden="true">
            <span className="edu-node-ring" />
            <span className="edu-node-core" />
            <svg className="edu-connector" viewBox="0 0 64 20" fill="none">
              <path pathLength="1" d="M0 10 H24 L32 4 H64" />
            </svg>
          </div>

          <div className="space-y-5">
            <p className="edu-archive-divider tabular-nums-mono">
              <span>01</span>
              <span aria-hidden="true">/</span>
              <span>{copy.experienceDivider}</span>
            </p>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="flex flex-col justify-between rounded-studio-md border border-hairline bg-sheet p-5 sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="tabular-nums-mono font-semibold text-blueprint">
                        {exp.periodLabel}
                      </span>
                      <span className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2 py-0.5 text-[11px] text-ink-secondary">
                        {exp.employmentTypeLabel}
                      </span>
                    </div>

                    <h4 className="mt-3 text-lg font-bold tracking-[-0.02em] text-ink-primary sm:text-xl">
                      {exp.role}
                    </h4>

                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-ink-secondary">
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline decoration-blueprint/50 underline-offset-4 transition-colors hover:text-signal"
                        >
                          <span>{exp.company}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <span>{exp.company}</span>
                      )}
                      {exp.evaluationLabel && (
                        <span className="tabular-nums-mono rounded-studio-sm border border-signal/35 bg-signal/10 px-2 py-0.5 text-[11px] font-semibold text-signal">
                          {exp.evaluationLabel}
                        </span>
                      )}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {exp.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-secondary">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {exp.technologies.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                      {exp.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2 py-0.5 text-[11px] text-ink-secondary"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ENTRY 02 — HIGHER EDUCATION (CMC University) */}
      {educationItem && (
        <div
          className="edu-milestone edu-milestone-academic"
          data-active={activeEntry === 1 ? "true" : "false"}
          onPointerEnter={() => setActiveEntry(1)}
          onFocus={() => setActiveEntry(1)}
        >
          <div className="edu-node-wrap" aria-hidden="true">
            <span className="edu-node-ring" />
            <span className="edu-node-core" />
            <svg className="edu-connector" viewBox="0 0 64 20" fill="none">
              <path pathLength="1" d="M0 10 H24 L32 4 H64" />
            </svg>
          </div>

          <article className="edu-university-layout">
            <div className="edu-university-copy">
              <div className="edu-period-block">
                <p className="edu-entry-kicker tabular-nums-mono">
                  <span>02</span>
                  <span aria-hidden="true">/</span>
                  <span>{educationItem.institution}</span>
                </p>

                <div className="edu-date-display">
                  <span className="edu-date-years tabular-nums-mono">
                    {educationItem.periodLabel}
                  </span>
                  {educationItem.statusBadge && (
                    <span className="edu-date-qualifier tabular-nums-mono">
                      {educationItem.statusBadge}
                    </span>
                  )}
                </div>
              </div>

              <h4 className="edu-university-title">{educationItem.title}</h4>
              {educationItem.specialization && (
                <p className="edu-university-spec tabular-nums-mono">
                  {educationItem.specialization}
                </p>
              )}

              <p className="edu-university-desc">{educationItem.summary}</p>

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

            <div className="edu-university-visual">
              <AcademicIllustration
                copy={copy}
                revealed={revealed}
                reducedMotion={reducedMotion}
                active={activeEntry === 1}
              />
            </div>
          </article>
        </div>
      )}

      {/* ENTRY 03 — LANGUAGE CREDENTIAL (IELTS Academic · British Council · 2024) */}
      {certificationItem && (
        <div
          className="edu-milestone edu-milestone-credential"
          data-active={activeEntry === 2 ? "true" : "false"}
          onPointerEnter={() => setActiveEntry(2)}
          onFocus={() => setActiveEntry(2)}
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
              <span>03</span>
              <span aria-hidden="true">/</span>
              <span>{copy.certificationDivider}</span>
            </p>

            <CredentialDisplay
              copy={copy}
              item={certificationItem}
              revealed={revealed}
              reducedMotion={reducedMotion}
              active={activeEntry === 2}
              onActivate={() => setActiveEntry(2)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
