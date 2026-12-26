/**
 * Purpose-Driven Technology Stack Breakdown.
 * Explains WHY each verified technology was used rather than dumping anonymous tag clouds,
 * and clearly distinguishes personal responsibilities vs team-wide system stack.
 */
export default function CaseStudyTechnology({
  sectionId = "cs-technology",
  kicker,
  heading,
  techItems,
  systemTechnologies = [],
  drawerCopy,
  uiCopy,
}) {
  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="cs-block scroll-mt-[calc(var(--header-height)+4.5rem)]"
    >
      <div className="cs-block-head">
        <div>
          <p className="cs-block-kicker tabular-nums-mono">{kicker}</p>
          <h2 id={`${sectionId}-heading`} className="cs-block-heading">
            {heading}
          </h2>
        </div>
      </div>

      <div className="cs-tech-grid">
        {techItems.map((item) => (
          <div key={item.name} className="cs-tech-card">
            <div className="cs-tech-card-head">
              <h3 className="cs-tech-name">{item.name}</h3>
              <span className="cs-tech-group tabular-nums-mono">{item.group}</span>
            </div>
            <p className="cs-tech-purpose">{item.purpose}</p>
          </div>
        ))}
      </div>

      {systemTechnologies.length > 0 && (
        <div className="cs-system-stack">
          <div className="cs-system-stack-head">
            <h3 className="tabular-nums-mono">{drawerCopy.systemStack}</h3>
            <span>{uiCopy.systemStackNote}</span>
          </div>
          <ul className="cs-system-stack-list tabular-nums-mono">
            {systemTechnologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
