import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, Plus } from "lucide-react";
import LoopStudio from "@/features/teaching-roadmap/LoopStudio";
import TeachingLabSection from "@/features/teaching-roadmap/TeachingLabSection";
import { getTeachingView } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES } from "@/app/routes/routePaths";
import "./classroom.css";

export default function TeachingPage() {
  const { lang, locale } = useLanguage();
  const teaching = getTeachingView(lang);
  const copy = locale.pages.teaching;
  return (
    <div className="studio-body classroom">
      <div className="class-intro">
        <header>
          <p className="class-index">{copy.kicker}</p>
          <h1 id="teaching-page-heading">{copy.firstLine}<br /><em>{copy.secondLine}</em></h1>
          <p>{teaching.lead}</p>
          <div className="class-question">
            <h2>{copy.question}</h2>
            <p>{copy.experiment}</p>
          </div>
        </header>
        <LoopStudio copy={copy.loop} />
      </div>
      <section className="class-profile" aria-labelledby="class-scope">
        <div>
          <h2 id="class-scope">{teaching.workAreasHeading}</h2>
          <dl aria-label={teaching.statsHeading}>
            {teaching.statistics.items.map(stat => (
              <div key={stat.id}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
            ))}
          </dl>
          <p>{teaching.statsFootnote}</p>
        </div>
        <div>
          {teaching.workAreas.map((area, i) => (
            <details key={area.id} open={i === 0}>
              <summary><span>0{i + 1}</span>{area.label}<Plus size={20} aria-hidden="true" /></summary>
              <p>{area.summary}</p>
            </details>
          ))}
        </div>
      </section>
      <TeachingLabSection lang={lang} />
      <aside className="class-next">
        <div><h2>{copy.roboticsLabCalloutTitle}</h2><p>{copy.roboticsLabCalloutBody}</p></div>
        <Link to={ROUTES.robotics}>{copy.roboticsLabCalloutCta}<ArrowRight size={18} aria-hidden="true" /></Link>
      </aside>
    </div>
  );
}
