import { X } from "lucide-react";

export default function Toast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div role="status" aria-live="polite"
      className="animate-studio-toast fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2.5rem)] items-center gap-2 rounded-studio-sm border border-ink-primary bg-ink-primary py-1 pl-4 pr-1 text-sm text-sheet">
      <span className="[overflow-wrap:anywhere]">{message}</span>
      <button onClick={onDismiss} aria-label="Đóng thông báo / Dismiss notification"
        className="grid min-h-[44px] min-w-[44px] place-items-center focus-visible:outline-sheet">
        <X size={18} />
      </button>
    </div>
  );
}
