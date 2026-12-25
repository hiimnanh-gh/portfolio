import { useEffect, useState } from "react";
import { RotateCcw, StepForward, Pause, Play, Circle, Diamond, Leaf } from "lucide-react";
import { useLessonMotion } from "./useLessonMotion";
import { formatTemplate } from "@/content";

const motifs = {
  petal: { icon: Leaf, path: "M0 -26 Q-119 -93 0 -161 Q119 -93 0 -26Z" },
  ring: { icon: Circle, path: "M0 -161a68 68 0 1 1 0 136a68 68 0 1 1 0 -136" },
  diamond: { icon: Diamond, path: "M0 -24 -56 -88 0 -162 56 -88Z" },
};
const repeats = [6, 8, 12, 18, 24, 36];

export default function LoopStudio({ copy }) {
  const [shape, setShape] = useState("petal");
  const [count, setCount] = useState(24);
  const [step, setStep] = useState(count);
  const [playing, setPlaying] = useState(false);
  const reduced = useLessonMotion();

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setStep(reduced ? count : step + 1);
      if (reduced || step + 1 >= count) setPlaying(false);
    }, 160);
    return () => window.clearTimeout(timer);
  }, [playing, step, count, reduced]);


  function draw() {
    if (playing) return setPlaying(false);
    if (reduced) {
      setStep(count);
      return;
    }
    if (step === count) setStep(0);
    setPlaying(true);
  }

  const angle = 360 / count;
  const values = { shape: copy[shape], step, count, angle };
  const progress = formatTemplate(copy.progress, values);

  return (
    <section className="loop-studio" aria-labelledby="loop-title">
      <div className="loop-bar">
        <h2 id="loop-title">{copy.title}</h2>
        <span aria-live={playing ? "off" : "polite"}>{progress}</span>
      </div>
      <svg viewBox="-260 -184 520 368" role="img" aria-label={formatTemplate(copy.art, values)}>
        <g stroke="#91bcff" strokeOpacity=".27" fill="none">
          <path d="M-232 0H232 M0 -179V179" strokeDasharray="3 5" />
          {[26, 94, 162].map(r => <circle key={r} r={r} strokeDasharray="2 4" />)}
          {Array.from({ length: 72 }, (_, i) =>
            <path key={i} transform={`rotate(${i * 5})`} d={i % 6 ? "M0 -173v4" : "M0 -177v10"} />
          )}
        </g>
        {Array.from({ length: step }, (_, i) => {
          const color = `hsl(${185 + i * angle * .54} 100% 72%)`;
          return <path key={i} d={motifs[shape].path} transform={`rotate(${i * angle})`}
            fill={color} fillOpacity=".06" stroke={color} strokeWidth="1.65" />;
        })}
        <g transform={`rotate(${step * angle})`}>
          <path d="M-5 -180h10L0 -171Z" fill="#ffdd88" />
          {step < count && <path d={motifs[shape].path} fill="none" stroke="#ffdd88" strokeDasharray="4 5" />}
        </g>
        <text textAnchor="middle" y="5" fill="#fff" fontSize="15">{angle}°</text>
      </svg>
      <div className="loop-options" role="group" aria-label={copy.shape}>
        {Object.entries(motifs).map(([id, { icon: Icon }]) => (
          <button type="button" key={id} aria-label={copy[id]} title={copy[id]}
            aria-pressed={shape === id} onClick={() => setShape(id)}><Icon size={19} /></button>
        ))}
        <label>{copy.repeat}
          <select value={count} onChange={event => {
            const next = Number(event.target.value);
            setPlaying(false);
            setCount(next);
            setStep(next);
          }}>
            {repeats.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <div className="loop-actions">
        <button type="button" onClick={() => { setPlaying(false); setStep(0); }} aria-label={copy.reset} title={copy.reset}><RotateCcw size={17} /></button>
        <button type="button" onClick={() => { setPlaying(false); setStep(step === count ? 1 : step + 1); }}><StepForward size={17} />{copy.step}</button>
        <button type="button" disabled={reduced && step === count} onClick={draw}>{playing ? <Pause size={16} /> : <Play size={16} />}{playing ? copy.pause : step === count && !reduced ? copy.replay : copy.finish}</button>
      </div>
    </section>
  );
}
