import { useState } from "react";
import { Link } from "@/shared/motion/MotionLinks";
import { ArrowRight, ArrowUpRight, Lightbulb, Monitor, Tv, Lamp, Fan, Moon, Sun, ScanLine } from "lucide-react";
import { getProjectPath } from "@/shared/routes/routePaths";
import { formatTemplate } from "@/content";
import HousePlan from "./HousePlan";
import "./smart-home.css";

// Illustrative loads for the browser exercise, not measured telemetry.
const devices = {
  living: { icon: Tv, watts: 75 },
  kitchen: { icon: Fan, watts: 60 },
  bedroom: { icon: Lamp, watts: 5 },
  study: { icon: Monitor, watts: 30 },
};
const keys = Object.keys(devices);
const ledWatts = 9;
const lightLimit = 150;
const maxLux = 600;
const scenes = {
  evening: ["living.light", "living.device", "kitchen.light", "bedroom.device"],
  work: ["study.light", "study.device"],
  away: [],
};

function sceneState(scene) {
  return Object.fromEntries(keys.map(room => [room, {
    light: scenes[scene].includes(room + ".light"),
    device: scenes[scene].includes(room + ".device"),
  }]));
}

export default function SmartHomeLab({ project, page, repoLabel }) {
  const copy = page.house;
  const [selected, choose] = useState("living");
  const [manualRooms, setRooms] = useState(() => sceneState("evening"));
  const [auto, setAuto] = useState({});
  const [lux, setLux] = useState(90);
  const rooms = Object.fromEntries(keys.map(room => [room, auto[room]
    ? { ...manualRooms[room], light: lux < lightLimit }
    : manualRooms[room]]));
  const current = rooms[selected];
  const device = devices[selected];
  const enabled = keys.flatMap(room => ["light", "device"]
    .filter(type => rooms[room][type]).map(type => room + "." + type));
  const watts = keys.reduce((sum, key) => sum +
    (rooms[key].light ? ledWatts : 0) + (rooms[key].device ? devices[key].watts : 0), 0);

  function toggleAuto() {
    // Freeze the current output when releasing the sensor.
    if (auto[selected]) setRooms(rooms);
    setAuto({ ...auto, [selected]: !auto[selected] });
  }

  function toggle(key) {
    if (key === "light") {
      setAuto({ ...auto, [selected]: false });
      setRooms({ ...rooms, [selected]: { ...current, light: !current.light } });
      return;
    }
    setRooms(previous => ({
      ...previous,
      [selected]: { ...previous[selected], [key]: !previous[selected][key] },
    }));
  }

  return (
    <section className="home-lab" aria-labelledby="embedded-smarthome-heading">
      <header>
        <p>{page.featuredProjectKicker} / {project.year}</p>
        <h2 id="embedded-smarthome-heading">{project.shortTitle}</h2>
        <p>{copy.instructions}</p>
      </header>
      <div className="home-console">
        <div className="home-visual">
          <HousePlan daylight={lux / maxLux} rooms={rooms} selected={selected} choose={choose} copy={copy} />
          <div className="daylight">
            <label htmlFor="home-lux">{copy.daylight}</label>
            <span>{lux} lx</span>
            <div>
              <Moon size={16} aria-hidden="true" />
              <div className="lux-track" style={{ "--cutoff": (100 * lightLimit / maxLux) + "%" }}>
                <input type="range" id="home-lux" min="0" max={maxLux} step="10"
                  value={lux} aria-valuetext={lux + " lux"}
                  onChange={event => setLux(event.target.valueAsNumber)} />
              </div>
              <Sun size={18} aria-hidden="true" />
            </div>
          </div>
          <div role="group" aria-label={copy.plan} className="room-picker">
            {keys.map(room => (
              <button type="button" key={room} aria-pressed={selected === room}
                onClick={() => choose(room)}>
                {auto[room] && <ScanLine size={15} aria-label={copy.sensor} role="img" />}
                {copy.rooms[room]}
              </button>
            ))}
          </div>
        </div>
        <div className="room-panel">
          <div className="home-total" role="status" aria-atomic="true">
            <span>{copy.load}</span>
            <strong>{watts} <small>W</small></strong>
            <span>{formatTemplate(copy.count, { count: enabled.length })}</span>
          </div>
          <h3>{copy.rooms[selected]}</h3>
          {["light", "device"].map(type => {
            const Icon = type === "light" ? Lightbulb : device.icon;
            const label = type === "light" ? copy.light : copy.devices[selected];
            return (
              <button type="button" key={type} role="switch" className="room-switch"
                aria-label={label} aria-checked={current[type]} onClick={() => toggle(type)}>
                <Icon size={21} aria-hidden="true" />
                <span>{label}</span>
                <small>{type === "light" ? ledWatts : device.watts} W</small>
                <i aria-hidden="true" />
              </button>
            );
          })}
          <div className="home-sensor">
            <button type="button" aria-pressed={!!auto[selected]} onClick={toggleAuto}>
              <ScanLine size={18} aria-hidden="true" />{copy.autoLight}
            </button>
            <p>{formatTemplate(copy.rule, { limit: lightLimit })}</p>
          </div>
          <h3>{copy.scenes}</h3>
          <div className="home-presets" role="group" aria-label={copy.scenes}>
            {Object.entries(scenes).map(([scene, list]) => (
              <button type="button" key={scene}
                aria-pressed={!keys.some(room => auto[room]) && enabled.length === list.length && list.every(key => enabled.includes(key))}
                onClick={() => { setAuto({}); setRooms(sceneState(scene)); }}>{copy[scene]}</button>
            ))}
          </div>
          <p className="home-manual">{copy.manual}</p>
        </div>
      </div>
      <div className="home-details">
        <div>
          <h3>{project.statusLabel}</h3>
          <p>{project.summary}</p>
          <p>{project.attributionNote}</p>
        </div>
        <div>
          <p className="home-stack">{project.technologies.join(" · ")}</p>
          <Link to={getProjectPath(project.slug)}>{page.viewProjectCta}<ArrowRight size={17} /></Link>
          {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer">
            {repoLabel}<ArrowUpRight size={17} />
          </a>}
        </div>
      </div>
    </section>
  );
}
