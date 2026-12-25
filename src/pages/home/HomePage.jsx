import { lazy, Suspense, useRef, useState } from "react";
import Navbar from "@/features/navigation/Navbar";
import HeroSection from "@/features/hero/HeroSection";
// Preserve exact stylesheet cascade order:
// index.css (main.jsx) -> drive.css & hero-cinematic.css (HeroSection) -> studio.css & motion.css -> feature stylesheets
import "@/styles/studio.css";
import "@/styles/motion.css";
import ChapterFlow from "@/features/page-transitions/ChapterFlow";
import ProjectsLedger from "@/features/projects/ProjectsLedger";
import TeachingLabSection from "@/features/teaching-roadmap/TeachingLabSection";
import TechMatrixSection from "@/features/capabilities/TechMatrixSection";
import ContactFooter from "@/features/contact/ContactFooter";
import { getProjectById, localizeProject } from "@/content";

const ProjectDrawer = lazy(() => import("@/features/projects/ProjectDrawer"));

export default function HomePage({
  lang,
  locale,
  profile,
  copiedEmail,
  onLanguageChange,
  onCopyEmail,
}) {
  const [selectedProjectState, setSelectedProjectState] = useState(null);
  const drawerTriggerRef = useRef(null);

  function openProjectDrawer(project, meta) {
    drawerTriggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedProjectState({ id: project.id, indexLabel: meta?.indexLabel ?? null });
  }

  function closeProjectDrawer() {
    setSelectedProjectState(null);
    const trigger = drawerTriggerRef.current;
    drawerTriggerRef.current = null;
    if (trigger?.isConnected) {
      requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
    }
  }

  const rawSelectedProject = selectedProjectState
    ? getProjectById(selectedProjectState.id)
    : null;
  const selectedProject = rawSelectedProject
    ? localizeProject(rawSelectedProject, lang)
    : null;
  const selectedProjectMeta = selectedProject
    ? {
        indexLabel: selectedProjectState.indexLabel,
        categoryLabel: selectedProject.categoryLabels.join(" · "),
      }
    : null;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-sheet focus:p-3"
      >
        {locale.navigation.skipToContent}
      </a>

      <Navbar
        navCopy={locale.navigation}
        profile={profile}
        lang={lang}
        onLanguageChange={onLanguageChange}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="studio-main scroll-mt-[68px] [overflow-wrap:anywhere]"
      >
        <HeroSection
          homeCopy={locale.home}
          profile={profile}
        />

        <div className="studio-body">
          <ChapterFlow chapter={1} />
          <ProjectsLedger
            lang={lang}
            copy={locale.development}
            onSelectProject={openProjectDrawer}
          />
          <ChapterFlow chapter={2} />
          <TeachingLabSection
            lang={lang}
            roboticsCopy={locale.robotics}
          />
          <ChapterFlow chapter={3} />
          <TechMatrixSection
            lang={lang}
            copy={locale.capabilities}
          />
          <ChapterFlow chapter={4} />
          <ContactFooter
            lang={lang}
            contactCopy={locale.contact}
            profile={profile}
            copiedEmail={copiedEmail}
            onCopyEmail={onCopyEmail}
          />
        </div>
      </main>

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectDrawer
            project={selectedProject}
            projectMeta={selectedProjectMeta}
            onClose={closeProjectDrawer}
            drawerCopy={locale.development.drawer}
            liveDemoCopy={locale.development.liveDemo}
            commonCopy={locale.common}
          />
        )}
      </Suspense>
    </>
  );
}
