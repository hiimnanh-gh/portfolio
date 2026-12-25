import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroSection from "@/features/hero/HeroSection";
import { getFeaturedProjects, localizeProject } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES, getProjectPath } from "@/app/routes/routePaths";
import { EXPLORE_NAV_ITEMS } from "@/app/routes/navigation";

export default function HomePage() {
  const { lang, locale, profile } = useLanguage();
  const homePageCopy = locale.pages.home;
  const disciplinesCopy = locale.navigation.disciplines;
  const featuredProjects = getFeaturedProjects().map((project) =>
    localizeProject(project, lang)
  );

  return (
    <>
      <HeroSection homeCopy={locale.home} profile={profile} />

      <div className="studio-body space-y-16 py-14 sm:space-y-20 sm:py-20">
        {/* Five Disciplines Overview */}
        <section aria-labelledby="home-disciplines-heading">
          <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal">
            {homePageCopy.disciplinesKicker}
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="home-disciplines-heading"
              className="text-2xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl"
            >
              {homePageCopy.disciplinesHeading}
            </h2>
            <p className="max-w-[46ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              {homePageCopy.disciplinesLead}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {EXPLORE_NAV_ITEMS.map((item) => {
              const copy = disciplinesCopy[item.key];
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  className="group flex flex-col justify-between rounded-studio-md border border-hairline bg-sheet p-5 transition-colors hover:border-blueprint hover:bg-recessed/55"
                >
                  <div>
                    <div className="tabular-nums-mono flex items-center justify-between text-xs text-ink-muted">
                      <span className="font-semibold text-signal">{item.index}</span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blueprint"
                      />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ink-primary">
                      {copy.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {copy.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Public Projects Preview */}
        <section
          aria-labelledby="home-featured-heading"
          className="border-t border-hairline pt-12 sm:pt-16"
        >
          <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal">
            {homePageCopy.featuredKicker}
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="home-featured-heading"
                className="text-2xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl"
              >
                {homePageCopy.featuredHeading}
              </h2>
              <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                {homePageCopy.featuredLead}
              </p>
            </div>

            <Link to={ROUTES.development} className="btn-secondary min-h-[44px]">
              <span>{homePageCopy.viewAllProjects}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group relative flex flex-col justify-between rounded-studio-md border border-hairline bg-sheet p-6 transition-colors hover:border-blueprint"
              >
                <div>
                  <div className="tabular-nums-mono flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>
                      <strong className="text-signal">
                        {String(idx + 1).padStart(2, "0")}
                      </strong>{" "}
                      / {project.primaryCategoryLabel}
                    </span>
                    <span>
                      {project.year} · {project.roleLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink-primary sm:text-2xl">
                    <Link
                      to={getProjectPath(project.slug)}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-studio-md focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-blueprint"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-2 py-0.5 text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <span className="tabular-nums-mono inline-flex items-center gap-1 text-xs font-semibold text-blueprint">
                    {locale.common.viewDetails}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Entry Points to About & Contact */}
        <section
          aria-labelledby="home-next-heading"
          className="border-t border-hairline pt-12 sm:pt-16"
        >
          <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal">
            {homePageCopy.nextStepsKicker}
          </p>
          <h2 id="home-next-heading" className="sr-only">
            {homePageCopy.nextStepsKicker}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-studio-md border border-hairline bg-sheet p-6">
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink-primary">
                  {homePageCopy.aboutCardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {homePageCopy.aboutCardBody}
                </p>
              </div>
              <div className="mt-6">
                <Link to={ROUTES.about} className="btn-secondary min-h-[44px]">
                  <span>{homePageCopy.aboutCardCta}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-studio-md border border-strong bg-[var(--artwork-studio-black)] p-6 text-[var(--artwork-text)]">
              <div>
                <p className="tabular-nums-mono inline-flex items-center gap-2 text-xs text-[#ffb085]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--orange)]"
                  />
                  {profile.availabilityLabel}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#fff4db]">
                  {homePageCopy.contactCardTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#d4d2cb] sm:text-base">
                  {homePageCopy.contactCardBody}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to={ROUTES.contact}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-studio-sm bg-[var(--orange)] px-4 text-sm font-semibold text-[#111] transition-colors hover:bg-[#fff4db]"
                >
                  <span>{homePageCopy.contactCardCta}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
