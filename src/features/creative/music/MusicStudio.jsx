import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Drum, Guitar as GuitarIcon, Music, Square, Volume2, VolumeX } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";
import { useAudio } from "@/shared/contexts/audioContext";
import { createMusicAudioEngine } from "./audio/audioEngine";
import AudioVisualizer from "./AudioVisualizer";
import Piano from "./Piano";
import Guitar from "./Guitar";
import Cajon from "./Cajon";

const INSTRUMENTS = [
  { id: "piano", icon: Music },
  { id: "acoustic", icon: GuitarIcon },
  { id: "electric", icon: GuitarIcon },
  { id: "cajon", icon: Drum },
];

export default function MusicStudio({ copy, musicProfile, creditCopy }) {
  const uid = useId();
  const sectionRef = useRef(null);
  const { isActive } = useAnimationVisibility(sectionRef, { rootMargin: "40px 0px" });
  const { soundEnabled: globalUiSound } = useAudio();

  // Lazily initialized engine — AudioContext is NOT constructed until user clicks Enable/Play
  const [engine] = useState(() => createMusicAudioEngine());
  const [instrument, setInstrument] = useState("piano");
  const [audioReady, setAudioReady] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [lastEvent, setLastEvent] = useState(null);
  const [activeCount, setActiveCount] = useState(0);

  // Dispose audio context cleanly on route unmount; stop voices on hidden tab
  useEffect(() => {
    function onVis() {
      if (document.hidden) {
        engine.stopAllVoices();
        setActiveCount(0);
      }
    }
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      engine.dispose();
    };
  }, [engine]);

  const ensureAudioOnGesture = useCallback(async () => {
    if (muted) return false;
    if (audioReady) return true;
    const res = await engine.init();
    if (res.ok) {
      setAudioReady(true);
      setAudioUnavailable(false);
      return true;
    }
    setAudioUnavailable(true);
    return false;
  }, [audioReady, muted, engine]);

  const handleEnableButton = useCallback(async () => {
    if (audioReady && !muted) {
      setMuted(true);
      engine.setMuted(true);
      setActiveCount(0);
      return;
    }
    setMuted(false);
    engine.setMuted(false);
    const res = await engine.init();
    if (res.ok) {
      setAudioReady(true);
      setAudioUnavailable(false);
    } else {
      setAudioUnavailable(true);
    }
  }, [audioReady, muted, engine]);

  const handleSelectInstrument = useCallback(
    (nextId) => {
      engine.stopAllVoices();
      setActiveCount(0);
      setInstrument(nextId);
    },
    [engine]
  );

  const handleVolumeChange = useCallback(
    (nextVol) => {
      setVolume(nextVol);
      engine.setVolume(nextVol);
    },
    [engine]
  );

  const handleAllNotesOff = useCallback(() => {
    engine.stopAllVoices();
    setActiveCount(0);
  }, [engine]);

  const handlePianoPress = useCallback(
    async (keyObj, sustain) => {
      setLastEvent({ label: keyObj.label, frequency: keyObj.frequency, ts: performance.now() });
      setActiveCount((c) => c + 1);
      if (!muted) {
        const ok = await ensureAudioOnGesture();
        if (ok) engine.playPianoNote(keyObj.id, keyObj.frequency, { sustain });
      }
    },
    [muted, ensureAudioOnGesture, engine]
  );

  const handlePianoRelease = useCallback(
    (keyObj, sustain) => {
      setActiveCount((c) => Math.max(0, c - 1));
      engine.releaseNote(keyObj.id, { sustain });
    },
    [engine]
  );

  const handleSustainChange = useCallback(
    (nextSustain) => {
      if (!nextSustain) {
        engine.releaseSustained();
      }
    },
    [engine]
  );

  const handleGuitarPluck = useCallback(
    async (stringId, note, timbre) => {
      setLastEvent({ label: note.label, frequency: note.frequency, ts: performance.now() });
      if (!muted) {
        const ok = await ensureAudioOnGesture();
        if (ok) engine.playGuitarPluck(stringId, note.frequency, { timbre });
      }
    },
    [muted, ensureAudioOnGesture, engine]
  );

  const handleCajonStrike = useCallback(
    async (zoneId, freq, scheduledTime) => {
      setLastEvent({
        label: copy.cajon.zones[zoneId]?.title ?? zoneId,
        frequency: freq,
        ts: performance.now(),
      });
      if (!muted) {
        const ok = await ensureAudioOnGesture();
        if (ok) engine.playPercussion(zoneId, scheduledTime);
      }
    },
    [muted, ensureAudioOnGesture, engine, copy.cajon.zones]
  );

  const getAnalyser = useCallback(() => engine.getAnalyser(), [engine]);
  const getCurrentTime = useCallback(() => engine.getCurrentTime(), [engine]);

  const audioIsActive = audioReady && !muted;

  return (
    <section
      ref={sectionRef}
      id="music-studio"
      tabIndex={-1}
      className="cr-section ms-section"
      aria-labelledby="music-studio-heading"
      data-reveal="editorial"
    >
      <header className="cr-section-head">
        <div>
          <p className="cr-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="music-studio-heading" className="cr-section-title">
            {copy.heading}
          </h2>
          <p className="cr-section-lead">{copy.lead}</p>
        </div>

        <dl className="cr-meta-strip">
          <div>
            <dt className="tabular-nums-mono">{creditCopy.instrumentsLabel}</dt>
            <dd>{musicProfile.instruments.map((i) => i.name).join(" · ")}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{creditCopy.genresLabel}</dt>
            <dd>{musicProfile.favoriteGenres.join(" · ")}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{creditCopy.toolsLabel}</dt>
            <dd>{musicProfile.tools.join(" · ")}</dd>
          </div>
        </dl>
      </header>

      <div className="ms-console" data-ui-silent>
        {/* Top bar: Instrument Selector + Explicit Audio Activation */}
        <div className="ms-top-bar">
          <div className="ms-inst-tabs" role="tablist" aria-label={copy.selectorAria}>
            {INSTRUMENTS.map(({ id, icon: Icon }) => {
              const meta = copy.instruments[id];
              const selected = instrument === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="ms-inst-tab"
                  onClick={() => handleSelectInstrument(id)}
                >
                  <span className="tabular-nums-mono ms-inst-code">{meta.code}</span>
                  <Icon size={16} aria-hidden="true" />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ms-audio-controls">
            <button
              type="button"
              className="cr-btn cr-btn--primary cr-btn--sm"
              aria-pressed={audioIsActive}
              onClick={handleEnableButton}
            >
              {audioIsActive ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
              <span>
                {audioIsActive
                  ? copy.audio.mute
                  : audioReady
                    ? copy.audio.unmute
                    : copy.audio.enablePrompt}
              </span>
            </button>

            <label className="ms-vol-control" htmlFor={`${uid}-vol`}>
              <span className="tabular-nums-mono">{copy.audio.volumeLabel}</span>
              <input
                id={`${uid}-vol`}
                type="range"
                min={0}
                max={0.85}
                step={0.05}
                value={volume}
                aria-valuetext={`${Math.round((volume / 0.85) * 100)}%`}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="cr-range"
              />
            </label>

            <button
              type="button"
              className="cr-btn cr-btn--ghost cr-btn--sm"
              onClick={handleAllNotesOff}
              aria-label={copy.audio.allNotesOff}
              title={copy.audio.allNotesOff}
            >
              <Square size={14} aria-hidden="true" />
              <span>{copy.audio.allNotesOff}</span>
            </button>
          </div>
        </div>

        {!globalUiSound && !audioReady && (
          <p className="ms-audio-hint">{copy.audio.globalMutedHint}</p>
        )}
        {audioUnavailable && (
          <p className="ms-audio-warn" role="status">
            {copy.audio.unavailable}
          </p>
        )}

        {/* Real Audio-Reactive Visualizer */}
        <AudioVisualizer
          copy={copy.visualizer}
          getAnalyser={getAnalyser}
          audioEnabled={audioReady}
          muted={muted}
          lastEvent={lastEvent}
          activeCount={activeCount}
        />

        {/* Active Instrument Workspace */}
        <div className="ms-instrument-stage">
          {instrument === "piano" && (
            <Piano
              copy={copy.piano}
              onPressNote={handlePianoPress}
              onReleaseNote={handlePianoRelease}
              onSustainChange={handleSustainChange}
              onReleaseAll={handleAllNotesOff}
            />
          )}

          {(instrument === "acoustic" || instrument === "electric") && (
            <Guitar
              copy={copy.guitar}
              timbre={instrument}
              onChangeTimbre={(next) => handleSelectInstrument(next)}
              onPluckString={handleGuitarPluck}
            />
          )}

          {instrument === "cajon" && (
            <Cajon
              copy={copy.cajon}
              onStrike={handleCajonStrike}
              getCurrentTime={getCurrentTime}
              isVisible={isActive}
            />
          )}
        </div>

        <p className="ms-foot-note tabular-nums-mono">{copy.audio.noAutoplayNote}</p>
      </div>

      <p className="cr-honesty-note">{copy.backgroundNote}</p>
    </section>
  );
}
