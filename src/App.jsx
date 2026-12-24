import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ScrollVelocityBand from "./components/ScrollVelocityBand";
import ProjectsLedger from "./components/ProjectsLedger";
import TeachingLabSection from "./components/TeachingLabSection";
import TechMatrixSection from "./components/TechMatrixSection";
import ContactFooter from "./components/ContactFooter";
import ProjectDrawer from "./components/ProjectDrawer";
import CvDialog from "./components/CvDialog";
import Toast from "./components/Toast";
import { PORTFOLIO_CONTENT, PROFILE_META } from "./data/portfolioData";
import { useToast } from "./hooks/useToast";

const cvPath = `/${PROFILE_META.cvFileName}`;

function wrapDialogFocus(event) {
  if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
  const dialog = event.target.closest("dialog[open]");
  if (!dialog) return;

  const controls = dialog.querySelectorAll("button:enabled, a[href], iframe");
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

function initialLanguage() {
  try {
    return localStorage.getItem("portfolio_lang") === "en" ? "en" : "vi";
  } catch {
    return "vi";
  }
}

export default function App() {
  const [lang, setLang] = useState(initialLanguage);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [selectedProjectState, setSelectedProjectState] = useState(null);
  const { toastMessage, dismissToast, copiedEmail, copyToClipboard } = useToast();
  const content = PORTFOLIO_CONTENT[lang];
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

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // Language switching still works when storage is blocked.
    }
  }, [lang]);

  return (
    <div className="min-h-screen bg-paper font-sans text-ink-primary" onKeyDown={wrapDialogFocus}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-sheet focus:p-3">
        {content.meta.skipToContent}
      </a>
      <Navbar content={content} profileMeta={PROFILE_META} lang={lang}
        onLanguageChange={(code) => { if (code === "vi" || code === "en") setLang(code); }}
        onOpenCv={() => setIsCvOpen(true)} />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl scroll-mt-[68px] px-4 [overflow-wrap:anywhere] sm:px-8 lg:px-12">
        <HeroSection
          content={content.hero}
          cvLabel={content.meta.cvButtonLabel}
          onOpenCv={() => setIsCvOpen(true)}
        />
        <ScrollVelocityBand lang={lang} />
        <ProjectsLedger
          works={content.works}
          onSelectProject={(project, meta) =>
            setSelectedProjectState({ id: project.id, indexLabel: meta?.indexLabel ?? null })
          }
        />
        <TeachingLabSection teaching={content.teaching} />
        <TechMatrixSection
          capabilities={content.capabilities}
          credentials={content.credentials}
        />
        <ContactFooter
          contact={content.contact}
          profileMeta={PROFILE_META}
          lang={lang}
          copiedEmail={copiedEmail}
          onCopyEmail={() =>
            copyToClipboard(
              PROFILE_META.email,
              content.contact.emailCopiedToast,
              content.contact.copyFailedToast
            )
          }
        />
      </main>
      <ProjectDrawer
        project={selectedProject}
        projectMeta={selectedProjectMeta}
        onClose={() => setSelectedProjectState(null)}
        drawerCopy={content.works.drawer}
        liveDemoCopy={content.dialogs.liveDemo}
      />
      <CvDialog isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} cvPath={cvPath} copy={content.dialogs.cv} />
      <Toast message={toastMessage} onDismiss={dismissToast} />
    </div>
  );
}
