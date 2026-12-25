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

const ProjectDrawer = lazy(() => import("@/features/projects/ProjectDrawer"));

export default function HomePage({
  lang,
  content,
  profileMeta,
  copiedEmail,
  onLanguageChange,
  onOpenCv,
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

  const allProjects = [content.works.flagship, ...content.works.items];
  const selectedProject = selectedProjectState
    ? allProjects.find((item) => item.id === selectedProjectState.id) ?? null
    : null;
  const selectedProjectMeta = selectedProject
    ? {
        indexLabel: selectedProjectState.indexLabel,
        categoryLabel:
          content.works.filters.find((f) => f.id === selectedProject.category)?.label ??
          selectedProject.category,
      }
    : null;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-sheet focus:p-3"
      >
        {content.meta.skipToContent}
      </a>

      <Navbar
        content={content}
        profileMeta={profileMeta}
        lang={lang}
        onLanguageChange={onLanguageChange}
        onOpenCv={onOpenCv}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="studio-main scroll-mt-[68px] [overflow-wrap:anywhere]"
      >
        <HeroSection
          content={content.hero}
          lang={lang}
          name={profileMeta.fullName}
          cvLabel={content.meta.cvButtonLabel}
          onOpenCv={onOpenCv}
        />

        <div className="studio-body">
          <ChapterFlow chapter={1} />
          <ProjectsLedger
            works={content.works}
            workbench={content.hero.workbench}
            onSelectProject={openProjectDrawer}
          />
          <ChapterFlow chapter={2} />
          <TeachingLabSection teaching={content.teaching} />
          <ChapterFlow chapter={3} />
          <TechMatrixSection
            lead={content.hero.lead}
            capabilities={content.capabilities}
            credentials={content.credentials}
          />
          <ChapterFlow chapter={4} />
          <ContactFooter
            contact={content.contact}
            profileMeta={profileMeta}
            lang={lang}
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
            drawerCopy={content.works.drawer}
            liveDemoCopy={content.dialogs.liveDemo}
          />
        )}
      </Suspense>
    </>
  );
}
