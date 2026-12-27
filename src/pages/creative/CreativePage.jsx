import { Suspense, lazy, useCallback } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/shared/motion/MotionLinks";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { useLanguage } from "@/shared/contexts/languageContext";
import { formatTemplate, getCreativeView } from "@/content";
import { getCreativeStudioLocale } from "@/content/locales/creativeStudio";
import { ROUTES } from "@/app/routes/routePaths";
import CreativeHero from "@/features/creative/hero/CreativeHero";
import CreativeJourney from "@/features/creative/journey/CreativeJourney";
import "./creative-page.css";

// Code-split heavy interactive studios into independent route-scoped lazy chunks
const MusicStudio = lazy(() => import("@/features/creative/music/MusicStudio"));
const PhotographyStage = lazy(() => import("@/features/creative/photography/PhotographyStage"));
const CinematographyStudio = lazy(() =>
  import("@/features/creative/cinematography/CinematographyStudio")
);

function StudioFallback({ label }) {
  return (
    <div className="cr-studio-fallback" role="status" aria-live="polite">
      <span className="cr-fallback-pulse" aria-hidden="true" />
      <span className="tabular-nums-mono">{label}</span>
    </div>
  );
}

export default function CreativePage() {
  const { lang, locale } = useLanguage();
  const { reducedMotion } = useAdaptiveMotion();
  const { music, photography, filmmaking, leadership, personalInterests } = getCreativeView(lang);
  const pageCopy = locale.pages.creative;
  const t = getCreativeStudioLocale(lang);

  const since = (year, approximate = false) =>
    formatTemplate(
      approximate ? locale.common.approxSinceYearTemplate : locale.common.sinceYearTemplate,
      { year }
    );

  const jumpToSection = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      target.scrollIntoView({
        block: "start",
        behavior: reducedMotion ? "auto" : "smooth",
      });
      requestAnimationFrame(() => {
        if (target.isConnected) {
          target.focus({ preventScroll: true });
        }
      });
    },
    [reducedMotion]
  );

  return (
    <div className="studio-body creative-page">
      {/* Chapter 00 — Cinematic Creative Hero */}
      <CreativeHero
        copy={t.hero}
        alt={pageCopy.studio.sceneAlt}
        onJumpToSection={jumpToSection}
      />

      {/* Chapter 01 — Interactive Music Studio & Audio-Reactive Visualizer */}
      <Suspense fallback={<StudioFallback label={t.music.kicker} />}>
        <MusicStudio
          copy={t.music}
          musicProfile={music}
          creditCopy={{
            instrumentsLabel: pageCopy.instrumentsLabel,
            genresLabel: pageCopy.activitiesLabel,
            toolsLabel: pageCopy.toolsLabel,
          }}
        />
      </Suspense>

      {/* Chapter 02 — Photography Lab, Camera Simulator & Digital Contact Sheet */}
      <Suspense fallback={<StudioFallback label={t.photography.kicker} />}>
        <PhotographyStage
          lang={lang}
          copy={t.photography}
          photographyProfile={photography}
          sinceLabel={since(photography.sinceYear, photography.approximateStart)}
        />
      </Suspense>

      {/* Chapter 03 — Cinematography Three-Point Lighting & Color Grading Studio */}
      <Suspense fallback={<StudioFallback label={t.cinematography.kicker} />}>
        <CinematographyStudio
          copy={t.cinematography}
          filmProfile={filmmaking}
          sinceLabel={since(filmmaking.sinceYear)}
          rooftopAlt={pageCopy.studio.sceneAlt}
        />
      </Suspense>

      {/* Chapter 04 — Personal Creative Journey (2015 -> 2026) */}
      <CreativeJourney
        copy={t.journey}
        leadership={leadership}
        filmmaking={filmmaking}
        personalInterests={personalInterests}
        membersBadgeTemplate={pageCopy.membersBadgeTemplate}
      />

      {/* Chapter 05 — Closing Continuity & Cross-World Pathways */}
      <aside className="cr-closing" aria-labelledby="creative-closing-heading" data-reveal="editorial">
        <div className="cr-closing-copy">
          <p className="cr-kicker tabular-nums-mono">{t.closing.kicker}</p>
          <h2 id="creative-closing-heading" className="cr-closing-title">
            {t.closing.heading}
          </h2>
          <p className="cr-closing-body">{t.closing.body}</p>
        </div>

        <nav className="cr-closing-links" aria-label={t.closing.kicker}>
          <Link to={ROUTES.about} className="cr-closing-link cr-closing-link--primary">
            <span>{t.closing.links.about}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to={ROUTES.contact} className="cr-closing-link">
            <span>{t.closing.links.contact}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to={ROUTES.teaching} vtWorld="teaching" className="cr-closing-link">
            <span>{t.closing.links.teaching}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to={ROUTES.development} vtWorld="development" className="cr-closing-link">
            <span>{t.closing.links.development}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </nav>
      </aside>
    </div>
  );
}
