import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Copy, Check } from "lucide-react";
import Navbar from "./components/Navbar";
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

function Hero({ hero }) {
  return (
    <section id="hero" className="scroll-mt-[68px] py-12 sm:py-20 lg:py-24">
      <p className="flex items-center gap-3 text-sm font-medium text-forest">
        <span className="h-2 w-2 shrink-0 rounded-full bg-forest" />{hero.status}
      </p>
      <h1 className="my-7 max-w-[24ch] text-[clamp(2rem,5.25vw,4.75rem)] font-semibold leading-[1.15] tracking-[-0.045em]">
        {hero.headlinePrefix}{" "}
        <em className="font-serif font-medium tracking-tight text-blueprint">{hero.headlineAccent}</em>{" "}
        {hero.headlineSuffix}
      </h1>
      <p className="max-w-3xl leading-7 text-ink-secondary sm:text-lg sm:leading-8">{hero.lead}</p>
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <a className="btn-primary" href="#works">{hero.primaryCta}<ArrowDown size={18} /></a>
        <a className="btn-secondary" href="#contact">{hero.secondaryCta}</a>
      </div>
      <ul className="tabular-nums-mono mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs text-ink-muted">
        {hero.positioningStrip.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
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

function Works({ works }) {
  return (
    <Section id="works" heading={works.heading}>
      {[works.flagship, ...works.items].map((project, index) => (
        <article key={project.id} className="flex gap-4 border-b border-hairline pb-5 last:border-0">
          <span aria-hidden="true" className="tabular-nums-mono text-sm leading-7 text-signal">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-ink-secondary">{project.summary}</p>
            {project.liveUrl && (
              <a className="inline-flex min-h-[44px] items-center gap-2 text-blueprint underline underline-offset-4"
                href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                {works.drawer.openDemo}<ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </article>
      ))}
    </Section>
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
  const { toastMessage, dismissToast, copiedEmail, copyToClipboard } = useToast();
  const content = PORTFOLIO_CONTENT[lang];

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
        <Hero hero={content.hero} />
        <Works works={content.works} />
        <Teaching teaching={content.teaching} />
        <Capabilities capabilities={content.capabilities} />
        <Credentials credentials={content.credentials} />
        <Contact contact={content.contact} copied={copiedEmail}
          onCopy={() => copyToClipboard(PROFILE_META.email, content.contact.emailCopiedToast, content.contact.copyFailedToast)} />
      </main>
      <CvDialog isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} cvPath={cvPath} copy={content.dialogs.cv} />
      <Toast message={toastMessage} onDismiss={dismissToast} />
    </div>
  );
}
