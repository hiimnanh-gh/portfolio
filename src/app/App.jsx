import { useEffect, useState } from "react";
import HomePage from "@/pages/home/HomePage";
import Toast from "@/shared/ui/Toast";
import { CONTACT, getLocale, getProfileView } from "@/content";
import { useToast } from "@/shared/hooks/useToast";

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
  const { toastMessage, dismissToast, copiedEmail, copyToClipboard } = useToast();

  const locale = getLocale(lang);
  const profile = getProfileView(lang);

  function handleLanguageChange(code) {
    if (code === "vi" || code === "en") setLang(code);
  }

  function handleCopyEmail() {
    copyToClipboard(
      CONTACT.email,
      locale.contact.emailCopiedToast,
      locale.contact.copyFailedToast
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
        locale={locale}
        profile={profile}
        copiedEmail={copiedEmail}
        onLanguageChange={handleLanguageChange}
        onCopyEmail={handleCopyEmail}
      />

      <Toast message={toastMessage} onDismiss={dismissToast} />
    </div>
  );
}
