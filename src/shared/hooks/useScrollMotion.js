import { useEffect } from "react";
import { getScrollMotionSnapshot, subscribeScrollMotion } from "@/shared/utils/motion";

/**
 * Subscribes an imperative callback to the shared passive scroll motion coordinator
 * only while `enabled` is true. Triggers zero React re-renders.
 */
export function useScrollMotion(callback, enabled = true) {
  useEffect(() => {
    if (!enabled || typeof callback !== "function") return undefined;
    callback(getScrollMotionSnapshot());
    return subscribeScrollMotion(callback);
  }, [callback, enabled]);
}
