import { createContext, useContext } from "react";

export const AUDIO_STORAGE_KEY = "portfolio_audio";

export const AudioPreferenceContext = createContext(null);

export function useAudio() {
  const value = useContext(AudioPreferenceContext);
  if (!value) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return value;
}
