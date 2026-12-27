import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Reusable accessible clipboard hook supporting multiple copy targets
 * (email, phone, email draft) with accurate success/failure state,
 * polite live-region messaging, manual-copy fallback and clean timer disposal.
 */
export function useClipboard(resetDelay = 2600) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const timerRef = useRef(null);
  const reqIdRef = useRef(0);

  const clearState = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = null;
    setCopiedKey(null);
    setStatus({ type: "idle", message: "" });
  }, []);

  const copyText = useCallback(
    async ({ key, text, successMessage, failureMessage, onManualFallback }) => {
      const reqId = ++reqIdRef.current;
      clearTimeout(timerRef.current);

      try {
        if (typeof globalThis.navigator?.clipboard?.writeText !== "function") {
          throw new Error("Clipboard API unavailable");
        }
        await globalThis.navigator.clipboard.writeText(String(text));
        if (reqId !== reqIdRef.current) return { ok: false };

        setCopiedKey(key);
        setStatus({ type: "success", message: successMessage });
        timerRef.current = setTimeout(() => {
          setCopiedKey(null);
          setStatus({ type: "idle", message: "" });
        }, resetDelay);
        return { ok: true };
      } catch {
        if (reqId !== reqIdRef.current) return { ok: false };
        setCopiedKey(null);
        onManualFallback?.();
        setStatus({ type: "error", message: failureMessage });
        timerRef.current = setTimeout(() => {
          setStatus({ type: "idle", message: "" });
        }, resetDelay + 1400);
        return { ok: false };
      }
    },
    [resetDelay]
  );

  useEffect(
    () => () => {
      reqIdRef.current += 1;
      clearTimeout(timerRef.current);
    },
    []
  );

  return {
    copiedKey,
    status,
    copyText,
    clearState,
  };
}
