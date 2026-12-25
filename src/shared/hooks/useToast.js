import { useCallback, useEffect, useRef, useState } from "react";

export function useToast() {
  const [toastMessage, setToastMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);
  const copyRequestRef = useRef(0);

  const dismissToast = useCallback(() => {
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = null;
    setToastMessage("");
  }, []);

  const showToast = useCallback((message, duration = 3000) => {
    clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = setTimeout(dismissToast, duration);
  }, [dismissToast]);

  const copyToClipboard = useCallback(async (
    text, successMessage, errorMessage, resetDelay = 2500
  ) => {
    // Ignore writes that finish after a newer request or after unmount.
    const request = ++copyRequestRef.current;
    try {
      if (typeof globalThis.navigator?.clipboard?.writeText !== "function") {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(text);
    } catch {
      if (request !== copyRequestRef.current) return;
      clearTimeout(copyTimerRef.current);
      setCopiedEmail(false);
      showToast(errorMessage);
      return;
    }

    if (request !== copyRequestRef.current) return;
    clearTimeout(copyTimerRef.current);
    setCopiedEmail(true);
    copyTimerRef.current = setTimeout(() => setCopiedEmail(false), resetDelay);
    showToast(successMessage);
  }, [showToast]);

  useEffect(() => () => {
    copyRequestRef.current += 1;
    clearTimeout(toastTimerRef.current);
    clearTimeout(copyTimerRef.current);
  }, []);

  return { toastMessage, copiedEmail, dismissToast, showToast, copyToClipboard };
}
