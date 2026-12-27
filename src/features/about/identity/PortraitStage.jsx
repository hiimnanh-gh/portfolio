import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";

/**
 * Signature Portrait Stage for `/about` Hero.
 * - When owner-approved portraits exist in `APPROVED_PORTRAITS`, renders a refined
 *   editorial portrait sequence with natural focal framing, keyboard/button switching,
 *   and gentle fine-pointer tilt (disabled on touch and reduced motion).
 * - When no approved portraits are available yet, renders an intentional original
 *   NA Personal Monograph & Hanoi twilight skyline plate (zero empty placeholders,
 *   zero stock faces, zero fabricated portraits).
 */
export default function PortraitStage({ portraits, copy, fullName, nickname }) {
  const frameRef = useRef(null);
  const { reducedMotion, simplified } = useAdaptiveMotion();
  const [index, setIndex] = useState(0);

  const hasPhotos = Array.isArray(portraits) && portraits.length > 0;
  const safeIndex = hasPhotos ? Math.min(index, portraits.length - 1) : 0;
  const activePhoto = hasPhotos ? portraits[safeIndex] : null;

  function step(delta) {
    if (!hasPhotos || portraits.length <= 1) return;
    setIndex((prev) => (prev + delta + portraits.length) % portraits.length);
  }

  function handlePointerMove(e) {
    if (reducedMotion || simplified || e.pointerType === "touch") return;
    const node = frameRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    node.style.setProperty("--ab-rx", `${rx.toFixed(2)}deg`);
    node.style.setProperty("--ab-ry", `${ry.toFixed(2)}deg`);
  }

  function handlePointerLeave() {
    const node = frameRef.current;
    if (!node) return;
    node.style.setProperty("--ab-rx", "0deg");
    node.style.setProperty("--ab-ry", "0deg");
  }

  if (hasPhotos && activePhoto) {
    return (
      <figure
        ref={frameRef}
        className="ab-portrait-card ab-portrait-card--photo"
        style={{ "--ab-rx": "0deg", "--ab-ry": "0deg" }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="ab-portrait-frame">
          <picture>
            {activePhoto.sources?.map((src) => (
              <source
                key={`${activePhoto.id}-${src.type}`}
                srcSet={src.srcSet}
                type={src.type}
                sizes={src.sizes || "(max-width: 900px) 100vw, 44vw"}
              />
            ))}
            <img
              src={activePhoto.src}
              width={activePhoto.width}
              height={activePhoto.height}
              fetchPriority="high"
              alt={activePhoto.alt}
              className="ab-portrait-img"
              style={{ objectPosition: activePhoto.focalPoint || "50% 24%" }}
            />
          </picture>
        </div>

        <figcaption className="ab-portrait-caption">
          <p>{activePhoto.caption}</p>
          {portraits.length > 1 && (
            <div
              className="ab-portrait-nav"
              role="group"
              aria-label={copy.portraitNavAria}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  step(-1);
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  step(1);
                }
              }}
            >
              <span className="tabular-nums-mono ab-portrait-count">
                {String(safeIndex + 1).padStart(2, "0")} / {String(portraits.length).padStart(2, "0")}
              </span>
              <div className="ab-portrait-btns">
                <button
                  type="button"
                  className="ab-icon-btn"
                  aria-label={copy.portraitPrev}
                  onClick={() => step(-1)}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="ab-icon-btn"
                  aria-label={copy.portraitNext}
                  onClick={() => step(1)}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </figcaption>
      </figure>
    );
  }

  // Intentional Editorial Identity Monograph Plate (no fake face, no empty placeholder)
  return (
    <figure
      ref={frameRef}
      className="ab-portrait-card ab-portrait-card--monograph"
      style={{ "--ab-rx": "0deg", "--ab-ry": "0deg" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="ab-monograph-stage">
        <div className="ab-monograph-top tabular-nums-mono">
          <span>{copy.portraitFallbackLabel}</span>
          <span>21°01′N · 105°51′E</span>
        </div>

        {/* Original geometric NA Monograph & Hanoi Dusk Horizon Artwork */}
        <svg
          viewBox="0 0 480 340"
          className="ab-monograph-svg"
          role="img"
          aria-label={`${fullName} — ${copy.portraitFallbackLabel}`}
        >
          <defs>
            <linearGradient id="ab-mono-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b132b" />
              <stop offset="56%" stopColor="#3c1f3c" />
              <stop offset="100%" stopColor="#7a3346" />
            </linearGradient>
            <radialGradient id="ab-mono-glow" cx="72%" cy="32%" r="54%">
              <stop offset="0%" stopColor="#ffbe89" stopOpacity="0.46" />
              <stop offset="52%" stopColor="#ff5c82" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1b132b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ab-mono-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#65314d" />
              <stop offset="100%" stopColor="#151020" />
            </linearGradient>
          </defs>

          <rect width="480" height="340" rx="10" fill="url(#ab-mono-sky)" />
          <rect width="480" height="340" rx="10" fill="url(#ab-mono-glow)" />

          {/* Editorial precision framing grid & golden compass arcs */}
          <g stroke="#fff2e6" strokeOpacity="0.12" fill="none">
            <line x1="24" y1="54" x2="456" y2="54" />
            <line x1="24" y1="226" x2="456" y2="226" />
            <line x1="160" y1="24" x2="160" y2="316" />
            <line x1="320" y1="24" x2="320" y2="316" />
            <circle cx="340" cy="118" r="64" strokeDasharray="3 5" />
            <circle cx="340" cy="118" r="96" strokeOpacity="0.07" />
          </g>

          {/* Subtle warm dusk sun */}
          <circle cx="340" cy="118" r="36" fill="#ffd4a3" opacity="0.88" />

          {/* Architectural NA Geometric Signature Mark */}
          <g transform="translate(56, 76)" fill="none" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 98 V10 L62 98 V10" stroke="#fff4ea" />
            <path d="M84 98 L118 10 L152 98" stroke="#ff6c92" />
            <path d="M96 68 H140" stroke="#35e5f5" strokeWidth="2.4" />
            <circle cx="62" cy="98" r="4" fill="#35e5f5" stroke="none" />
            <circle cx="118" cy="10" r="4" fill="#ffbe89" stroke="none" />
          </g>

          {/* Five disciplines subtle harmonic dots */}
          <g transform="translate(56, 196)">
            <circle cx="6" cy="0" r="4" fill="#35e5f5" />
            <circle cx="24" cy="0" r="4" fill="#ff8a4c" />
            <circle cx="42" cy="0" r="4" fill="#34d399" />
            <circle cx="60" cy="0" r="4" fill="#818cf8" />
            <circle cx="78" cy="0" r="4" fill="#ff5c82" />
          </g>

          {/* Stylized Hanoi skyline & Turtle Tower silhouette */}
          <path
            d="M0 226 H480 V340 H0 Z"
            fill="url(#ab-mono-water)"
          />
          <path
            d="M0 226 L0 202 L44 202 L44 188 L82 188 L82 206 L136 206 L136 196 L184 196 L184 210 L264 210 L264 192 L294 192 L294 214 L388 214 L388 184 L434 184 L434 204 L480 204 L480 226 Z"
            fill="#191125"
            opacity="0.72"
          />
          {/* Miniature Turtle Tower on islet */}
          <g transform="translate(340, 228)" fill="#150e20">
            <ellipse cx="0" cy="2" rx="44" ry="7" />
            <rect x="-24" y="-14" width="48" height="14" />
            <rect x="-17" y="-26" width="34" height="12" />
            <rect x="-10" y="-36" width="20" height="10" />
            <path d="M-15 -36 Q0 -48 15 -36 Z" />
          </g>
          {/* Soft golden water shimmer */}
          <g stroke="#ffbe89" strokeOpacity="0.45" strokeLinecap="round">
            <line x1="306" y1="244" x2="374" y2="244" strokeWidth="2" />
            <line x1="316" y1="256" x2="364" y2="256" strokeWidth="1.6" />
            <line x1="322" y1="268" x2="356" y2="268" strokeWidth="1.2" />
            <line x1="56" y1="252" x2="128" y2="252" strokeOpacity="0.22" strokeWidth="1.2" />
            <line x1="172" y1="274" x2="246" y2="274" strokeOpacity="0.22" strokeWidth="1.2" />
          </g>

          <text
            x="24"
            y="316"
            fill="#fff2e6"
            fillOpacity="0.82"
            fontSize="12"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
          >
            {fullName.toUpperCase()} · {nickname.toUpperCase()}
          </text>
        </svg>

        <dl className="ab-monograph-meta">
          <div>
            <dt className="tabular-nums-mono">{copy.identityCard.originLabel}</dt>
            <dd>{copy.identityCard.originValue}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{copy.identityCard.focusLabel}</dt>
            <dd>{copy.identityCard.focusValue}</dd>
          </div>
          <div>
            <dt className="tabular-nums-mono">{copy.identityCard.exploringLabel}</dt>
            <dd>{copy.identityCard.exploringValue}</dd>
          </div>
        </dl>
      </div>

      <figcaption className="ab-portrait-caption">
        <p>{copy.portraitFallbackCaption}</p>
      </figcaption>
    </figure>
  );
}
