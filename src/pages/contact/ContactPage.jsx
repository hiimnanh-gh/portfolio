import ContactFooter from "@/features/contact/ContactFooter";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useCopiedEmail, useToastActions } from "@/shared/contexts/toastContext";

export default function ContactPage() {
  const { locale, profile } = useLanguage();
  const { copyEmail } = useToastActions();
  const copiedEmail = useCopiedEmail();

  return (
    <div className="studio-body">
      <ContactFooter copy={locale.contact} profile={profile} copied={copiedEmail} onCopy={copyEmail} />
    </div>
  );
}
