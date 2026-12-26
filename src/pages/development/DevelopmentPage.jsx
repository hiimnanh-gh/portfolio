import { useSearchParams } from "react-router";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, ArrowUpRight, GitBranch } from "lucide-react";
import DevelopmentHero from "@/features/development/hero/DevelopmentHero";
import FeaturedShowcase from "@/features/development/showcase/FeaturedShowcase";
import ProjectArchive from "@/features/development/archive/ProjectArchive";
import TechMatrixSection from "@/features/capabilities/TechMatrixSection";
import EngineeringProcess from "@/features/development/process/EngineeringProcess";
import { getAvailableCategories } from "@/content";
import { getDevelopmentShowcaseLocale } from "@/content/locales/developmentShowcase";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import { ROUTES } from "@/shared/routes/routePaths";
import "./development.css";

/**
 * Software Development Showcase Page (`/development`).
 * Structured into five focused editorial chapters:
 *   00. Engineering Hero & Interactive Exploded Architecture
 *   01. Selected Work (`#works` — 4 interactive project showcases)
 *   02. Project Archive (`#archive` — category filters + Grid/List modes)
 *   03. Technical Capabilities (`#capabilities` — 3D particle sculpture + skill inventory)
 *   04. Engineering Process (`#process` — 5-step interactive pipeline)
 * Followed by a concise recruitment CTA connecting smoothly into SiteFooter.
 */
export default function DevelopmentPage() {
  const { lang, locale, profile } = useLanguage();
  const reducedMotion = useMotionPreference();
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = getAvailableCategories(lang);
  const rawCategory = searchParams.get("category") ?? "all";
  const validCategory = categories.some((category) => category.id === rawCategory)
    ? rawCategory
    : "all";

  function handleCategoryChange(nextCategory) {
    const isValid = categories.some((category) => category.id === nextCategory);
    const normalized = isValid ? nextCategory : "all";
    const nextParams = new URLSearchParams(searchParams);
    if (normalized === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", normalized);
    }
    setSearchParams(nextParams, { replace: true, preventScrollReset: true });
  }

  const devCopy = locale.development;
  const routeShowcaseCopy = getDevelopmentShowcaseLocale(lang);
  const heroCopy = {
    ...devCopy.hero,
    architecture: routeShowcaseCopy.architecture,
  };
  const showcaseCopy = {
    ...devCopy.showcase,
    previews: routeShowcaseCopy.previews,
  };
  const ending = devCopy.ending;

  return (
    <div className="studio-body dev-page">
      <DevelopmentHero
        lang={lang}
        copy={heroCopy}
        reducedMotion={reducedMotion}
      />

      <FeaturedShowcase
        lang={lang}
        copy={showcaseCopy}
        drawerCopy={devCopy.drawer}
        reducedMotion={reducedMotion}
      />

      <ProjectArchive
        lang={lang}
        copy={devCopy.archive}
        sharedCopy={devCopy}
        activeCategory={validCategory}
        onCategoryChange={handleCategoryChange}
      />

      <TechMatrixSection
        lang={lang}
        copy={locale.capabilities}
      />

      <EngineeringProcess copy={routeShowcaseCopy.process} />

      <section className="dev-ending" aria-labelledby="dev-ending-heading">
        <div className="dev-ending-lead">
          <p className="dev-ending-kicker tabular-nums-mono">{ending.kicker}</p>
          <h2 id="dev-ending-heading" className="dev-ending-title">
            {ending.heading}
          </h2>
        </div>

        <div className="dev-ending-aside">
          <p className="dev-ending-body">{ending.body}</p>
          <div className="dev-ending-actions">
            <Link to={ROUTES.contact} className="dev-ending-btn dev-ending-btn--primary">
              <span>{ending.contactCta}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dev-ending-btn dev-ending-btn--secondary"
              >
                <GitBranch size={16} aria-hidden="true" />
                <span>{ending.githubCta}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
