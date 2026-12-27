import { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { getApprovedCreativeMedia } from "@/content/creative/mediaCatalog";

/**
 * Digital contact sheet displaying ONLY approved creative assets (transparently
 * badged as editorial illustration where applicable) plus verified photography
 * subjects and equipment. Extensible for owner-approved photography in V2.28.
 */
export default function PhotoGallery({ lang, copy, photographyProfile }) {
  const items = getApprovedCreativeMedia(lang);
  const [selectedItem, setSelectedItem] = useState(null);
  const triggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!selectedItem) return undefined;
    closeBtnRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        setSelectedItem(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [selectedItem]);

  return (
    <div className="cr-contact-sheet">
      <div className="cr-contact-sheet-copy">
        <h3 className="cr-sub-heading">{copy.heading}</h3>
        <p className="cr-body-text">{photographyProfile.summary}</p>
        <p className="cr-honesty-note">{copy.lead}</p>

        <dl className="cr-meta-list">
          <div>
            <dt className="tabular-nums-mono">{copy.interestsLabel}</dt>
            <dd>{photographyProfile.genres.join(" · ")}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{copy.gearLabel}</dt>
            <dd>{photographyProfile.tools.join(" · ")}</dd>
          </div>
        </dl>
      </div>

      <div className="cr-media-grid">
        {items.map((item) => (
          <figure key={item.id} className="cr-media-card">
            <div className="cr-media-thumb-wrap">
              <img
                src={item.thumbnail}
                width={item.width}
                height={item.height}
                loading="lazy"
                alt={item.alt}
                className="cr-media-thumb"
              />
              <span className="cr-media-badge tabular-nums-mono">
                {item.type === "illustration" ? copy.illustrationBadge : item.aspectRatio}
              </span>
              <button
                type="button"
                className="cr-media-expand"
                aria-label={`${copy.openLightbox}: ${item.title}`}
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setSelectedItem(item);
                }}
              >
                <Maximize2 size={15} aria-hidden="true" />
                <span>{copy.openLightbox}</span>
              </button>
            </div>
            <figcaption className="cr-media-caption">
              <div className="cr-media-meta tabular-nums-mono">
                <span>{item.aspectRatio}</span>
                <span>{item.year}</span>
              </div>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
              <span className="cr-media-credit">{item.credit}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {selectedItem && (
        <div
          className="cr-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cr-lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
        >
          <div className="cr-lightbox-dialog">
            <div className="cr-lightbox-bar">
              <div>
                <h4 id="cr-lightbox-title">{selectedItem.title}</h4>
                <p className="cr-lightbox-credit">{selectedItem.credit}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="cr-icon-btn"
                aria-label={copy.closeLightbox}
                onClick={() => setSelectedItem(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <img
              src={selectedItem.src}
              width={selectedItem.width}
              height={selectedItem.height}
              alt={selectedItem.alt}
              className="cr-lightbox-img"
            />
            <p className="cr-lightbox-desc">{selectedItem.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
