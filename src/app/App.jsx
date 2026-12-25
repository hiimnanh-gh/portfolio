import { lazy, Suspense, useEffect, useRef, useState } from "react";
import HomePage from "@/pages/home/HomePage";
import Toast from "@/shared/ui/Toast";
import { PORTFOLIO_CONTENT, PROFILE_META } from "@/content/portfolioData";
import { useToast } from "@/shared/hooks/useToast";

const CvDialog = lazy(() => import("@/features/cv-viewer/CvDialog"));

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
  const cvTriggerRef = useRef(null);
  const { toastMessage, dismissToast, copiedEmail, copyToClipboard } = useToast();

  const content = PORTFOLIO_CONTENT[lang];

  function handleLanguageChange(code) {
    if (code === "vi" || code === "en") setLang(code);
  }

  function openCvDialog() {
    cvTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIsCvOpen(true);
  }

  function closeCvDialog() {
    setIsCvOpen(false);
    const trigger = cvTriggerRef.current;
    cvTriggerRef.current = null;
    if (trigger?.isConnected) {
      requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
    }
  }

  function handleCopyEmail() {
    copyToClipboard(
      PROFILE_META.email,
      content.contact.emailCopiedToast,
      content.contact.copyFailedToast
    );
  }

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
      <HomePage
        lang={lang}
        content={content}
        profileMeta={PROFILE_META}
        copiedEmail={copiedEmail}
        onLanguageChange={handleLanguageChange}
        onOpenCv={openCvDialog}
        onCopyEmail={handleCopyEmail}
      />

      <Suspense fallback={null}>
        {isCvOpen && (
          <CvDialog
            isOpen={isCvOpen}
            onClose={closeCvDialog}
            cvPath={cvPath}
            copy={content.dialogs.cv}
          />
        )}
      </Suspense>

      <Toast message={toastMessage} onDismiss={dismissToast} />
    </div>
  );
}
