import { lazy, Suspense, useCallback, useMemo } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { useParams } from "react-router";
import { ArrowRight, Home, Info } from "lucide-react";
import ProjectLayout from "@/app/layouts/ProjectLayout";
import CaseStudyHero from "@/features/case-studies/components/CaseStudyHero";
import CaseStudyReadingNav from "@/features/case-studies/components/CaseStudyReadingNav";
import CaseStudyArchitecture from "@/features/case-studies/components/CaseStudyArchitecture";
import CaseStudyTechnology from "@/features/case-studies/components/CaseStudyTechnology";
import {
  formatTemplate,
  getAllProjects,
  getProjectBySlug,
  localizeProject,
} from "@/content";
import { getCaseStudyData } from "@/content/locales/caseStudies";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import { ROUTES, PROJECT_CATALOGUE_STATE } from "@/app/routes/routePaths";
import "@/features/case-studies/styles/case-study.css";

/* Lazy-loaded project-specific interactive experiences so each heavy module
 * ships in its own async chunk and only downloads when its project is visited. */
const EmsCadExperience = lazy(() =>
  import("@/features/case-studies/experiences/EmsCadExperience")
);
const CinemaExperience = lazy(() =>
  import("@/features/case-studies/experiences/CinemaExperience")
);
const SmartHomeExperience = lazy(() =>
  import("@/features/case-studies/experiences/SmartHomeExperience")
);
const DevToolsExperience = lazy(() =>
  import("@/features/case-studies/experiences/DevToolsExperience")
);
const ArchiveExperience = lazy(() =>
  import("@/features/case-studies/experiences/ArchiveExperience")
);

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { lang, locale } = useLanguage();
  const reducedMotion = useMotionPreference();

  const drawerCopy = locale.development.drawer;
  const liveDemoCopy = locale.development.liveDemo;
  const commonCopy = locale.common;
  const detailCopy = locale.pages.projectDetail;

  const rawProject = getProjectBySlug(slug);

  const jumpToExperience = useCallback(() => {
    const target = document.getElementById("cs-experience");
    if (!target) return;
    target.scrollIntoView({
      block: "start",
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [reducedMotion]);

  const allProjects = useMemo(() => getAllProjects(), []);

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
            <Link
              to={ROUTES.development}
              state={PROJECT_CATALOGUE_STATE}
              className="btn-primary min-h-[44px]"
            >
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

  const currentIndex = allProjects.findIndex((item) => item.id === rawProject.id);
  const totalCount = allProjects.length;
  const nextIndex = (currentIndex + 1) % totalCount;
  const prevRaw = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextRaw = allProjects[nextIndex];

  const project = localizeProject(rawProject, lang);
  const prevProject = prevRaw ? localizeProject(prevRaw, lang) : null;
  const nextProject = nextRaw ? localizeProject(nextRaw, lang) : null;

  const indexLabel = String(currentIndex + 1).padStart(2, "0");
  const nextIndexLabel = String(nextIndex + 1).padStart(2, "0");
  const totalLabel = String(totalCount).padStart(2, "0");

  const { ui, story } = getCaseStudyData(project.id, lang);
  const isFeatured = Boolean(project.featured);

  const teamLabel = project.teamSize
    ? project.teamSize > 1
      ? formatTemplate(commonCopy.teamMembersTemplate, {
          count: project.teamSize,
        })
      : commonCopy.soloDeveloper
    : null;

  const readingSections = isFeatured
    ? [
        { id: "cs-context", label: ui.chapters.context },
        { id: "cs-contribution", label: ui.chapters.contribution },
        { id: "cs-experience", label: ui.chapters.experience },
        { id: "cs-architecture", label: ui.chapters.architecture },
        { id: "cs-decisions", label: ui.chapters.decisions },
        { id: "cs-technology", label: ui.chapters.technology },
        { id: "cs-outcomes", label: ui.chapters.outcomes },
      ]
    : [
        { id: "cs-context", label: ui.chapters.context },
        { id: "cs-experience", label: ui.chapters.experience },
        { id: "cs-technology", label: ui.chapters.technology },
        { id: "cs-outcomes", label: ui.chapters.outcomes },
      ];

  function renderProjectExperience() {
    if (!story?.experience) return null;

    if (project.id === "ems-cad") {
      return (
        <EmsCadExperience
          key="ems-cad"
          copy={story.experience}
          reducedMotion={reducedMotion}
        />
      );
    }
    if (project.id === "cinema-management") {
      return (
        <CinemaExperience
          key="cinema-management"
          copy={story.experience}
          reducedMotion={reducedMotion}
        />
      );
    }
    if (project.id === "smart-home") {
      return (
        <SmartHomeExperience
          key="smart-home"
          copy={story.experience}
          reducedMotion={reducedMotion}
        />
      );
    }
    if (project.id === "devtools-suite") {
      return (
        <DevToolsExperience
          key="devtools-suite"
          copy={story.experience}
          demoUrl={project.links?.demo ?? null}
          projectTitle={project.title}
          liveDemoCopy={liveDemoCopy}
          liveDemoHeading={detailCopy.liveDemoHeading}
        />
      );
    }
    return (
      <ArchiveExperience
        key={project.id}
        projectId={project.id}
        copy={story.experience}
        reducedMotion={reducedMotion}
      />
    );
  }

  return (
    <ProjectLayout
      kicker={`${indexLabel} / ${totalLabel} // ${project.caption.code}`}
      prevProject={prevProject}
      nextProject={nextProject}
      nextIndexLabel={nextIndexLabel}
      totalLabel={totalLabel}
    >
      <article
        className="cs-page"
        data-page-kind="case-study"
        data-project-id={project.id}
        data-tier={isFeatured ? "featured" : "archive"}
      >
        {/* 00. Cinematic Project Case Study Hero */}
        <CaseStudyHero
          project={project}
          story={story}
          indexLabel={indexLabel}
          totalLabel={totalLabel}
          teamLabel={teamLabel}
          drawerCopy={drawerCopy}
          uiCopy={ui}
          onExploreExperience={story?.experience ? jumpToExperience : null}
        />

        {/* Contextual Chapter Reading Navigation */}
        <CaseStudyReadingNav
          key={`nav-${project.id}`}
          sections={readingSections}
          ariaLabel={ui.readingNavAria}
          reducedMotion={reducedMotion}
        />

        {/* 01. Context & Problem */}
        <section
          id="cs-context"
          aria-labelledby="cs-context-heading"
          className="cs-block scroll-mt-[calc(var(--header-height)+4.5rem)]"
        >
          <div className="cs-block-head">
            <div>
              <p className="cs-block-kicker tabular-nums-mono">
                {isFeatured ? ui.sectionKickers.context : ui.sectionKickers.archiveContext}
              </p>
              <h2 id="cs-context-heading" className="cs-block-heading">
                {ui.headings.context}
              </h2>
            </div>
          </div>

          <div className="cs-context-grid">
            <div className="cs-editorial-card">
              <span className="cs-editorial-label tabular-nums-mono">
                {ui.labels.problem}
              </span>
              <p>{story.context.problem}</p>
            </div>
            <div className="cs-editorial-card">
              <span className="cs-editorial-label tabular-nums-mono">
                {ui.labels.audience}
              </span>
              <p>{story.context.audience}</p>
            </div>
            <div className="cs-editorial-card">
              <span className="cs-editorial-label tabular-nums-mono">
                {ui.labels.scope}
              </span>
              <p>{story.context.scope}</p>
            </div>
          </div>

          {/* For Archive projects, include personal contribution concisely right inside Chapter 01 */}
          {!isFeatured && story.contribution && (
            <div className="cs-contrib-grid cs-contrib-grid--two">
              {story.contribution.items.map((item, idx) => (
                <div key={item.title} className="cs-editorial-card">
                  <span className="cs-contrib-num tabular-nums-mono">
                    0{idx + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 02. Personal Role & Contribution (Featured Level 1 dedicated chapter) */}
        {isFeatured && story.contribution && (
          <section
            id="cs-contribution"
            aria-labelledby="cs-contribution-heading"
            className="cs-block scroll-mt-[calc(var(--header-height)+4.5rem)]"
          >
            <div className="cs-block-head">
              <div>
                <p className="cs-block-kicker tabular-nums-mono">
                  {ui.sectionKickers.contribution}
                </p>
                <h2 id="cs-contribution-heading" className="cs-block-heading">
                  {ui.headings.contribution}
                </h2>
                <p className="cs-block-lead">{story.contribution.intro}</p>
              </div>
            </div>

            <div className="cs-contrib-grid">
              {story.contribution.items.map((item, idx) => (
                <div key={item.title} className="cs-editorial-card">
                  <span className="cs-contrib-num tabular-nums-mono">
                    0{idx + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>

            {(story.contribution.disclaimer || project.attributionNote) && (
              <div className="cs-disclaimer-box" role="note">
                <Info size={18} aria-hidden="true" />
                <p>{story.contribution.disclaimer || project.attributionNote}</p>
              </div>
            )}
          </section>
        )}

        {/* 03. Project-Specific Interactive Experience (Lazy-Loaded) */}
        {story.experience && (
          <section
            id="cs-experience"
            aria-labelledby="cs-experience-heading"
            className="cs-block scroll-mt-[calc(var(--header-height)+4.5rem)]"
          >
            <div className="cs-block-head">
              <div>
                <p className="cs-block-kicker tabular-nums-mono">
                  {isFeatured
                    ? ui.sectionKickers.experience
                    : ui.sectionKickers.archiveExperience}
                </p>
                <h2 id="cs-experience-heading" className="cs-block-heading">
                  {story.experienceHeading}
                </h2>
                <p className="cs-block-lead">{story.experienceLead}</p>
              </div>
            </div>

            <Suspense
              fallback={
                <div className="cs-exp-loading tabular-nums-mono" role="status">
                  {ui.labels.loadingExperience}
                </div>
              }
            >
              {renderProjectExperience()}
            </Suspense>
          </section>
        )}

        {/* 04. Interactive Technical Architecture Diagram (Featured Level 1) */}
        {story.architecture && (
          <CaseStudyArchitecture
            key={`arch-${project.id}`}
            sectionId="cs-architecture"
            kicker={ui.sectionKickers.architecture}
            heading={story.architecture.heading}
            diagram={story.architecture}
            uiCopy={ui}
            reducedMotion={reducedMotion}
          />
        )}

        {/* 05. Engineering Decisions & Trade-offs (Featured Level 1) */}
        {Array.isArray(story.decisions) && story.decisions.length > 0 && (
          <section
            id="cs-decisions"
            aria-labelledby="cs-decisions-heading"
            className="cs-block scroll-mt-[calc(var(--header-height)+4.5rem)]"
          >
            <div className="cs-block-head">
              <div>
                <p className="cs-block-kicker tabular-nums-mono">
                  {ui.sectionKickers.decisions}
                </p>
                <h2 id="cs-decisions-heading" className="cs-block-heading">
                  {ui.headings.decisions}
                </h2>
              </div>
            </div>

            <div className="cs-decisions-grid" data-count={story.decisions.length}>
              {story.decisions.map((decision) => (
                <article key={decision.title} className="cs-decision-card">
                  <h3>{decision.title}</h3>
                  <dl className="cs-decision-rows">
                    <div>
                      <dt className="tabular-nums-mono">{ui.labels.choice}</dt>
                      <dd>{decision.choice}</dd>
                    </div>
                    <div>
                      <dt className="tabular-nums-mono">{ui.labels.rationale}</dt>
                      <dd>{decision.rationale}</dd>
                    </div>
                    <div>
                      <dt className="tabular-nums-mono">{ui.labels.tradeoff}</dt>
                      <dd>{decision.tradeoff}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 06. Purpose-Driven Technology Breakdown */}
        {Array.isArray(story.techItems) && story.techItems.length > 0 && (
          <CaseStudyTechnology
            sectionId="cs-technology"
            kicker={
              isFeatured
                ? ui.sectionKickers.technology
                : ui.sectionKickers.archiveTech
            }
            heading={ui.headings.technology}
            techItems={story.techItems}
            systemTechnologies={project.systemTechnologies ?? []}
            drawerCopy={drawerCopy}
            uiCopy={ui}
          />
        )}

        {/* 07. Outcomes, Honest Limitations & Future Direction */}
        {story.reflection && (
          <section
            id="cs-outcomes"
            aria-labelledby="cs-outcomes-heading"
            className="cs-block scroll-mt-[calc(var(--header-height)+4.5rem)]"
          >
            <div className="cs-block-head">
              <div>
                <p className="cs-block-kicker tabular-nums-mono">
                  {ui.sectionKickers.outcomes}
                </p>
                <h2 id="cs-outcomes-heading" className="cs-block-heading">
                  {ui.headings.outcomes}
                </h2>
              </div>
            </div>

            <div className="cs-reflection-grid">
              <div className="cs-reflection-card" data-kind="outcomes">
                <h3 className="tabular-nums-mono">{ui.labels.outcomes}</h3>
                <ul>
                  {story.reflection.outcomes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="cs-reflection-card" data-kind="limitations">
                <h3 className="tabular-nums-mono">{ui.labels.limitations}</h3>
                <ul>
                  {story.reflection.limitations.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="cs-reflection-card" data-kind="next">
                <h3 className="tabular-nums-mono">{ui.labels.nextSteps}</h3>
                <ul>
                  {story.reflection.nextSteps.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </article>
    </ProjectLayout>
  );
}
