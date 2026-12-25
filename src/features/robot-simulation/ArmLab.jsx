import { useEffect, useRef, useState } from "react";
import { ArrowDown, Crosshair, Pause, Play, RotateCcw } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import ArmProgram from "./ArmProgram";
import { initialProgram, programProgress } from "./programProgress";
import ArmDrawing from "./ArmDrawing";
import "./arm-lab.css";

const home = { x: 435, y: 210 };
const clamp = (value, min, max) => Math.max(min, Math.min(max, Math.round(value)));

// Times in milliseconds. The block follows the tool only between grip and release.
function sequence(start) {
  return [
    [0, start.x, start.y, 33],
    [900, 330, 355, 33],
    [1200, 330, 355, 22],
    [2000, 330, 175, 22],
    [3000, 515, 175, 22],
    [3800, 515, 355, 22],
    [4100, 515, 355, 33],
    [5000, home.x, home.y, 33],
  ];
}

function sample(start, time) {
  const frames = sequence(start);
  const i = frames.findIndex(row => row[0] >= time);
  const end = frames[i];
  const begin = frames[Math.max(0, i-1)];
  const t = i ? (time - begin[0]) / (end[0] - begin[0]) : 0;
  const mix = n => begin[n] + (end[n] - begin[n]) * t*t*(3-2*t);
  const x = mix(1);
  const y = mix(2);
  const held = time >= 1200 && time <= 3800;
  return {
    x, y, grip: mix(3),
    blockX: held ? x : time > 3800 ? 515 : 330,
    blockY: held ? y + 74 : 429,
  };
}

export default function ArmLab({ copy, page }) {
  const ref = useRef(null);
  const { isActive } = useAnimationVisibility(ref);
  const reduced = useMotionPreference();
  const [start, setStart] = useState(home);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState("demo");
  const [order, setOrder] = useState(initialProgram);
  const [selected, setSelected] = useState(null);
  const programming = phase === "program";
  const manual = phase !== "demo" && !programming;
  const progress = programProgress(order, sequence(start), time, playing || time > 0);
  const duration = programming ? progress.duration : 5000;
  const delivered = phase === "done";
  const holding = phase === "lift" || phase === "carry";
  const goal = phase === "pickup" ? 330 : 515;
  const aligned = Math.abs(start.x - goal) <= 12 && start.y >= 343;
  const ready = delivered || (aligned && phase !== "lift");
  const pose = manual ? {
    ...start,
    grip: holding ? 22 : 33,
    blockX: holding ? start.x : delivered ? 515 : 330,
    blockY: holding ? start.y + 74 : 429,
  } : sample(start, time);

  function reset(nextPhase) {
    setPlaying(false);
    setTime(0);
    setStart(home);
    setPhase(nextPhase);
    setSelected(null);
  }

  function selectCommand(index) {
    reset("program");
    if (selected === null) {
      setSelected(index);
    } else if (selected !== index) {
      const next = [...order];
      [next[index], next[selected]] = [next[selected], next[index]];
      setOrder(next);
    }
  }

  function stepProgram() {
    setSelected(null);
    const previousTime = progress.finished ? 0 : time;
    const next = sequence(start).find(frame => frame[0] > previousTime);
    setTime(Math.min(duration, next[0]));
    // An invalid first instruction must report its error even at time zero.
    setPlaying(duration === 0);
  }

  function operate() {
    if (delivered) return reset("pickup");
    if (!ready) return;
    setStart({ x: goal, y: 355 });
    setPhase(holding ? "done" : "lift");
  }

  const finished = programming ? progress.finished : time === 5000;
  useEffect(() => {
    if (!isActive || !playing || reduced || finished) return;
    let frame;
    let last;
    function tick(now) {
      last ??= now;
      const delta = now - last;
      if (delta >= 24) {
        last = now;
        setTime(value => Math.min(duration, value + Math.min(delta, 64)));
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isActive, playing, reduced, finished, duration]);

  function position(x, y) {
    setTime(0);
    setPlaying(false);
    // Keep the part over A until it clears the pickup area.
    const nextY = clamp(y, 100, 355);
    if (phase === "lift" && nextY <= 275) setPhase("carry");
    setStart({
      x: phase === "lift" ? 330 : clamp(x, 300, 540),
      y: nextY,
    });
  }

  function run() {
    setSelected(null);
    if (programming && finished) {
      setTime(0);
      setPlaying(true);
    } else if (reduced) {
      setPlaying(false);
      const next = sequence(start).find(row => row[0] > time);
      setTime(next?.[0] ?? 0);
    } else if (time === 5000) {
      setTime(0);
      setPlaying(true);
    } else {
      setPlaying(!playing);
    }
  }

  function jump(id) {
    const target = document.getElementById(id);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  }

  const running = playing && !finished && !reduced;
  const instruction = ready && !delivered ? (holding ? "releaseNow" : "pickNow") : phase;
  const manualAction = delivered ? copy.retry : holding ? copy.release : copy.pick;
  const action = reduced ? copy.step : running ? copy.pause : time === 5000 ? copy.replay : time ? copy.resume : copy.run;

  return (
    <section ref={ref} className="arm-lab" aria-labelledby="robotics-heading">
      <div className="arm-intro">
        <p>{page.kicker}</p>
        <h1 id="robotics-heading">{page.title}<span aria-hidden="true">.</span></h1>
        <p>{copy.intro}</p>
      </div>
      <div className="arm-stage">
        <ArmDrawing pose={pose} onDrag={programming ? null : position} label={copy.diagram}
          phase={programming ? "demo" : phase} ready={ready} goal={goal} />
      </div>
      <div className="arm-controls">
        <div className="arm-mode">
          <button type="button" aria-pressed={phase === "demo"} onClick={() => phase !== "demo" && reset("demo")}>
            {copy.watch}
          </button>
          <button type="button" aria-pressed={manual} onClick={() => !manual && reset("pickup")}>
            {copy.practice}
          </button>
          <button type="button" aria-pressed={programming} onClick={() => !programming && reset("program")}>
            {copy.program.mode}
          </button>
        </div>
        {programming ? (
          <ArmProgram copy={copy} order={order} selected={selected} progress={progress}
            onSelect={selectCommand} onStep={stepProgram} onRun={run}
            onReset={() => { setOrder(initialProgram); reset("program"); }}
            running={running} reduced={reduced} />
        ) : (
          <>
            <p role="status" className="arm-instruction" data-ready={manual && ready}>
              {manual ? copy[instruction] : copy.hint}
            </p>
            {[["X", pose.x, 300, 540], ["Y", 450-pose.y, 95, 350]].map(([axis, value, min, max]) => (
              <label key={axis}>
                <span>{axis}</span>
                <input type="range" disabled={phase === "lift" && axis === "X"} aria-label={axis === "X" ? copy.horizontal : copy.vertical}
                  value={Math.round(value)} min={min} max={max}
                  onChange={e => {
                    const n = Number(e.target.value);
                    if (axis === "X") position(n, pose.y);
                    else position(pose.x, 450-n);
                  }} />
                <span>{Math.round(value)}</span>
              </label>
            ))}
            <div className="arm-actions">
              {manual ? (
                <button type="button" onClick={operate} aria-disabled={!ready}>
                  <Crosshair size={17} />{manualAction}
                </button>
              ) : (
                <button type="button" onClick={run}>
                  {running ? <Pause size={17} /> : <Play size={17} />}{action}
                </button>
              )}
              <button type="button" onClick={() => reset(manual ? "pickup" : "demo")} aria-label={copy.reset} title={copy.reset}>
                <RotateCcw size={18} />
              </button>
            </div>
          </>
        )}
      </div>
      <div className="arm-links">
        <button onClick={() => jump("motor-lab")}>{page.motorHeading}<ArrowDown size={18} /></button>
        <button onClick={() => jump("teaching")}>{page.sensorHeading}<ArrowDown size={18} /></button>
      </div>
    </section>
  );
}
