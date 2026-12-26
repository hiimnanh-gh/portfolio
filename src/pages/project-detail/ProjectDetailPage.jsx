import { Link } from "@/shared/motion/MotionLinks";
import { useParams } from "react-router";
import { ArrowRight, ArrowUpRight, Home, Info, Lock } from "lucide-react";
import ProjectLayout from "@/app/layouts/ProjectLayout";
import ProjectPrint from "@/features/projects/ProjectPrint";
import LiveDemoEmbed from "@/features/projects/LiveDemoEmbed";
import {
  formatTemplate,
  getAllProjects,
  getProjectBySlug,
  localizeProject,
} from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES, PROJECT_CATALOGUE_STATE } from "@/app/routes/routePaths";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { lang, locale } = useLanguage();

  const drawerCopy = locale.development.drawer;
  const liveDemoCopy = locale.development.liveDemo;
  const commonCopy = locale.common;
  const detailCopy = locale.pages.projectDetail;

  const rawProject = getProjectBySlug(slug);

  if (!rawProject) {
    return (
      <ProjectLayout kicker={detailCopy.notFoundKicker}>
        <section
          aria-labelledby="project-not-found-heading"
          className="route-feedback-card"
        >
          <p className="route-feedback-kicker tabular-nums-mono">
            {detailCopy.notFoundKicker}
          </p>
          <h1 id="project-not-found-heading" className="route-feedback-title">
            {detailCopy.notFoundTitle}
          </h1>
          <p className="route-feedback-body">{detailCopy.notFoundDescription}</p>
          {slug && (
            <p className="route-feedback-path tabular-nums-mono">
              <span>{detailCopy.requestedSlugLabel}:</span>
              <code>{slug}</code>
            </p>
          )}
          <div className="route-feedback-actions">
            <Link to={ROUTES.development} state={PROJECT_CATALOGUE_STATE} className="btn-primary min-h-[44px]">
              <span>{commonCopy.exploreProjects}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to={ROUTES.home} className="btn-secondary min-h-[44px]">
              <Home size={16} aria-hidden="true" />
              <span>{commonCopy.returnHome}</span>
            </Link>
          </div>
        </section>
      </ProjectLayout>
    );
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((item) => item.id === rawProject.id);
  const prevRaw = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextRaw =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  const project = localizeProject(rawProject, lang);
  const prevProject = prevRaw ? localizeProject(prevRaw, lang) : null;
  const nextProject = nextRaw ? localizeProject(nextRaw, lang) : null;

  const indexLabel = String(currentIndex + 1).padStart(2, "0");
  const githubUrl = project.links?.github ?? null;
  const demoUrl = project.links?.demo ?? null;
  const hasExternalLinks = Boolean(githubUrl || demoUrl);

  const teamLabel = project.teamSize
    ? project.teamSize > 1
      ? formatTemplate(commonCopy.teamMembersTemplate, {
          count: project.teamSize,
        })
      : commonCopy.soloDeveloper
    : null;

  return (
    <ProjectLayout
      kicker={`${indexLabel} // ${project.caption.code}`}
      prevProject={prevProject}
      nextProject={nextProject}
    >
      <article className="space-y-8">
        {/* Header & Schematic Plate */}
        <header className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal">
              {detailCopy.kicker} · {project.categoryLabels.join(" · ")}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-ink-primary sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {project.summary}
            </p>

            {/* Key Factual Metadata */}
            <dl className="mt-6 grid grid-cols-2 gap-3 rounded-studio-md border border-hairline bg-sheet p-4 text-xs sm:grid-cols-4">
              <div>
                <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                  {drawerCopy.yearLabel}
                </dt>
                <dd className="mt-1 font-semibold text-ink-primary">
                  {project.year}
                </dd>
              </div>
              <div>
                <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                  {drawerCopy.roleLabel}
                </dt>
                <dd className="mt-1 font-semibold text-ink-primary">
                  {project.roleLabel}
                </dd>
              </div>
              {teamLabel && (
                <div>
                  <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                    {drawerCopy.teamLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-ink-primary">
                    {teamLabel}
                  </dd>
                </div>
              )}
              <div>
                <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                  {drawerCopy.statusLabel}
                </dt>
                <dd className="mt-1 font-semibold text-ink-primary">
                  {project.statusLabel}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-4 border-t border-hairline/70 pt-3">
                <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                  {drawerCopy.typeLabel}
                </dt>
                <dd className="mt-1 font-medium text-ink-secondary">
                  {project.typeLabel}
                </dd>
              </div>
            </dl>
          </div>

          <div
            aria-hidden="true"
            className="overflow-hidden rounded-studio-md border border-strong bg-[#10262b] lg:col-span-5"
          >
            <div className="chapter-tag">
              <span>{project.caption.code}</span>
              <span>{project.caption.tag}</span>
            </div>
            <div className="project-graphic h-[240px] sm:h-[280px]">
              <ProjectPrint id={project.id} variant={project.visualVariant} />
            </div>
          </div>
        </header>

        {/* Contribution & Engineering Challenge */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.contribution && (
            <section
              aria-labelledby="detail-contribution-heading"
              className="rounded-studio-md border border-hairline bg-sheet p-6"
            >
              <h2
                id="detail-contribution-heading"
                className="text-base font-semibold text-ink-primary"
              >
                {drawerCopy.contribution}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.contribution}
              </p>
            </section>
          )}

          {project.challenge && (
            <section
              aria-labelledby="detail-challenge-heading"
              className="rounded-studio-md border border-hairline bg-sheet p-6"
            >
              <h2
                id="detail-challenge-heading"
                className="text-base font-semibold text-ink-primary"
              >
                {drawerCopy.challenge}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.challenge}
              </p>
            </section>
          )}
        </div>

        {/* Highlights */}
        {Array.isArray(project.highlights) && project.highlights.length > 0 && (
          <section
            aria-labelledby="detail-highlights-heading"
            className="rounded-studio-md border border-hairline bg-sheet p-6"
          >
            <h2
              id="detail-highlights-heading"
              className="text-base font-semibold text-ink-primary"
            >
              {drawerCopy.highlights}
            </h2>
            <ol className="mt-4 space-y-3">
              {project.highlights.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="tabular-nums-mono mt-0.5 shrink-0 text-xs font-semibold text-blueprint"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Transparent Attribution / Hardware Status Note */}
        {project.attributionNote && (
          <section
            aria-labelledby="detail-attribution-heading"
            className="rounded-studio-md border border-blueprint/30 bg-recessed/75 p-5"
          >
            <h2
              id="detail-attribution-heading"
              className="tabular-nums-mono flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-blueprint"
            >
              <Info size={15} aria-hidden="true" />
              <span>{drawerCopy.attributionHeading}</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.attributionNote}
            </p>
          </section>
        )}

        {/* On-Demand Single-Iframe Live Demo (DevTools Suite only) */}
        {project.embeddable && demoUrl && (
          <section aria-labelledby="detail-live-demo-heading">
            <h2
              id="detail-live-demo-heading"
              className="mb-3 text-base font-semibold text-ink-primary"
            >
              {detailCopy.liveDemoHeading}
            </h2>
            <LiveDemoEmbed
              key={project.id}
              url={demoUrl}
              title={project.title}
              copy={liveDemoCopy}
            />
          </section>
        )}

        {/* Technologies */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {Array.isArray(project.technologies) && project.technologies.length > 0 && (
            <section
              aria-labelledby="detail-stack-heading"
              className="rounded-studio-md border border-hairline bg-sheet p-6"
            >
              <h2
                id="detail-stack-heading"
                className="text-sm font-semibold text-ink-primary"
              >
                {project.systemTechnologies?.length > 0
                  ? drawerCopy.personalStack
                  : drawerCopy.stack}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2.5 py-1 text-xs text-ink-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {Array.isArray(project.systemTechnologies) &&
            project.systemTechnologies.length > 0 && (
              <section
                aria-labelledby="detail-system-stack-heading"
                className="rounded-studio-md border border-hairline bg-sheet p-6"
              >
                <h2
                  id="detail-system-stack-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {drawerCopy.systemStack}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.systemTechnologies.map((tech) => (
                    <li
                      key={tech}
                      className="tabular-nums-mono rounded-studio-sm border border-hairline/80 bg-paper px-2.5 py-1 text-xs text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>
            )}
        </div>

        {/* Approved External Links */}
        <div className="border-t border-hairline pt-6">
          {hasExternalLinks ? (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary min-h-[44px]"
                >
                  <span>{drawerCopy.openDemo}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary min-h-[44px]"
                >
                  <span>{drawerCopy.viewRepo}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          ) : (
            <p className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
              <Lock size={15} aria-hidden="true" className="mt-1 shrink-0" />
              <span>{drawerCopy.sourceUnavailableNote}</span>
            </p>
          )}
        </div>
      </article>
    </ProjectLayout>
  );
}
