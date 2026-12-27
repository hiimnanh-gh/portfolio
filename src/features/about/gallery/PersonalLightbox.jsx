import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/**
 * Accessible full-frame lightbox for owner-approved personal photography.
 * Features Escape close, ArrowLeft/ArrowRight navigation, body scroll lock & restoration,
 * and automatic focus restoration to the triggering thumbnail button.
 */
export default function PersonalLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  copy,
  returnFocusRef,
}) {
  const closeRef = useRef(null);
  const current = items[activeIndex];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const returnTarget = returnFocusRef?.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight" && items.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      returnTarget?.focus();
    };
  }, [activeIndex, items.length, onChangeIndex, onClose, returnFocusRef]);

  if (!current) return null;

  return (
    <div
      className="ab-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ab-lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ab-lightbox-dialog">
        <div className="ab-lightbox-bar">
          <div className="ab-lightbox-meta">
            <span className="tabular-nums-mono">
              {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <h4 id="ab-lightbox-title">{current.caption}</h4>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="ab-icon-btn"
            aria-label={copy.closeLabel}
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="ab-lightbox-media">
          <img
            src={current.src}
            width={current.width}
            height={current.height}
            alt={current.alt}
            className="ab-lightbox-img"
            style={{ objectPosition: current.focalPoint || "50% 35%" }}
          />
        </div>

        {items.length > 1 && (
          <div className="ab-lightbox-nav">
            <button
              type="button"
              className="ab-btn ab-btn--secondary"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>{copy.prevLabel}</span>
            </button>
            <button
              type="button"
              className="ab-btn ab-btn--secondary"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            >
              <span>{copy.nextLabel}</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
