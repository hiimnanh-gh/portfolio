import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import PageIntro from "@/shared/ui/PageIntro";
import TeachingLabSection from "@/features/teaching-roadmap/TeachingLabSection";
import { getTeachingView } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES } from "@/app/routes/routePaths";

export default function TeachingPage() {
  const { lang, locale } = useLanguage();
  const teaching = getTeachingView(lang);
  const pageCopy = locale.pages.teaching;

  const roboticsCallout = (
    <div className="mt-14 rounded-studio-md border border-white/20 bg-[#0c1e2b] p-6 text-[#f4f1ea] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
      <div className="max-w-[54ch]">
        <h3 className="text-lg font-semibold text-[#fff4db] sm:text-xl">
          {pageCopy.roboticsLabCalloutTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#c9dce6] sm:text-base">
          {pageCopy.roboticsLabCalloutBody}
        </p>
      </div>
      <div className="mt-5 shrink-0 sm:mt-0">
        <Link
          to={ROUTES.robotics}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-studio-sm bg-[var(--orange)] px-4 text-sm font-semibold text-[#111] transition-colors hover:bg-[#fff4db]"
        >
          <span>{pageCopy.roboticsLabCalloutCta}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="studio-body">
      <PageIntro
        headingId="teaching-page-heading"
        kicker={pageCopy.kicker}
        title={pageCopy.title}
        lead={teaching.lead}
        badge={teaching.ageRangeBadge}
      />

      <TeachingLabSection
        lang={lang}
        includeSensorLab={false}
        footerCallout={roboticsCallout}
      />
    </div>
  );
}
