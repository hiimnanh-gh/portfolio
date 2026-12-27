import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Keyboard, Minus, Plus } from "lucide-react";
import {
  KEYBOARD_TO_SEMITONE,
  MAX_PIANO_OCTAVE,
  MIN_PIANO_OCTAVE,
  buildPianoKeys,
} from "./audio/noteFrequencies";
import { formatTemplate } from "@/content";

function useCompactKeyboard() {
  const [compact, setCompact] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 680 : false
  );
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(max-width: 679px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return compact;
}

export default function Piano({
  copy,
  onPressNote,
  onReleaseNote,
  onSustainChange,
  onReleaseAll,
}) {
  const compact = useCompactKeyboard();
  const [octave, setOctave] = useState(4);
  const [sustain, setSustain] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [kbdActive, setKbdActive] = useState(false);
  const [activeMidis, setActiveMidis] = useState(() => new Set());
  const heldPointersRef = useRef(new Map());
  const heldKeysRef = useRef(new Set());

  const { keys, whiteCount } = useMemo(() => buildPianoKeys(octave, compact), [octave, compact]);

  const startKey = useCallback(
    (keyObj) => {
      setActiveMidis((prev) => {
        if (prev.has(keyObj.midi)) return prev;
        const next = new Set(prev);
        next.add(keyObj.midi);
        return next;
      });
      onPressNote(keyObj, sustain);
    },
    [onPressNote, sustain]
  );

  const endKey = useCallback(
    (keyObj) => {
      setActiveMidis((prev) => {
        if (!prev.has(keyObj.midi)) return prev;
        const next = new Set(prev);
        next.delete(keyObj.midi);
        return next;
      });
      onReleaseNote(keyObj, sustain);
    },
    [onReleaseNote, sustain]
  );

  const releaseAllLocal = useCallback(() => {
    heldPointersRef.current.clear();
    heldKeysRef.current.clear();
    setActiveMidis(new Set());
    onReleaseAll();
  }, [onReleaseAll]);

  // Clean release on blur, visibility loss, or unmount so no note ever sticks
  useEffect(() => {
    function handleBlur() {
      releaseAllLocal();
    }
    function handleVis() {
      if (document.hidden) releaseAllLocal();
    }
    window.addEventListener("blur", handleBlur);
    document.addEventListener("visibilitychange", handleVis);
    return () => {
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("visibilitychange", handleVis);
      releaseAllLocal();
    };
  }, [releaseAllLocal]);

  // Opt-in computer keyboard play (never captures Ctrl/Alt/Meta or text inputs)
  useEffect(() => {
    if (!kbdActive) return undefined;

    function isEditableTarget(target) {
      if (!target) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
    }

    function onKeyDown(e) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || isEditableTarget(e.target)) return;
      const semi = KEYBOARD_TO_SEMITONE[e.key.toLowerCase()];
      if (semi === undefined) return;
      const match = keys.find((k) => k.offset === semi);
      if (!match) return;
      e.preventDefault();
      heldKeysRef.current.add(e.key.toLowerCase());
      startKey(match);
    }

    function onKeyUp(e) {
      const code = e.key.toLowerCase();
      if (!heldKeysRef.current.has(code)) return;
      heldKeysRef.current.delete(code);
      const semi = KEYBOARD_TO_SEMITONE[code];
      const match = keys.find((k) => k.offset === semi);
      if (match) endKey(match);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [kbdActive, keys, startKey, endKey]);

  function toggleSustain() {
    const next = !sustain;
    setSustain(next);
    onSustainChange(next);
  }

  function changeOctave(delta) {
    releaseAllLocal();
    setOctave((prev) => Math.max(MIN_PIANO_OCTAVE, Math.min(MAX_PIANO_OCTAVE, prev + delta)));
  }

  const whiteWidthPct = 100 / whiteCount;

  return (
    <div className="cr-piano-wrap" data-ui-silent>
      <div className="cr-piano-toolbar">
        <div className="cr-piano-oct">
          <button
            type="button"
            className="cr-icon-btn"
            disabled={octave <= MIN_PIANO_OCTAVE}
            onClick={() => changeOctave(-1)}
            aria-label={copy.octaveDown}
            title={copy.octaveDown}
          >
            <Minus size={15} aria-hidden="true" />
          </button>
          <span className="cr-oct-label tabular-nums-mono">
            {formatTemplate(copy.octaveBadge, { octave })}
          </span>
          <button
            type="button"
            className="cr-icon-btn"
            disabled={octave >= MAX_PIANO_OCTAVE}
            onClick={() => changeOctave(1)}
            aria-label={copy.octaveUp}
            title={copy.octaveUp}
          >
            <Plus size={15} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="cr-chip"
          aria-pressed={sustain}
          onClick={toggleSustain}
        >
          {copy.sustain}
        </button>

        <button
          type="button"
          className="cr-chip"
          aria-pressed={showLabels}
          onClick={() => setShowLabels((prev) => !prev)}
        >
          {copy.showLabels}
        </button>

        <button
          type="button"
          className="cr-chip"
          aria-pressed={kbdActive}
          onClick={() => {
            if (kbdActive) releaseAllLocal();
            setKbdActive((prev) => !prev);
          }}
        >
          <Keyboard size={14} aria-hidden="true" />
          <span>{copy.keyboardMode}</span>
        </button>
      </div>

      <div className="cr-piano-keys" role="group" aria-label={copy.aria}>
        {keys.map((k) => {
          const isPressed = activeMidis.has(k.midi);
          const style = k.sharp
            ? {
                left: `${k.whitePosition * whiteWidthPct}%`,
                width: `${Math.max(whiteWidthPct * 0.64, 5.4)}%`,
              }
            : {
                left: `${k.whitePosition * whiteWidthPct}%`,
                width: `${whiteWidthPct}%`,
              };

          return (
            <button
              key={k.id}
              type="button"
              className="cr-piano-key"
              data-sharp={k.sharp ? "true" : "false"}
              data-active={isPressed ? "true" : "false"}
              style={style}
              aria-label={`${k.label} (${k.frequency.toFixed(1)} Hz)`}
              aria-pressed={isPressed}
              onPointerDown={(e) => {
                if (e.button !== 0 && e.pointerType === "mouse") return;
                try {
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                } catch {
                  // Ignore synthetic or already-released pointer IDs
                }
                heldPointersRef.current.set(e.pointerId, k);
                startKey(k);
              }}
              onPointerUp={(e) => {
                if (heldPointersRef.current.has(e.pointerId)) {
                  heldPointersRef.current.delete(e.pointerId);
                  endKey(k);
                }
              }}
              onPointerCancel={(e) => {
                if (heldPointersRef.current.has(e.pointerId)) {
                  heldPointersRef.current.delete(e.pointerId);
                  endKey(k);
                }
              }}
              onLostPointerCapture={(e) => {
                if (heldPointersRef.current.has(e.pointerId)) {
                  heldPointersRef.current.delete(e.pointerId);
                  endKey(k);
                }
              }}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                  e.preventDefault();
                  startKey(k);
                }
              }}
              onKeyUp={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  endKey(k);
                }
              }}
            >
              {showLabels && (
                <span className="cr-key-note tabular-nums-mono">
                  {k.label}
                </span>
              )}
              {kbdActive && k.shortcut && (
                <span className="cr-key-shortcut tabular-nums-mono" aria-hidden="true">
                  {k.shortcut}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="cr-instrument-hint">{copy.keyboardHint}</p>
    </div>
  );
}
