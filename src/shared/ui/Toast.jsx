import { X } from "lucide-react";

export default function Toast({
  message,
  onDismiss,
  dismissAriaLabel = "Đóng thông báo / Dismiss notification",
}) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-studio-toast fixed bottom-5 right-5 z-[var(--z-toast)] flex max-w-[calc(100vw-2.5rem)] items-center gap-2 rounded-studio-md border border-strong bg-surface-inverse py-1 pl-4 pr-1 text-sm text-inverse shadow-na-md"
    >
      <span className="[overflow-wrap:anywhere]">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={dismissAriaLabel}
        className="grid min-h-[44px] min-w-[44px] place-items-center focus-visible:outline-inverse"
      >
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
