import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import PageIntro from "@/shared/ui/PageIntro";
import EducationSection from "@/features/education-timeline/EducationSection";
import {
  AVAILABILITY,
  formatTemplate,
  getCertificationsView,
  getCreativeView,
  getEducationView,
  getExperienceView,
} from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES } from "@/app/routes/routePaths";

export default function AboutPage() {
  const { lang, locale, profile } = useLanguage();
  const aboutCopy = locale.pages.about;
  const experiences = getExperienceView(lang);
  const education = getEducationView(lang);
  const certifications = getCertificationsView(lang);
  const creative = getCreativeView(lang);

  return (
    <div className="studio-body pb-16 sm:pb-24">
      <PageIntro
        headingId="about-heading"
        kicker={aboutCopy.kicker}
        title={aboutCopy.title}
        lead={aboutCopy.lead}
        badge={profile.availabilityLabel}
        actions={
          <>
            <Link to={ROUTES.contact} className="btn-primary min-h-[44px]">
              <span>{aboutCopy.contactCta}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to={ROUTES.development} className="btn-secondary min-h-[44px]">
              <span>{aboutCopy.projectsCta}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* Availability & Professional Positioning */}
      <section
        aria-labelledby="about-availability-heading"
        className="rounded-studio-md border border-hairline bg-sheet p-6 sm:p-8"
      >
        <h2
          id="about-availability-heading"
          className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal"
        >
          {aboutCopy.availabilityHeading}
        </h2>
        <dl className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <dt className="tabular-nums-mono text-xs uppercase tracking-[0.05em] text-ink-muted">
              {aboutCopy.targetRolesLabel}
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink-primary sm:text-base">
              {AVAILABILITY.targetRoles.join(" · ")}
            </dd>
          </div>
          <div>
            <dt className="tabular-nums-mono text-xs uppercase tracking-[0.05em] text-ink-muted">
              {aboutCopy.locationLabel}
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink-primary sm:text-base">
              {profile.location}
            </dd>
          </div>
          <div>
            <dt className="tabular-nums-mono text-xs uppercase tracking-[0.05em] text-ink-muted">
              {aboutCopy.workModesLabel}
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              {aboutCopy.workModesValue}
            </dd>
          </div>
        </dl>
      </section>

      {/* Work Experience, CMC University (degree-pending) & IELTS 6.0 */}
      <EducationSection
        experiences={experiences}
        education={education}
        certifications={certifications}
        copy={locale.capabilities.archive}
      />

      {/* Student Club Leadership & Personal Interests */}
      <section
        aria-labelledby="about-leadership-heading"
        className="mt-14 border-t border-hairline pt-12"
      >
        <p className="tabular-nums-mono text-xs font-semibold uppercase tracking-[0.08em] text-signal">
          {aboutCopy.leadershipKicker}
        </p>
        <h2
          id="about-leadership-heading"
          className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink-primary sm:text-4xl"
        >
          {aboutCopy.leadershipHeading}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="rounded-studio-md border border-hairline bg-sheet p-6 lg:col-span-7">
            <div className="tabular-nums-mono flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span>{creative.leadership.periodLabel}</span>
              <span className="rounded-studio-sm border border-hairline bg-recessed/70 px-2 py-0.5 text-ink-secondary">
                {formatTemplate(aboutCopy.membersBadgeTemplate, {
                  members: creative.leadership.approximateMembers,
                })}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-semibold text-ink-primary">
              {creative.leadership.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-blueprint">
              {creative.leadership.organization}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {creative.leadership.summary}
            </p>
            <ul className="mt-4 space-y-2">
              {creative.leadership.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="rounded-studio-md border border-hairline bg-sheet p-6 lg:col-span-5">
            <h3 className="text-lg font-semibold text-ink-primary">
              {aboutCopy.interestsHeading}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {creative.personalInterests.map((interest) => (
                <li
                  key={interest}
                  className="tabular-nums-mono rounded-studio-sm border border-hairline bg-recessed/70 px-3 py-1.5 text-xs text-ink-primary"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
