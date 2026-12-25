import StackExplorer from "@/features/projects/StackExplorer";
import { useSearchParams } from "react-router";
import ProjectsLedger from "@/features/projects/ProjectsLedger";
import TechMatrixSection from "@/features/capabilities/TechMatrixSection";
import { getAvailableCategories } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";

export default function DevelopmentPage() {
  const { lang, locale } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = getAvailableCategories(lang);
  const rawCategory = searchParams.get("category") ?? "all";
  const validCategory = categories.some((category) => category.id === rawCategory)
    ? rawCategory
    : "all";

  function handleCategoryChange(nextCategory) {
    const isValid = categories.some((category) => category.id === nextCategory);
    const normalized = isValid ? nextCategory : "all";
    const nextParams = new URLSearchParams(searchParams);
    if (normalized === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", normalized);
    }
    setSearchParams(nextParams, { replace: true });
  }

  return (
    <div className="studio-body">
      <StackExplorer lang={lang} copy={locale.development.stack} />
      <ProjectsLedger
        lang={lang}
        copy={locale.development}
        headingAs="h2"
        activeCategory={validCategory}
        onCategoryChange={handleCategoryChange}
      />

      <TechMatrixSection
        lang={lang}
        copy={locale.capabilities}
        includeEducation={false}
      />
    </div>
  );
}
