import SmartHomeLab from "@/features/electronics/SmartHomeLab";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, Info } from "lucide-react";
import ElectronicsLab from "@/features/electronics/ElectronicsLab";
import { getEmbeddedView, getProjectBySlug, localizeProject } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES, PROJECT_CATALOGUE_STATE } from "@/app/routes/routePaths";

export default function EmbeddedPage() {
  const { lang, locale } = useLanguage();
  const embedded = getEmbeddedView(lang);
  const pageCopy = locale.pages.embedded;

  const rawSmartHome = getProjectBySlug("smart-home");
  const smartHome = rawSmartHome ? localizeProject(rawSmartHome, lang) : null;

  return (
    <div className="studio-body pb-16 sm:pb-24">
      <ElectronicsLab copy={pageCopy} summary={embedded.summary} />

      {smartHome && (
        <SmartHomeLab project={smartHome} page={pageCopy} repoLabel={locale.development.drawer.viewRepo} />
      )}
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

      <Link to={ROUTES.development} state={PROJECT_CATALOGUE_STATE} className="btn-secondary mt-6 min-h-[44px]">{pageCopy.viewAllProjectsCta}<ArrowRight size={16} /></Link>
    </div>
  );
}
