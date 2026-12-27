import { useCallback, useEffect, useRef, useState } from "react";
import { Music2, RotateCcw } from "lucide-react";
import { formatTemplate } from "@/content";
import {
  GUITAR_CHORD_SHAPES,
  GUITAR_FRET_COUNT,
  GUITAR_STRINGS,
  getGuitarNote,
} from "./audio/noteFrequencies";

const FRET_MARKERS = new Set([3, 5, 7]);
const CHORD_KEYS = ["open", "C", "G", "Am", "Em"];

export default function Guitar({ copy, timbre, onChangeTimbre, onPluckString }) {
  const [frets, setFrets] = useState([0, 0, 0, 0, 0, 0]);
  const [activeChord, setActiveChord] = useState("open");
  const [vibrating, setVibrating] = useState({});
  const timersRef = useRef({});
  const strummingRef = useRef(false);
  const lastStrumIdRef = useRef(null);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerPluck = useCallback(
    (stringIndex, overrideFret = undefined) => {
      const str = GUITAR_STRINGS[stringIndex];
      if (!str) return;
      const fretVal = overrideFret !== undefined ? overrideFret : frets[stringIndex];
      if (fretVal === null) return; // Muted string in chord shape
      const note = getGuitarNote(str.openMidi, fretVal);
      onPluckString(str.id, note, timbre);

      setVibrating((prev) => ({ ...prev, [str.id]: (prev[str.id] || 0) + 1 }));
      window.clearTimeout(timersRef.current[str.id]);
      timersRef.current[str.id] = window.setTimeout(() => {
        setVibrating((prev) => {
          const next = { ...prev };
          delete next[str.id];
          return next;
        });
      }, 420);
    },
    [frets, onPluckString, timbre]
  );

  function selectFret(stringIndex, fretNum) {
    setActiveChord("custom");
    setFrets((prev) => {
      const next = [...prev];
      next[stringIndex] = prev[stringIndex] === fretNum ? 0 : fretNum;
      return next;
    });
    const nextFret = frets[stringIndex] === fretNum ? 0 : fretNum;
    triggerPluck(stringIndex, nextFret);
  }

  function applyChord(chordId) {
    const shape = GUITAR_CHORD_SHAPES[chordId] ?? GUITAR_CHORD_SHAPES.open;
    setActiveChord(shape.id);
    setFrets([...shape.frets]);
  }

  function handleStrumDown() {
    // Strum low E6 (index 5) -> high E1 (index 0) with natural 32ms spacing
    for (let i = 5; i >= 0; i -= 1) {
      const delay = (5 - i) * 32;
      if (frets[i] === null) continue;
      window.setTimeout(() => triggerPluck(i), delay);
    }
  }

  return (
    <div className="cr-guitar-wrap" data-ui-silent data-timbre={timbre}>
      <div className="cr-guitar-toolbar">
        <span className="cr-tuning-badge tabular-nums-mono">{copy.tuningLabel}</span>

        <div className="cr-guitar-group" role="group" aria-label={copy.timbreLabel}>
          <button
            type="button"
            className="cr-chip"
            aria-pressed={timbre === "acoustic"}
            onClick={() => onChangeTimbre("acoustic")}
          >
            {copy.acousticLabel}
          </button>
          <button
            type="button"
            className="cr-chip"
            aria-pressed={timbre === "electric"}
            onClick={() => onChangeTimbre("electric")}
          >
            {copy.electricLabel}
          </button>
        </div>

        <div className="cr-guitar-group" role="group" aria-label={copy.chordsLabel}>
          {CHORD_KEYS.map((cid) => (
            <button
              key={cid}
              type="button"
              className="cr-chip tabular-nums-mono"
              aria-pressed={activeChord === cid}
              onClick={() => applyChord(cid)}
            >
              {GUITAR_CHORD_SHAPES[cid].label}
            </button>
          ))}
        </div>

        <div className="cr-guitar-actions">
          <button type="button" className="cr-btn cr-btn--primary cr-btn--sm" onClick={handleStrumDown}>
            <Music2 size={15} aria-hidden="true" />
            <span>{copy.strumDown}</span>
          </button>
          <button
            type="button"
            className="cr-btn cr-btn--ghost cr-btn--sm"
            onClick={() => applyChord("open")}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>{copy.clearFrets}</span>
          </button>
        </div>
      </div>

      {/* Original fretboard with localized string vibration */}
      <div
        className="cr-fretboard-scroll"
        onPointerUp={() => {
          strummingRef.current = false;
          lastStrumIdRef.current = null;
        }}
        onPointerLeave={() => {
          strummingRef.current = false;
          lastStrumIdRef.current = null;
        }}
      >
        <div className="cr-fretboard" role="group" aria-label={copy.aria}>
          {/* Fret header numbers */}
          <div className="cr-fret-head tabular-nums-mono" aria-hidden="true">
            <span>{copy.openString}</span>
            {Array.from({ length: GUITAR_FRET_COUNT }, (_, idx) => (
              <span key={idx + 1} data-marker={FRET_MARKERS.has(idx + 1) ? "true" : "false"}>
                {idx + 1}
              </span>
            ))}
          </div>

          {GUITAR_STRINGS.map((str, sIdx) => {
            const activeFret = frets[sIdx];
            const isMuted = activeFret === null;
            const currentNote = isMuted ? null : getGuitarNote(str.openMidi, activeFret);
            const isVib = Boolean(vibrating[str.id]);

            return (
              <div
                key={str.id}
                className="cr-string-row"
                data-vibrating={isVib ? "true" : "false"}
                data-muted={isMuted ? "true" : "false"}
                style={{ "--string-gauge": `${str.gauge}px` }}
                onPointerEnter={() => {
                  if (strummingRef.current && lastStrumIdRef.current !== str.id) {
                    lastStrumIdRef.current = str.id;
                    triggerPluck(sIdx);
                  }
                }}
              >
                {/* Localized string wire visual */}
                <span className="cr-string-wire" aria-hidden="true" />

                {/* Pluck button (Open / String label) */}
                <button
                  type="button"
                  className="cr-string-pluck tabular-nums-mono"
                  aria-label={formatTemplate(copy.stringAria, {
                    number: str.stringNumber,
                    note: isMuted ? "×" : currentNote.label,
                  })}
                  onPointerDown={() => {
                    strummingRef.current = true;
                    lastStrumIdRef.current = str.id;
                    triggerPluck(sIdx);
                  }}
                >
                  <strong>{isMuted ? "×" : currentNote.label}</strong>
                </button>

                {/* Frets 1..7 */}
                {Array.from({ length: GUITAR_FRET_COUNT }, (_, fIdx) => {
                  const fretNum = fIdx + 1;
                  const noteAtFret = getGuitarNote(str.openMidi, fretNum);
                  const selected = activeFret === fretNum;
                  return (
                    <button
                      key={fretNum}
                      type="button"
                      className="cr-fret-cell tabular-nums-mono"
                      aria-pressed={selected}
                      aria-label={`${str.name} · ${formatTemplate(copy.fretLabel, { fret: fretNum })} · ${noteAtFret.label}`}
                      onClick={() => selectFret(sIdx, fretNum)}
                    >
                      {selected && <span className="cr-fret-dot">{noteAtFret.label}</span>}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <p className="cr-instrument-hint">{copy.hint}</p>
    </div>
  );
}
