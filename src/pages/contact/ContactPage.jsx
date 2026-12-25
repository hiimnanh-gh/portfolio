import ContactFooter from "@/features/contact/ContactFooter";
import { useLanguage } from "@/shared/contexts/languageContext";
import {
  useCopiedEmail,
  useToastActions,
} from "@/shared/contexts/toastContext";

export default function ContactPage() {
  const { lang, locale, profile } = useLanguage();
  const { copyEmail } = useToastActions();
  const copiedEmail = useCopiedEmail();

  return (
    <div className="studio-body">
      <ContactFooter
        lang={lang}
        contactCopy={locale.contact}
        profile={profile}
        copiedEmail={copiedEmail}
        onCopyEmail={copyEmail}
        headingTag="h1"
        showPlotterColophon={false}
      />
    </div>
  );
}
