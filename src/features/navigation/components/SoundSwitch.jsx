import { useAudio } from "@/shared/contexts/audioContext";
import { useLanguage } from "@/shared/contexts/languageContext";
import "./sound-switch.css";

export default function SoundSwitch() {
  const { soundEnabled, toggleSound, failed } = useAudio();
  const { locale: { navigation: copy } } = useLanguage();
  const title = soundEnabled ? copy.soundOn : copy.soundOff;

  return (
    <button type="button" className="sound-switch" data-ui-silent
      aria-label={copy.soundLabel} aria-pressed={soundEnabled}
      title={failed ? copy.soundError : title} onClick={toggleSound}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {[4, 11, 18, 8, 14, 5].map((height, i) => (
          <path key={i} d={`M${2 + i * 4} ${12 - height / 2}v${height}`}
            style={{ animationDelay: i * 55 + "ms" }} />
        ))}
      </svg>
      <span role="status" className="sr-only">{failed && copy.soundError}</span>
    </button>
  );
}
