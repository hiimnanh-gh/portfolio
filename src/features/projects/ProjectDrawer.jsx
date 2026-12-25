import { useCallback, useEffect, useRef } from "react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import LiveDemoEmbed from "./LiveDemoEmbed";

export default function ProjectDrawer({
  project,
  projectMeta,
  onClose,
  drawerCopy,
  liveDemoCopy,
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
  const categoryLabel = projectMeta?.categoryLabel ?? project?.category ?? null;
  const visibilityNote = project?.visibilityNote || drawerCopy.privateRepoNote;
  const hasExternalLinks = Boolean(project?.repoUrl || project?.liveUrl);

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
      className="animate-studio-drawer m-0 mb-0 mt-auto max-h-[92vh] w-full max-w-none overflow-y-auto rounded-t-studio-md border-t border-ink-primary bg-sheet p-0 text-ink-primary backdrop:bg-ink-primary/40 supports-[height:100dvh]:max-h-[92dvh] sm:ml-auto sm:mr-0 sm:mt-0 sm:h-full sm:max-h-none sm:max-w-[680px] sm:rounded-none sm:border-l sm:border-t-0"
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
          <div className="flex-1 space-y-7 px-5 py-6 sm:px-7 sm:py-7">
            {/* Overview */}
            <p className="text-base leading-relaxed text-ink-secondary">
              {project.summary}
            </p>

            {/* Architecture Highlights */}
            {Array.isArray(project.architecture) && project.architecture.length > 0 && (
              <section aria-labelledby="drawer-architecture-heading">
                <h4
                  id="drawer-architecture-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {drawerCopy.architecture}
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {project.architecture.map((point, idx) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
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

            {/* Equation / Technical Specification Note */}
            {project.equation && (
              <section
                aria-labelledby="drawer-equation-heading"
                className="rounded-studio-sm border border-hairline bg-recessed p-4 sm:p-5"
              >
                <h4
                  id="drawer-equation-heading"
                  className="text-xs font-semibold text-ink-primary"
                >
                  {drawerCopy.equationNote}
                </h4>

                <div className="tabular-nums-mono mt-3 overflow-x-auto rounded-studio-sm border border-hairline bg-sheet px-3.5 py-2.5 text-sm font-medium text-blueprint">
                  {project.equation.formula}
                </div>

                {project.equation.note && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.equation.note}
                  </p>
                )}

                {Array.isArray(project.equation.legend) && project.equation.legend.length > 0 && (
                  <dl className="mt-3.5 grid grid-cols-1 gap-2 border-t border-hairline pt-3 text-xs sm:grid-cols-2">
                    {project.equation.legend.map(({ symbol, label }) => (
                      <div key={symbol} className="flex items-baseline gap-2">
                        <dt className="tabular-nums-mono shrink-0 font-semibold text-ink-primary">
                          {symbol}
                        </dt>
                        <dd className="text-ink-secondary">{label}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            )}

            {/* On-Demand Single-Iframe Live Demo */}
            {project.embeddable && project.liveUrl && (
              <section aria-label={liveDemoCopy.title}>
                <LiveDemoEmbed
                  key={project.id}
                  url={project.liveUrl}
                  title={project.title}
                  copy={liveDemoCopy}
                  onRegisterFullscreenExit={registerFullscreenExit}
                />
              </section>
            )}

            {/* Tech Stack */}
            {Array.isArray(project.stack) && project.stack.length > 0 && (
              <section aria-labelledby="drawer-stack-heading">
                <h4
                  id="drawer-stack-heading"
                  className="text-sm font-semibold text-ink-primary"
                >
                  {drawerCopy.stack}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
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

            {/* Action Links or Honest Visibility Note */}
            <div className="border-t border-hairline pt-5">
              {hasExternalLinks ? (
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary min-h-[44px]"
                    >
                      {drawerCopy.openDemo}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary min-h-[44px]"
                    >
                      {drawerCopy.viewRepo}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ) : (
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <Lock size={15} aria-hidden="true" className="mt-1 shrink-0" />
                  <span>{visibilityNote}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
