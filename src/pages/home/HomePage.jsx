import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FiveWorlds from "@/features/hero/FiveWorlds";
import { getFeaturedProjects, localizeProject } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import {
  ROUTES,
  PROJECT_CATALOGUE_STATE,
  getProjectPath,
} from "@/app/routes/routePaths";
import "./home.css";

export default function HomePage() {
  const { lang, locale } = useLanguage();
  const copy = locale.pages.home;
  return (
    <>
      <FiveWorlds />
      <div className="studio-body home-editorial">
        <section aria-labelledby="home-featured-heading">
          <div className="home-section-title">
            <h2 id="home-featured-heading">{copy.featuredHeading}</h2>
            <Link to={ROUTES.development} state={PROJECT_CATALOGUE_STATE}>{copy.viewAllProjects} <ArrowRight size={18} /></Link>
          </div>
          {getFeaturedProjects().map((entry, i) => {
            const project = localizeProject(entry, lang);
            return (
              <Link key={project.id} className="home-work" to={getProjectPath(project.slug)}>
                <span>{String(i+1).padStart(2, "0")}</span>
                <h3>{project.title}</h3>
                <span>{project.technologies.slice(0, 3).join(" · ")}</span>
                <ArrowUpRight />
              </Link>
            );
          })}
        </section>
        <section className="home-note">
          <h2>{locale.home.worlds.note}</h2>
          <Link to={ROUTES.about}>{copy.aboutCardCta} <ArrowUpRight size={20} /></Link>
        </section>
      </div>
    </>
  );
}
