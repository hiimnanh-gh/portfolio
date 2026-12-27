import { useCallback } from "react";
import { getExperienceView } from "@/content";
import { getAboutProfileLocale } from "@/content/locales/aboutProfile";
import {
  getApprovedPersonalGallery,
  getApprovedPortraits,
} from "@/content/personal/approvedMedia";
import { useLanguage } from "@/shared/contexts/languageContext";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import IdentityHero from "@/features/about/identity/IdentityHero";
import HanoiScene from "@/features/about/hanoi/HanoiScene";
import PersonalJourney from "@/features/about/journey/PersonalJourney";
import EducationExperience from "@/features/about/experience/EducationExperience";
import PersonalDisciplines from "@/features/about/disciplines/PersonalDisciplines";
import PersonalInterests from "@/features/about/interests/PersonalInterests";
import PersonalGallery from "@/features/about/gallery/PersonalGallery";
import AboutClosing from "@/features/about/closing/AboutClosing";
import "./about.css";

export default function AboutPage() {
  const { lang, profile } = useLanguage();
  const { reducedMotion } = useAdaptiveMotion();
  const t = getAboutProfileLocale(lang);
  const experiences = getExperienceView(lang);
  const portraits = getApprovedPortraits(lang);
  const galleryItems = getApprovedPersonalGallery(lang);

  const handleJumpToJourney = useCallback(() => {
    const target = document.getElementById("personal-journey");
    if (!target) return;
    target.scrollIntoView({
      block: "start",
      behavior: reducedMotion ? "auto" : "smooth",
    });
    requestAnimationFrame(() => {
      if (target.isConnected) {
        target.focus({ preventScroll: true });
      }
    });
  }, [reducedMotion]);

  return (
    <div className="studio-body about-page">
      {/* Chapter 00 — Personal Identity Hero */}
      <IdentityHero
        copy={t.hero}
        profile={profile}
        portraits={portraits}
        onJumpToJourney={handleJumpToJourney}
      />

      {/* Chapter 01 — Hanoi, Where It Started */}
      <HanoiScene copy={t.hanoi} city={profile.city} />

      {/* Chapter 02 — Interactive Personal Journey Timeline (2004 -> Present) */}
      <PersonalJourney copy={t.journey} />

      {/* Chapter 03 — Education & Experience (Recruiter-ready editorial rows) */}
      <EducationExperience copy={t.experience} experiences={experiences} />

      {/* Chapter 04 — Five Sides of Me */}
      <PersonalDisciplines copy={t.disciplines} />

      {/* Chapter 05 — Life Outside Work & Community Leadership */}
      <PersonalInterests copy={t.interests} />

      {/* Chapter 06 — Personal Photography Gallery (renders only when approved photos exist) */}
      <PersonalGallery items={galleryItems} copy={t.gallery} />

      {/* Chapter 07 — Looking Ahead & Collaboration Pathways */}
      <AboutClosing copy={t.closing} />
    </div>
  );
}
