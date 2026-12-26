import { useCallback, useEffect, useMemo, useState } from "react";
import { AUDIO_STORAGE_KEY, AudioPreferenceContext } from "@/shared/contexts/audioContext";
import { createInterfaceAudio, getInteractionCue } from "@/shared/contexts/interfaceAudio";

function readInitialAudioPreference() {
  try {
    return window.localStorage.getItem(AUDIO_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export default function AudioProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(readInitialAudioPreference);
  const [failed, setFailed] = useState(false);
  const [audio] = useState(() => createInterfaceAudio(() => {
    setFailed(true);
    setSoundEnabled(false);
  }));

  const enableSound = useCallback(() => {
    setFailed(false);
    setSoundEnabled(true);
    audio.play("enable");
  }, [audio]);

  const disableSound = useCallback(() => {
    audio.stop();
    setSoundEnabled(false);
  }, [audio]);

  useEffect(() => {
    try {
      window.localStorage.setItem(AUDIO_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Private browsing may restrict storage.
    }
    if (!soundEnabled) return;

    function handleClick(event) {
      const cue = getInteractionCue(event);
      if (cue) audio.play(cue);
    }
    function handleVisibility() {
      if (document.hidden) audio.stop();
    }

    document.addEventListener("click", handleClick, true);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("visibilitychange", handleVisibility);
      audio.stop();
    };
  }, [audio, soundEnabled]);

  const value = useMemo(() => ({
    soundEnabled, failed, enableSound, disableSound,
    toggleSound: soundEnabled ? disableSound : enableSound,
  }), [soundEnabled, failed, enableSound, disableSound]);

  return (
    <AudioPreferenceContext.Provider value={value}>
      {children}
    </AudioPreferenceContext.Provider>
  );
}
