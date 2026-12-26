import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, Plus } from "lucide-react";
import { AVAILABILITY, getCertificationsView, getCreativeView, getEducationView, getExperienceView } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES, PROJECT_CATALOGUE_STATE } from "@/app/routes/routePaths";
import { lazy, Suspense, useState } from "react";
import HanoiPostcard from "@/features/personal-journey/HanoiPostcard";
import Journey from "@/features/personal-journey/Journey";
import "./about.css";

const EducationSection = lazy(() => import("@/features/education-timeline/EducationSection"));

export default function AboutPage() {
  const { lang, locale, profile } = useLanguage();
  const copy = locale.pages.about;
  const [archiveLoaded, setArchiveLoaded] = useState(false);
  const creative = getCreativeView(lang);
  const { leadership } = creative;

  return (
    <div className="studio-body person-page">
      <div className="person-hero">
        <header>
          <p className="person-label">{copy.kicker} / {profile.fullName}</p>
          <h1 id="about-heading">{copy.hello}<br /><em>{profile.displayName}.</em></h1>
          <p className="person-title">{profile.primaryTitle} · {profile.secondaryTitle}</p>
          <p className="person-intro">{copy.intro}</p>
          <div className="person-links">
            <Link to={ROUTES.development} state={PROJECT_CATALOGUE_STATE}>{copy.projectsCta}<ArrowUpRight size={17}/></Link>
            <Link to={ROUTES.contact}>{copy.contactCta}<ArrowUpRight size={17}/></Link>
          </div>
        </header>
        <HanoiPostcard city={profile.city} copy={copy.postcard} />
      </div>
      <Journey copy={copy.journey} creative={creative} lang={lang} />
      <details className="person-archive" onToggle={event => {
        if (event.currentTarget.open) setArchiveLoaded(true);
      }}>
        <summary>{locale.capabilities.archive.kicker}<Plus aria-hidden="true" /></summary>
        {archiveLoaded && (
          <Suspense fallback={<p role="status">{locale.common.loadingPage}</p>}>
            <EducationSection experiences={getExperienceView(lang)} education={getEducationView(lang)}
              certifications={getCertificationsView(lang)} copy={locale.capabilities.archive} />
          </Suspense>
        )}
      </details>
      <section className="person-section" aria-labelledby="about-leadership-heading">
        <div>
          <p className="person-label">{copy.leadershipKicker} / {leadership.periodLabel}</p>
          <h2 id="about-leadership-heading">{leadership.role}</h2>
          <Link to={ROUTES.creative}>{copy.moreArts}<ArrowUpRight size={18}/></Link>
        </div>
        <div>
          <p>{leadership.summary}</p>
          <h3>{copy.interestsHeading}</h3>
          <p>{creative.personalInterests.join(" · ")}</p>
        </div>
      </section>
      <section className="person-section" aria-labelledby="about-availability-heading">
        <div>
          <p className="person-label">{copy.availabilityHeading}</p>
          <h2 id="about-availability-heading">{profile.availabilityLabel}</h2>
          <Link to={ROUTES.contact}>{copy.contactCta}<ArrowUpRight size={18} /></Link>
        </div>
        <dl>
          <dt>{copy.targetRolesLabel}</dt><dd>{AVAILABILITY.targetRoles.join(" · ")}</dd>
          <dt>{copy.locationLabel}</dt><dd>{profile.location}</dd>
          <dt>{copy.workModesLabel}</dt><dd>{copy.workModesValue}</dd>
        </dl>
      </section>
    </div>
  );
}
