import { useRef, useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, Camera, Code2, GraduationCap, Guitar, Piano, School } from "lucide-react";
import { getEducationView, getExperienceView, getProjectBySlug, localizeProject } from "@/content";
import { getProjectPath, PROJECT_CATALOGUE_STATE, ROUTES } from "@/app/routes/routePaths";

export default function Journey({ copy, creative, lang }) {
  const { music, photography } = creative;
  const degree = getEducationView(lang).find(item => item.id === "cmc-university");
  const internship = getExperienceView(lang).find(item => item.id === "rikkeisoft-intern");
  const capstone = localizeProject(getProjectBySlug("ems-cad"), lang);
  const entries = [
    { id: "piano", year: music.instruments.find(item => item.id === "piano").sinceYear, icon: Piano, to: ROUTES.creative },
    { id: "photo", year: photography.sinceYear, icon: Camera, to: ROUTES.creative },
    { id: "guitar", year: music.instruments.find(item => item.id === "acoustic-guitar").sinceYear, icon: Guitar, to: ROUTES.creative },
    { id: "campus", year: degree.startDate, icon: School, to: ROUTES.development, state: PROJECT_CATALOGUE_STATE },
    { id: "intern", year: internship.startDate.slice(0, 4), icon: Code2, to: ROUTES.development, note: internship.evaluationLabel },
    { id: "degree", year: capstone.year, icon: GraduationCap, to: getProjectPath(capstone.slug), note: degree.statusBadge },
  ];
  const [active, select] = useState(entries.length - 1);
  const tabs = useRef([]);
  const current = entries[active];
  const story = copy[current.id];
  const Icon = current.icon;

  function navigate(event) {
    const total = entries.length;
    const next = {
      ArrowLeft: (active + total - 1) % total,
      ArrowRight: (active + 1) % total,
      Home: 0,
      End: total - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next].focus();
  }

  return (
    <section className="journey" aria-labelledby="journey-title">
      <div className="journey-heading">
        <h2 id="journey-title">{copy.heading}</h2>
        <span>{copy.hint}</span>
      </div>
      <div role="tablist" aria-labelledby="journey-title" className="journey-rail" onKeyDown={navigate}>
        {entries.map(({ id, year }, index) => (
          <button key={id} type="button" role="tab" id={"year-" + id} ref={node => { tabs.current[index] = node; }}
            aria-selected={active === index} tabIndex={active === index ? 0 : -1}
            aria-controls="journey-panel" onClick={() => select(index)}>
            {year}<span className="sr-only"> {copy[id].title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" tabIndex={0} id="journey-panel" aria-labelledby={"year-" + current.id}>
        <div className="journey-sheet" key={current.id}>
          <div className="journey-stamp" aria-hidden="true">
            <Icon size={44} strokeWidth={1.3} />
            <span>{current.year}</span>
          </div>
          <div>
            <h3>{story.title}</h3>
            <p>{story.body}</p>
            {current.note && <strong>{current.note}</strong>}
            <Link to={current.to} state={current.state}>{story.link}<ArrowUpRight size={17}/></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
