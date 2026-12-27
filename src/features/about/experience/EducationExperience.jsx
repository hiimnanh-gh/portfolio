import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { getProjectPath, ROUTES } from "@/app/routes/routePaths";

/**
 * Chapter 03 — Education & Experience.
 * Recruiter-scannable editorial rows built from single-source-of-truth facts:
 * - CMC University (2023 - Nov 2026, ICT / Software Engineering, Program completed · Degree pending + EMS-CAD link)
 * - IELTS Academic 6.0 (British Council · 2024 — no validity claim, no fake certificate)
 * - Rikkeisoft internship (Aug - Nov 2024 — no confidential LMS disclosure)
 * - Programming Instructor (Sep 2026 - Present, Part-time, anonymous employer + link to /teaching)
 */
export default function EducationExperience({ copy, experiences }) {
  const [expandedId, setExpandedId] = useState(null);

  const internExp = experiences.find((e) => e.id === "rikkeisoft-intern");
  const teachExp = experiences.find((e) => e.id === "programming-instructor");

  function toggleRow(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="education-experience"
      tabIndex={-1}
      className="ab-section ab-exp-section"
      aria-labelledby="education-experience-heading"
      data-reveal="editorial"
    >
      <header className="ab-section-head">
        <div>
          <p className="ab-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="education-experience-heading" className="ab-section-title">
            {copy.heading}
          </h2>
          <p className="ab-section-lead">{copy.lead}</p>
        </div>
      </header>

      <div className="ab-exp-groups">
        {/* Work Experience Group */}
        <div className="ab-exp-group">
          <h3 className="ab-group-label tabular-nums-mono">{copy.workGroup}</h3>

          {/* Programming Instructor (Current, anonymous employer) */}
          <article className="ab-exp-row">
            <div className="ab-exp-period tabular-nums-mono">
              <time dateTime="2026-09">{copy.teaching.period}</time>
            </div>
            <div className="ab-exp-body">
              <div className="ab-exp-head">
                <h4>{copy.teaching.role}</h4>
                <p className="ab-exp-org">{copy.teaching.company}</p>
              </div>
              <p className="ab-exp-summary">{copy.teaching.summary}</p>

              <p className="ab-exp-metric-note">{copy.teaching.metricsNote}</p>
              <ul className="ab-metric-pills tabular-nums-mono">
                {copy.teaching.metrics.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>

              <div className="ab-exp-actions">
                <Link to={ROUTES.teaching} vtWorld="teaching" className="ab-inline-link">
                  <span>{copy.teachingLink}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>

                {teachExp?.responsibilities?.length > 0 && (
                  <button
                    type="button"
                    className="ab-expand-btn"
                    aria-expanded={expandedId === "teaching"}
                    onClick={() => toggleRow("teaching")}
                  >
                    <span>
                      {expandedId === "teaching" ? copy.detailsCollapse : copy.detailsExpand}
                    </span>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className="ab-chevron"
                      data-open={expandedId === "teaching" ? "true" : "false"}
                    />
                  </button>
                )}
              </div>

              {expandedId === "teaching" && teachExp?.responsibilities && (
                <ul className="ab-detail-list">
                  {teachExp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>

          {/* Rikkeisoft Internship */}
          <article className="ab-exp-row">
            <div className="ab-exp-period tabular-nums-mono">
              <time dateTime="2024-08">{copy.rikkeisoft.period}</time>
            </div>
            <div className="ab-exp-body">
              <div className="ab-exp-head">
                <h4>{copy.rikkeisoft.role}</h4>
                <p className="ab-exp-org">{copy.rikkeisoft.company}</p>
              </div>
              <p className="ab-exp-summary">{copy.rikkeisoft.summary}</p>

              <ul className="ab-stack-tags tabular-nums-mono">
                {copy.rikkeisoft.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              {internExp?.responsibilities?.length > 0 && (
                <div className="ab-exp-actions">
                  <button
                    type="button"
                    className="ab-expand-btn"
                    aria-expanded={expandedId === "rikkeisoft"}
                    onClick={() => toggleRow("rikkeisoft")}
                  >
                    <span>
                      {expandedId === "rikkeisoft" ? copy.detailsCollapse : copy.detailsExpand}
                    </span>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className="ab-chevron"
                      data-open={expandedId === "rikkeisoft" ? "true" : "false"}
                    />
                  </button>
                </div>
              )}

              {expandedId === "rikkeisoft" && internExp?.responsibilities && (
                <ul className="ab-detail-list">
                  {internExp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        </div>

        {/* Education & English Certification Group */}
        <div className="ab-exp-group">
          <h3 className="ab-group-label tabular-nums-mono">{copy.educationGroup}</h3>

          {/* CMC University */}
          <article className="ab-exp-row">
            <div className="ab-exp-period tabular-nums-mono">
              <time dateTime="2023">{copy.cmc.period}</time>
            </div>
            <div className="ab-exp-body">
              <div className="ab-exp-head">
                <h4>{copy.cmc.institution}</h4>
                <span className="ab-status-badge tabular-nums-mono">{copy.cmc.status}</span>
              </div>
              <p className="ab-exp-field">{copy.cmc.field}</p>
              <p className="ab-exp-spec">{copy.cmc.specialization}</p>

              <div className="ab-capstone-box">
                <span className="ab-capstone-label tabular-nums-mono">
                  {copy.capstoneLabel}
                </span>
                <p className="ab-capstone-title">{copy.cmc.capstoneTitle}</p>
                <p className="ab-capstone-scope">{copy.cmc.capstoneContribution}</p>
                <Link to={getProjectPath("ems-cad")} className="ab-inline-link">
                  <span>{copy.capstoneLink}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* IELTS Academic */}
          <article className="ab-exp-row">
            <div className="ab-exp-period tabular-nums-mono">
              <time dateTime="2024">{copy.ielts.period}</time>
            </div>
            <div className="ab-exp-body">
              <div className="ab-exp-head">
                <h4>{copy.ielts.title}</h4>
                <span className="ab-score-badge tabular-nums-mono">{copy.ielts.overall}</span>
              </div>
              <p className="ab-exp-org tabular-nums-mono">{copy.ielts.issuer}</p>
              <p className="ab-exp-summary">{copy.ielts.note}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
