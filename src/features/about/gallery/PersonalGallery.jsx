import { useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import PersonalLightbox from "./PersonalLightbox";

/**
 * Asymmetric editorial gallery for owner-approved personal photography.
 * Intentionally renders `null` when no approved photographs are registered,
 * guaranteeing zero empty slots, zero broken images, and zero fake placeholders.
 */
export default function PersonalGallery({ items, copy }) {
  const [openIndex, setOpenIndex] = useState(null);
  const triggerRef = useRef(null);

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section
      id="personal-gallery"
      tabIndex={-1}
      className="ab-section ab-gallery-section"
      aria-labelledby="personal-gallery-heading"
      data-reveal="editorial"
    >
      <header className="ab-section-head">
        <div>
          <p className="ab-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="personal-gallery-heading" className="ab-section-title">
            {copy.heading}
          </h2>
          <p className="ab-section-lead">{copy.lead}</p>
        </div>
      </header>

      <div className="ab-gallery-grid">
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className="ab-gallery-item"
            data-orientation={item.orientation || "landscape"}
          >
            <button
              type="button"
              className="ab-gallery-trigger"
              aria-label={`${copy.openLabel}: ${item.caption}`}
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setOpenIndex(idx);
              }}
            >
              <picture>
                {item.sources?.map((src) => (
                  <source
                    key={`${item.id}-${src.type}`}
                    srcSet={src.srcSet}
                    type={src.type}
                    sizes={src.sizes || "(max-width: 768px) 100vw, 48vw"}
                  />
                ))}
                <img
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  alt={item.alt}
                  className="ab-gallery-img"
                  style={{ objectPosition: item.focalPoint || "50% 35%" }}
                />
              </picture>
              <span className="ab-gallery-open-icon" aria-hidden="true">
                <Maximize2 size={15} />
              </span>
            </button>
            <figcaption className="ab-gallery-caption">
              <span className="tabular-nums-mono">{String(idx + 1).padStart(2, "0")}</span>
              <span>{item.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {openIndex !== null && (
        <PersonalLightbox
          items={items}
          activeIndex={openIndex}
          onChangeIndex={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          copy={copy}
          returnFocusRef={triggerRef}
        />
      )}
    </section>
  );
}
