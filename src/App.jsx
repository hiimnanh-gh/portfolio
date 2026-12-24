import { useEffect, useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProjectsLedger from "./components/ProjectsLedger";
import ProjectDrawer from "./components/ProjectDrawer";
import CvDialog from "./components/CvDialog";
import Toast from "./components/Toast";
import RevealSection from "./components/RevealSection";
import { PORTFOLIO_CONTENT, PROFILE_META } from "./data/portfolioData";
import { useToast } from "./hooks/useToast";

const cvPath = `/${PROFILE_META.cvFileName}`;

function initialLanguage() {
  try {
    return localStorage.getItem("portfolio_lang") === "en" ? "en" : "vi";
  } catch {
    return "vi";
  }
}

function Section({ id, heading, children }) {
  return (
    <RevealSection id={id} ariaLabelledBy={id + "-title"} className="scroll-mt-[68px]">
      <div className="grid gap-6 py-12 lg:grid-cols-[1fr_2fr] lg:py-16">
        <h2 id={id + "-title"} className="text-3xl font-semibold tracking-tight">{heading}</h2>
        <div className="min-w-0 space-y-5 leading-7">{children}</div>
      </div>
    </RevealSection>
  );
}

function Teaching({ teaching }) {
  return (
    <Section id="teaching" heading={teaching.heading}>
      <p className="text-lg">{teaching.lead}</p>
      <ol className="list-decimal space-y-3 pl-5 text-ink-secondary marker:text-blueprint">
        {teaching.philosophyPoints.map((point) => <li key={point}>{point}</li>)}
      </ol>
    </Section>
  );
}

function Capabilities({ capabilities }) {
  return (
    <Section id="capabilities" heading={capabilities.heading}>
      {capabilities.groups.map(({ id, title, skills }) => (
        <div key={id}>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-ink-secondary">{skills.join(" · ")}</p>
        </div>
      ))}
    </Section>
  );
}

function Credentials({ credentials }) {
  return (
    <Section id="credentials" heading={credentials.heading}>
      {credentials.items.map(({ id, title, institution, period }) => (
        <div key={id}>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-ink-secondary">{institution} · {period}</p>
        </div>
      ))}
    </Section>
  );
}

function Contact({ contact, copied, onCopy }) {
  return (
    <Section id="contact" heading={contact.heading}>
      <p>{contact.lead}</p>
      <a className="block text-xl font-medium text-blueprint underline underline-offset-4 [overflow-wrap:anywhere]"
        href={`mailto:${PROFILE_META.email}`}>{PROFILE_META.email}</a>
      <div className="flex flex-wrap gap-3 text-sm">
        <button className="btn-primary" onClick={onCopy}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? contact.copiedLabel : contact.copyEmailLabel}
        </button>
        <a href={cvPath} className="btn-secondary" download>{contact.downloadCvLabel}</a>
        <a href={PROFILE_META.githubUrl} className="btn-secondary" target="_blank" rel="noopener noreferrer">
          {contact.githubLabel}<ArrowUpRight size={16} />
        </a>
      </div>
      <p className="text-sm text-ink-muted">{contact.footerNote}</p>
    </Section>
  );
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
    <div className="min-h-screen bg-paper font-sans text-ink-primary">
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
        <ProjectsLedger
          works={content.works}
          onSelectProject={(project, meta) =>
            setSelectedProjectState({ id: project.id, indexLabel: meta?.indexLabel ?? null })
          }
        />
        <Teaching teaching={content.teaching} />
        <Capabilities capabilities={content.capabilities} />
        <Credentials credentials={content.credentials} />
        <Contact contact={content.contact} copied={copiedEmail}
          onCopy={() => copyToClipboard(PROFILE_META.email, content.contact.emailCopiedToast, content.contact.copyFailedToast)} />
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
