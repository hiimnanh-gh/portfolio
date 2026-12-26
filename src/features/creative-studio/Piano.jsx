import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const notes = ["C4", "C♯4", "D4", "D♯4", "E4", "F4", "F♯4", "G4", "G♯4", "A4", "A♯4", "B4", "C5"];
const pitch = index => 440 * 2 ** ((index - 9) / 12);

// A short, user-triggered note. No backing track or automatic playback.
function strike(context, hz) {
  const now = context.currentTime;
  const envelope = context.createGain();
  envelope.gain.setValueAtTime(0, now);
  envelope.gain.linearRampToValueAtTime(.12, now + .008);
  envelope.gain.exponentialRampToValueAtTime(.0001, now + 1.35);
  envelope.connect(context.destination);
  const tone = context.createOscillator();
  tone.type = "triangle";
  tone.frequency.value = hz;
  tone.connect(envelope);
  tone.start(now);
  tone.stop(now + 1.4);
}

function Wave({ hz }) {
  const lines = Array.from({ length: 12 }, (_, i) => {
    const points = Array.from({ length: 241 }, (_, j) => {
      const x = j / 240;
      const y = 60 + 49 * Math.sin(Math.PI * x) ** 2 * Math.sin(x * hz * Math.PI / 48 + i * .18);
      return j * 2 + "," + y.toFixed(2);
    });
    return <polyline key={i} points={points.join(" ")} stroke={`hsl(${340 + i * 4} 94% 72%)`} />;
  });
  return <svg viewBox="0 0 480 120" fill="none" aria-hidden="true">{lines}</svg>;
}

export default function Piano({ copy }) {
  const audio = useRef(null);
  const [sound, setSound] = useState(false);
  const [failed, setFailed] = useState(false);
  const [key, setKey] = useState(0);
  useEffect(() => () => { audio.current?.close(); }, []);

  async function enable() {
    try {
      const context = audio.current ??= new AudioContext();
      await context.resume();
      if (context === audio.current) {
        setFailed(false);
        setSound(true);
      }
    } catch {
      setFailed(true);
    }
  }

  function mute() {
    setSound(false);
    audio.current?.close();
    audio.current = null;
  }

  function play(index) {
    setKey(index);
    if (sound) strike(audio.current, pitch(index));
  }

  return (
    <section className="art-piano" data-ui-silent aria-label={copy.piano}>
      <div className="art-display">
        <output>{notes[key]} · {pitch(key).toFixed(2)} Hz</output>
        <button type="button" aria-pressed={sound} onClick={sound ? mute : enable}>
          {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}{copy.sound}
        </button>
      </div>
      <Wave hz={pitch(key)} />
      <div className="art-keys">
        {notes.map((note, i) => {
          const sharp = note.includes("♯");
          const position = notes.slice(0, i).filter(n => !n.includes("♯")).length;
          return (
            <button key={note} type="button" aria-label={note} data-sharp={sharp}
              data-selected={key === i} style={{ left: position * 12.5 + "%" }}
              onClick={() => play(i)}>{!sharp && note}</button>
          );
        })}
      </div>
      <p>{failed ? copy.unavailable : copy.tryKeys}</p>
    </section>
  );
}
