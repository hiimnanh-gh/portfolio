import { useCallback } from "react";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { useClipboard } from "@/shared/hooks/useClipboard";
import { getContactStudioLocale } from "@/content/contact/templates";
import { useContactDraft } from "@/features/contact/hooks/useContactDraft";
import ContactHero from "@/features/contact/ContactHero";
import ContactPostcard from "@/features/contact/ContactPostcard";
import CollaborationExplorer from "@/features/contact/CollaborationExplorer";
import ChapterFlow from "@/features/page-transitions/ChapterFlow";
import Plotter from "@/features/signature-plotter/Plotter";
import "@/features/contact/contact.css";

export default function ContactPage() {
  const { lang, locale, profile } = useLanguage();
  const { reducedMotion } = useAdaptiveMotion();
  const t = getContactStudioLocale(lang);
  const draftState = useContactDraft(lang);
  const clipboard = useClipboard();

  const handleSelectCollaboration = useCallback(
    (topicId) => {
      draftState.selectTopic(topicId);
      const postcard = document.getElementById("contact-postcard");
      if (!postcard) return;
      postcard.scrollIntoView({
        block: "start",
        behavior: reducedMotion ? "auto" : "smooth",
      });
      requestAnimationFrame(() => {
        if (postcard.isConnected) {
          postcard.focus({ preventScroll: true });
        }
      });
    },
    [draftState, reducedMotion]
  );

  return (
    <div className="studio-body contact-page">
      {/* Chapters 00–02: Contact Hero, Direct Channels & Interactive Postcard 2.0 */}
      <section className="ct-desk" aria-labelledby="contact-heading">
        <ContactHero
          lang={lang}
          copy={t.hero}
          profile={profile}
          clipboard={clipboard}
        />

        <ContactPostcard
          copy={t.postcard}
          profile={profile}
          draftState={draftState}
          clipboard={clipboard}
          copyFailedLabel={t.hero.copyFailed}
        />
      </section>

      {/* Chapter 03: Collaboration Explorer */}
      <CollaborationExplorer
        copy={t.collaboration}
        activeTopic={draftState.activeTopic}
        onSelectCollaboration={handleSelectCollaboration}
      />

      {/* Preserved Interactive XY Cable Plotter */}
      <ChapterFlow chapter={5} />
      <Plotter as="section" showColophon={false} copy={locale.contact.plotter} />
    </div>
  );
}
