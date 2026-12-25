import { createContext, useContext } from "react";

export const ToastActionsContext = createContext(null);
export const ToastCopyContext = createContext(false);

export function useToastActions() {
  const actions = useContext(ToastActionsContext);
  if (!actions) {
    throw new Error("useToastActions must be used within ToastProvider");
  }
  return actions;
}

export function useCopiedEmail() {
  return useContext(ToastCopyContext);
}

export function useToastContext() {
  const actions = useToastActions();
  const copiedEmail = useCopiedEmail();
  return { ...actions, copiedEmail };
}
