import { useCallback, useEffect, useRef } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, Info, Lock, X } from "lucide-react";
import LiveDemoEmbed from "./LiveDemoEmbed";
import { getProjectPath } from "@/shared/routes/routePaths";
import { formatTemplate } from "@/content";

export default function ProjectDrawer({
  project,
  projectMeta,
  onClose,
  drawerCopy,
  liveDemoCopy,
  commonCopy,
}) {
  const dialogRef = useRef(null);
  const exitFullscreenRef = useRef(null);
  const isOpen = Boolean(project);

  const registerFullscreenExit = useCallback((fn) => {
    exitFullscreenRef.current = fn;
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    if (!isOpen && dialog.open) {
      exitFullscreenRef.current = null;
      dialog.close();
    }
  }, [isOpen, project?.id]);

  const indexLabel = projectMeta?.indexLabel ?? null;
  const categoryLabel = projectMeta?.categoryLabel ?? project?.primaryCategoryLabel ?? null;
  const githubUrl = project?.links?.github ?? null;
  const demoUrl = project?.links?.demo ?? null;
  const hasExternalLinks = Boolean(githubUrl || demoUrl);

  const teamLabel = project?.teamSize
    ? project.teamSize > 1
      ? formatTemplate(commonCopy.teamMembersTemplate, { count: project.teamSize })
      : commonCopy.soloDeveloper
    : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={project ? "project-drawer-title" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        if (exitFullscreenRef.current) {
          exitFullscreenRef.current();
          return;
        }
        onClose();
      }}
      onClose={(event) => {
        if (isOpen && !event.currentTarget.open) {
          onClose();
        }
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          if (exitFullscreenRef.current) {
            exitFullscreenRef.current();
            return;
          }
          onClose();
        }
      }}
      className="animate-studio-drawer m-0 mb-0 mt-auto max-h-[92vh] w-full max-w-none overflow-y-auto rounded-t-studio-md border-t border-strong bg-surface-elevated p-0 text-primary shadow-na-overlay backdrop:bg-[var(--color-overlay)] supports-[height:100dvh]:max-h-[92dvh] sm:ml-auto sm:mr-0 sm:mt-0 sm:h-full sm:max-h-none sm:max-w-[680px] sm:rounded-none sm:border-l sm:border-t-0"
    >
      {project && (
        <div className="flex min-h-full flex-col">
          {/* Sticky Header Bar */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-sheet px-5 py-4 sm:px-7 sm:py-5">
            <div className="min-w-0">
              {(indexLabel || categoryLabel) && (
                <p className="tabular-nums-mono flex flex-wrap items-center gap-2 text-xs">
                  {indexLabel && (
                    <span className="font-semibold text-signal">{indexLabel}</span>
                  )}
                  {indexLabel && categoryLabel && (
                    <span aria-hidden="true" className="text-hairline">/</span>
                  )}
                  {categoryLabel && (
                    <span className="text-ink-muted">{categoryLabel}</span>
                  )}
                </p>
              )}
              <h3
                id="project-drawer-title"
                className="mt-1 text-xl font-bold tracking-[-0.02em] text-ink-primary sm:text-2xl"
              >
                {project.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={drawerCopy.close}
              className="grid min-h-[44px] min-w-[44px] shrink-0 place-items-center rounded-studio-sm border border-hairline bg-sheet text-ink-primary transition-colors hover:bg-recessed"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Structured Case Study Content */}
          <div className="flex-1 space-y-6 px-5 py-6 sm:px-7 sm:py-7">
            {/* Key Factual Metadata Grid */}
            <dl className="grid grid-cols-2 gap-3 rounded-studio-sm border border-hairline bg-recessed/55 p-4 text-xs sm:grid-cols-4">
              <div>
                <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                  {drawerCopy.yearLabel}
                </dt>
                <dd className="mt-1 font-medium text-ink-primary">{project.year}</dd>
              </div>
              <div>
                <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                  {drawerCopy.roleLabel}
                </dt>
                <dd className="mt-1 font-medium text-ink-primary">{project.roleLabel}</dd>
              </div>
              {teamLabel && (
                <div>
                  <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                    {drawerCopy.teamLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-ink-primary">{teamLabel}</dd>
                </div>
              )}
              <div>
                <dt className="tabular-nums-mono uppercase tracking-[0.04em] text-ink-muted">
                  {drawerCopy.statusLabel}
                </dt>
                <dd className="mt-1 font-medium text-ink-primary">{project.statusLabel}</dd>
              </div>
            </dl>

            {/* Summary */}
            <p className="text-base leading-relaxed text-ink-secondary">
              {project.summary}
            </p>

            {/* Personal Contribution */}
            {project.contribution && (
              <section aria-labelledby="drawer-contribution-heading">
                <h4
                  id="drawer-contribution-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {drawerCopy.contribution}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.contribution}
                </p>
              </section>
            )}

            {/* Engineering Challenge */}
            {project.challenge && (
              <section aria-labelledby="drawer-challenge-heading">
                <h4
                  id="drawer-challenge-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {drawerCopy.challenge}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.challenge}
                </p>
              </section>
            )}

            {/* Key Highlights */}
            {Array.isArray(project.highlights) && project.highlights.length > 0 && (
              <section aria-labelledby="drawer-highlights-heading">
                <h4
                  id="drawer-highlights-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {drawerCopy.highlights}
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {project.highlights.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="tabular-nums-mono mt-0.5 shrink-0 text-xs font-medium text-blueprint"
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
                aria-labelledby="drawer-attribution-heading"
                className="rounded-studio-sm border border-blueprint/30 bg-recessed/80 p-4"
              >
                <h4
                  id="drawer-attribution-heading"
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-blueprint"
                >
                  <Info size={14} aria-hidden="true" />
                  {drawerCopy.attributionHeading}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.attributionNote}
                </p>
              </section>
            )}

            {/* On-Demand Single-Iframe Live Demo (DevTools Suite only) */}
            {project.embeddable && demoUrl && (
              <section aria-label={liveDemoCopy.title}>
                <LiveDemoEmbed
                  key={project.id}
                  url={demoUrl}
                  title={project.title}
                  copy={liveDemoCopy}
                  onRegisterFullscreenExit={registerFullscreenExit}
                />
              </section>
            )}

            {/* Personal / Primary Technologies */}
            {Array.isArray(project.technologies) && project.technologies.length > 0 && (
              <section aria-labelledby="drawer-stack-heading">
                <h4
                  id="drawer-stack-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {project.systemTechnologies?.length > 0
                    ? drawerCopy.personalStack
                    : drawerCopy.stack}
                </h4>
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

            {/* Overall Team System Technologies (clearly separated when present) */}
            {Array.isArray(project.systemTechnologies) && project.systemTechnologies.length > 0 && (
              <section aria-labelledby="drawer-system-stack-heading">
                <h4
                  id="drawer-system-stack-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {drawerCopy.systemStack}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.systemTechnologies.map((tech) => (
                    <li
                      key={tech}
                      className="tabular-nums-mono rounded-studio-sm border border-hairline/80 bg-sheet px-2.5 py-1 text-xs text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Verified External Links + Canonical Full Detail Link */}
            <div className="border-t border-hairline pt-5">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <Link
                  to={getProjectPath(project.slug)}
                  onClick={onClose}
                  className="btn-primary min-h-[44px]"
                >
                  {commonCopy.openFullPage}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                {demoUrl && (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary min-h-[44px]"
                  >
                    {drawerCopy.openDemo}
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
                    {drawerCopy.viewRepo}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
              {!hasExternalLinks && (
                <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <Lock size={15} aria-hidden="true" className="mt-1 shrink-0" />
                  <span>{drawerCopy.sourceUnavailableNote}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
