import { useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowUpRight, CodeXml, Database, Server } from "lucide-react";
import { getProjectById, localizeProject } from "@/content";
import { getProjectPath } from "@/shared/routes/routePaths";
import "./stack-explorer.css";

const layers = [
  { id: "frontend", icon: CodeXml, project: "ems-cad", tag: "UI" },
  { id: "backend", icon: Server, project: "bsms", tag: "API" },
  { id: "data", icon: Database, project: "cinema-management", tag: "SQL" },
];

function Diagram({ layer }) {
  if (layer === "frontend") return (
    <g strokeWidth="3">
      <rect x="-91" y="-85" width="182" height="163" rx="9" />
      <path d="M-91-54H91M-50-54V78M-80-34h19m-19 16h19m-19 16h19" />
      {[-76,-63,-50].map(x => <circle key={x} cx={x} cy="-69" r="3" fill="currentColor" />)}
      <path d="M-1-16l-26 27L-1 38M44-16l26 27-26 27M32-29L10 51" strokeWidth="8" />
    </g>
  );
  if (layer === "backend") return (
    <g strokeWidth="3">
      <path d="M-115 0H115M0-115V115M-80-115v52l42 42M80-115v52L38-21M-80 115V63l42-42M80 115V63L38 21" />
      <rect x="-38" y="-38" width="76" height="76" rx="9" fill="var(--plate)" />
      <path d="M-18 0h36M0-18v36" strokeWidth="6" />
      {[-80,80].map(x => <g key={x}>
        <circle cx={x} cy="-63" r="7" fill="currentColor" />
        <circle cx={x} cy="63" r="7" fill="currentColor" />
      </g>)}
    </g>
  );
  return [-74,-18,38].map(y => (
    <g key={y} transform={`translate(0 ${y})`} strokeWidth="3">
      <rect x="-93" width="186" height="40" rx="6" />
      <path d="M-75 20h60M48 20h8m10 0h8" strokeWidth="6" />
    </g>
  ));
}

function StackIllustration({ selected }) {
  return (
    <svg className="stack-art" viewBox="0 0 600 530" aria-hidden="true" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id="stack-mesh" width="20" height="20" patternUnits="userSpaceOnUse">
          <path stroke="currentColor" opacity=".24" d="M20 0H0V20" />
        </pattern>
      </defs>
      <g stroke="var(--color-text-muted)" strokeDasharray="3 6" opacity=".52">
        <path d="M74 133V397M526 133V397M300 23V507M23 371L567 122M23 157L567 406" />
      </g>
      {layers.map(({id, tag}, i) => (
        <g key={id} transform={`translate(300 ${130 + i*129})`} data-layer={id} data-active={i === selected}>
          <defs>
            <linearGradient id={`glass-${id}`} x2="1" y2="1">
              <stop stopColor="currentColor" stopOpacity=".42" />
              <stop offset=".46" stopColor="currentColor" stopOpacity=".04" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".26" />
            </linearGradient>
          </defs>
          <g className="stack-sheet" stroke="currentColor">
            <path d="M-223 0V11L0 114 223 11V0L0 103Z" fill="currentColor" fillOpacity=".36" />
            <g transform="matrix(.94 .43 -.94 .43 0 0)">
              <rect x="-120" y="-120" width="240" height="240" rx="8" fill="var(--plate)" />
              <rect x="-120" y="-120" width="240" height="240" rx="8" fill={`url(#glass-${id})`} strokeWidth="2" />
              <rect x="-114" y="-114" width="228" height="228" rx="6" fill="url(#stack-mesh)" />
              <Diagram layer={id} />
              {[-104,104].map(x => <path key={x} d={`M${x} -104h1M${x} 104h1`} strokeWidth="7" />)}
            </g>
            <path d="M170-38l31-31h56" />
            <circle cx="170" cy="-38" r="4" fill="currentColor" />
            <text x="203" y="-80" stroke="none" fill="currentColor">{tag}</text>
          </g>
        </g>
      )).reverse()}
    </svg>
  );
}

export default function StackExplorer({ lang, copy }) {
  const [selected, setSelected] = useState(0);
  const layer = layers[selected];
  const project = localizeProject(getProjectById(layer.project), lang);
  return (
    <section className="stack-intro" aria-labelledby="stack-title">
      <div className="stack-copy">
        <p className="stack-kicker">01 / {copy.kicker}</p>
        <h1 id="stack-title">Full-stack<br />Developer<span>.</span></h1>
        <div className="stack-switch" role="group" aria-label={copy.choose}>
          {layers.map(({id, icon: Icon}, i) => (
            <button key={id} type="button" data-layer={id} aria-pressed={selected === i}
              onClick={() => setSelected(i)}>
              <Icon size={18} aria-hidden="true" />{copy[id].label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div key={layer.id} className="stack-story">
            <p>{copy[layer.id].story}</p>
            <Link to={getProjectPath(project.slug)}>{project.shortTitle} <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </div>
      <StackIllustration selected={selected} />
    </section>
  );
}
