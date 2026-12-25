export default function PageIntro({
  headingId = "page-heading",
  kicker,
  title,
  lead,
  badge,
  actions,
  dark = false,
}) {
  return (
    <header className={`page-intro ${dark ? "page-intro--dark" : ""}`.trim()}>
      <div className="page-intro-meta tabular-nums-mono">
        {kicker && <p className="page-intro-kicker">{kicker}</p>}
        {badge && <span className="page-intro-badge">{badge}</span>}
      </div>

      <h1 id={headingId} className="page-intro-title">
        {title}
      </h1>

      {lead && <p className="page-intro-lead">{lead}</p>}

      {actions && <div className="page-intro-actions">{actions}</div>}
    </header>
  );
}
