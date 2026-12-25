import { useEffect, useRef, useSyncExternalStore } from "react";
import { Download, ExternalLink, X } from "lucide-react";

const previewQuery = "(min-width: 768px) and (pointer: fine)";

function subscribe(notify) {
  const media = window.matchMedia(previewQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function canPreview() {
  return window.matchMedia(previewQuery).matches;
}

export default function CvDialog({ isOpen, onClose, cvPath, copy }) {
  const dialogRef = useRef(null);
  const desktop = useSyncExternalStore(subscribe, canPreview, () => false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} aria-labelledby="cv-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClose={(event) => { if (isOpen && !event.currentTarget.open) onClose(); }}
      onClick={(event) => { if (event.target === dialogRef.current) onClose(); }}
      className="animate-studio-dialog m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-studio-md border border-strong bg-surface-elevated p-0 text-primary shadow-na-overlay backdrop:bg-[var(--color-overlay)] supports-[height:100dvh]:max-h-[90dvh]">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-semibold sm:text-xl" id="cv-title">{copy.title}</h2>
          <button className="grid min-h-[44px] min-w-[44px] place-items-center rounded-studio-sm hover:bg-recessed"
            aria-label={copy.closeLabel} onClick={onClose}>
            <X />
          </button>
        </div>
        {isOpen && (desktop ? (
          <iframe tabIndex={-1} src={cvPath} title={copy.title} className="my-4 h-[60vh] w-full border border-hairline" />
        ) : (
          <p className="my-5 leading-relaxed text-ink-secondary">{copy.mobilePreviewNote}</p>
        ))}
        <div className="flex flex-wrap gap-3 text-sm">
          <a className="btn-primary" href={cvPath} download><Download size={18} />{copy.downloadLabel}</a>
          <a className="btn-secondary" href={cvPath} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={18} />{copy.openNewTabLabel}
          </a>
        </div>
      </div>
    </dialog>
  );
}
