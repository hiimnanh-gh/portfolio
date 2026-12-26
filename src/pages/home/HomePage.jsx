import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FiveWorlds from "@/features/hero/FiveWorlds";
import FeaturedProjects from "@/features/featured-projects/FeaturedProjects";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES } from "@/shared/routes/routePaths";
import "./home.css";

export default function HomePage() {
  const { lang, locale } = useLanguage();
  const copy = locale.pages.home;
  const featuredCopy = locale.home.featured;

  return (
    <>
      <FiveWorlds />
      <div className="studio-body home-editorial">
        <FeaturedProjects
          lang={lang}
          homeCopy={copy}
          featuredCopy={featuredCopy}
        />

        <section className="home-note" aria-labelledby="home-note-heading">
          <div className="home-note-lead">
            <span className="home-note-kicker tabular-nums-mono">
              {featuredCopy.noteKicker}
            </span>
            <h2 id="home-note-heading">{locale.home.worlds.note}</h2>
          </div>

          <div className="home-note-aside">
            <p className="home-note-body">{featuredCopy.noteBody}</p>
            <div className="home-note-actions">
              <Link to={ROUTES.about} className="home-note-link home-note-link--primary">
                <span>{copy.aboutCardCta}</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <Link to={ROUTES.contact} className="home-note-link home-note-link--secondary">
                <span>{featuredCopy.contactCta}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
