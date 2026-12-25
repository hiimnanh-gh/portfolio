import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import PageIntro from "@/shared/ui/PageIntro";
import { getEmbeddedView, getProjectBySlug, localizeProject } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES, getProjectPath } from "@/app/routes/routePaths";

export default function EmbeddedPage() {
  const { lang, locale } = useLanguage();
  const embedded = getEmbeddedView(lang);
  const pageCopy = locale.pages.embedded;

  const rawSmartHome = getProjectBySlug("smart-home");
  const smartHome = rawSmartHome ? localizeProject(rawSmartHome, lang) : null;

  return (
    <div className="studio-body pb-16 sm:pb-24">
      <PageIntro
        headingId="embedded-heading"
        kicker={pageCopy.kicker}
        title={pageCopy.title}
        lead={embedded.summary}
        badge={pageCopy.statusBadge}
        actions={
          <Link to={ROUTES.development} className="btn-secondary min-h-[44px]">
            <span>{pageCopy.viewAllProjectsCta}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Topics & Platforms */}
        <section
          aria-labelledby="embedded-topics-heading"
          className="rounded-studio-md border border-hairline bg-sheet p-6 lg:col-span-7"
        >
          <h2
            id="embedded-topics-heading"
            className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-blueprint"
          >
            {pageCopy.topicsHeading}
          </h2>

          <ul className="mt-4 flex flex-wrap gap-2">
            {embedded.topics.map((topic) => (
              <li
                key={topic}
                className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-3 py-1.5 text-xs font-medium text-ink-primary"
              >
                {topic}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-hairline pt-5">
            <h3 className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
              {pageCopy.learningPlanHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {embedded.learningPlan}
            </p>
          </div>
        </section>

        {/* Transparency Note */}
        <section
          aria-labelledby="embedded-transparency-heading"
          className="rounded-studio-md border border-blueprint/30 bg-recessed/75 p-6 lg:col-span-5"
        >
          <h2
            id="embedded-transparency-heading"
            className="tabular-nums-mono flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-blueprint"
          >
            <Info size={16} aria-hidden="true" />
            <span>{pageCopy.transparencyHeading}</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {embedded.honestyNote}
          </p>
        </section>
      </div>

      {/* SmartHome Ultra Public Project Callout */}
      {smartHome && (
        <section
          aria-labelledby="embedded-smarthome-heading"
          className="mt-8 rounded-studio-md border border-ink-primary bg-sheet p-6 sm:p-8"
        >
          <div className="tabular-nums-mono flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <span className="font-semibold uppercase tracking-[0.08em] text-signal">
              {pageCopy.featuredProjectKicker}
            </span>
            <span>
              {smartHome.year} · {smartHome.statusLabel}
            </span>
          </div>

          <h2
            id="embedded-smarthome-heading"
            className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-3xl"
          >
            {smartHome.title}
          </h2>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
            {smartHome.summary}
          </p>

          {smartHome.attributionNote && (
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-muted">
              {smartHome.attributionNote}
            </p>
          )}

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {smartHome.technologies.map((tech) => (
              <li
                key={tech}
                className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2.5 py-1 text-xs text-ink-primary"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={getProjectPath(smartHome.slug)}
              className="btn-primary min-h-[44px]"
            >
              <span>{pageCopy.viewProjectCta}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {smartHome.links.github && (
              <a
                href={smartHome.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[44px]"
              >
                <span>{locale.development.drawer.viewRepo}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
