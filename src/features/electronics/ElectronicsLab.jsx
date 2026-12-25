import { useRef, useState } from "react";
import { Fan, Pause, Play, RotateCcw, Sun, Thermometer } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import { formatTemplate } from "@/content";
import CircuitBoard from "./CircuitBoard";
import "./electronics.css";

const initial = { light: 70, temperature: 32, automatic: true, manualFan: false };
const threshold = 30;

export default function ElectronicsLab({ copy, summary }) {
  const text = copy.lab;
  const [settings, setSettings] = useState(initial);
  const [paused, setPaused] = useState(false);
  const board = useRef(null);
  const { isActive } = useAnimationVisibility(board);
  const reduced = useMotionPreference();
  const { light, temperature, automatic, manualFan } = settings;
  const fan = automatic ? temperature >= threshold : manualFan;
  const state = fan ? text.on : text.off;
  const packet = JSON.stringify({ led: light, tempC: temperature, fan, auto: automatic });
  const change = patch => setSettings(current => ({ ...current, ...patch }));

  return (
    <section className="electronics" aria-labelledby="embedded-heading">
      <div className="electronics-intro">
        <p className="electronics-tag">{copy.kicker}</p>
        <h1 id="embedded-heading" aria-label={copy.title}>Embedded<br /><span>& IoT.</span></h1>
        <p>{summary}</p>
      </div>
      <figure ref={board} className="electronics-board">
        <CircuitBoard light={light} temperature={temperature} fan={fan}
          active={isActive && !paused && !reduced}
          label={formatTemplate(text.board, { light, temperature, state })} />
        <figcaption>
          <span>{text.simulation}</span>
          {!reduced && (
            <button type="button" aria-label={paused ? text.play : text.pause}
              title={paused ? text.play : text.pause} onClick={() => setPaused(!paused)}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
        </figcaption>
      </figure>
      <div className="electronics-controls">
        <label>
          <span><Sun size={18} />{text.light}</span>
          <strong>{light}%</strong>
          <input type="range" min="0" max="100" step="5" value={light}
            aria-label={text.light} aria-valuetext={light + "%"}
            onChange={e => change({ light: Number(e.target.value) })} />
        </label>
        <label>
          <span><Thermometer size={18} />{text.temperature}</span>
          <strong>{temperature} °C</strong>
          <input type="range" min="15" max="45" value={temperature}
            aria-label={text.temperature} aria-valuetext={temperature + " °C"}
            onChange={e => change({ temperature: Number(e.target.value) })} />
        </label>
        <div className="fan-controls">
          <span role="status"><Fan size={18} />{text.fan} · {state}</span>
          <button type="button" aria-pressed={automatic}
            onClick={() => change({ automatic: true })}>{text.auto}</button>
          <button type="button" aria-pressed={!automatic}
            onClick={() => change({ automatic: false, manualFan: fan })}>{text.manual}</button>
        </div>
        {automatic ? (
          <p>{formatTemplate(text.rule, { threshold })}</p>
        ) : (
          <button type="button" className="fan-switch" onClick={() => change({ manualFan: !fan })}>
            {fan ? text.turnOff : text.turnOn}
          </button>
        )}
      </div>
      <div className="electronics-packet">
        <span>{text.packet}</span>
        <code>{packet}</code>
        <button type="button" onClick={() => { setSettings(initial); setPaused(false); }}>
          <RotateCcw size={16} />{text.reset}
        </button>
      </div>
    </section>
  );
}
