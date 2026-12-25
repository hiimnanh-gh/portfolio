import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AUDIO_STORAGE_KEY,
  AudioPreferenceContext,
} from "@/shared/contexts/audioContext";

/**
 * Audio preference infrastructure prepared for future optional sound design.
 * Audio stays disabled by default, never initializes AudioContext on mount,
 * and never triggers background playback or asset downloads.
 */
function readInitialAudioPreference() {
  try {
    return window.localStorage.getItem(AUDIO_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export default function AudioProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(readInitialAudioPreference);

  const enableSound = useCallback(() => {
    setSoundEnabled(true);
  }, []);

  const disableSound = useCallback(() => {
    setSoundEnabled(false);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        AUDIO_STORAGE_KEY,
        soundEnabled ? "true" : "false"
      );
    } catch {
      // Ignore storage write restrictions.
    }
  }, [soundEnabled]);

  const value = useMemo(
    () => ({
      soundEnabled,
      enableSound,
      disableSound,
      toggleSound,
    }),
    [soundEnabled, enableSound, disableSound, toggleSound]
  );

  return (
    <AudioPreferenceContext.Provider value={value}>
      {children}
    </AudioPreferenceContext.Provider>
  );
}
