import { useCallback, useEffect, useMemo, useRef } from "react";
import { CONTACT } from "@/content";
import { useLanguage } from "@/shared/contexts/languageContext";
import {
  ToastActionsContext,
  ToastCopyContext,
} from "@/shared/contexts/toastContext";
import { useToast } from "@/shared/hooks/useToast";
import Toast from "@/shared/ui/Toast";

export default function ToastProvider({ children }) {
  const { locale } = useLanguage();
  const { toastMessage, copiedEmail, dismissToast, showToast, copyToClipboard } =
    useToast();

  // Keep latest localized messages in a ref so action callbacks remain stable
  // and transient toast updates never force unrelated consumers to re-render.
  const localeRef = useRef(locale);
  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  const showSuccess = useCallback(
    (message, duration) => {
      showToast(message, duration);
    },
    [showToast]
  );

  const showError = useCallback(
    (message, duration) => {
      showToast(message, duration);
    },
    [showToast]
  );

  const copyEmail = useCallback(() => {
    const contactCopy = localeRef.current.contact;
    return copyToClipboard(
      CONTACT.email,
      contactCopy.emailCopiedToast,
      contactCopy.copyFailedToast
    );
  }, [copyToClipboard]);

  const actions = useMemo(
    () => ({
      showToast,
      showSuccess,
      showError,
      dismissToast,
      copyToClipboard,
      copyEmail,
    }),
    [showToast, showSuccess, showError, dismissToast, copyToClipboard, copyEmail]
  );

  return (
    <ToastActionsContext.Provider value={actions}>
      <ToastCopyContext.Provider value={copiedEmail}>
        {children}
      </ToastCopyContext.Provider>
      <Toast
        message={toastMessage}
        onDismiss={dismissToast}
        dismissAriaLabel={locale.common.dismissNotification}
      />
    </ToastActionsContext.Provider>
  );
}
