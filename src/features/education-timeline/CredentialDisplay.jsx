import { memo, useEffect, useRef } from "react";
import BandScoreInstrument from "./BandScoreInstrument";

const FINE_MOTION_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function extractBandScore(item) {
  const match = String(item?.title || "").match(/(\d+(?:\.\d+)?)/);
  return match ? parseFloat(match[1]) : 6.0;
}

export default memo(function CredentialDisplay({
  vi,
  item,
  revealed,
  reducedMotion,
  active,
  onActivate,
}) {
  const cardRef = useRef(null);

  // Restrained 3D perspective tilt (max +/-3.5 deg) & narrow moving specular sheen on fine pointer
  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof window === "undefined") return undefined;

    const media = window.matchMedia(FINE_MOTION_QUERY);
    let raf = 0;
    let pointerEvent = null;

    function apply() {
      raf = 0;
      if (!pointerEvent || !media.matches) return;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = (pointerEvent.clientX - rect.left) / rect.width;
      const ry = (pointerEvent.clientY - rect.top) / rect.height;
      const nx = Math.max(-1, Math.min(1, (rx - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (ry - 0.5) * 2));

      node.dataset.tilting = "true";
      node.style.setProperty("--cred-rx", `${(-ny * 3.4).toFixed(2)}deg`);
      node.style.setProperty("--cred-ry", `${(nx * 3.4).toFixed(2)}deg`);
      node.style.setProperty("--sheen-x", `${(rx * 100).toFixed(1)}%`);
      node.style.setProperty("--sheen-y", `${(ry * 100).toFixed(1)}%`);
    }

    function onMove(event) {
      if (!media.matches || event.pointerType === "touch") return;
      pointerEvent = event;
      if (!raf) raf = requestAnimationFrame(apply);
    }

    function reset() {
      cancelAnimationFrame(raf);
      raf = 0;
      pointerEvent = null;
      delete node.dataset.tilting;
      node.style.setProperty("--cred-rx", "0deg");
      node.style.setProperty("--cred-ry", "0deg");
    }

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);

    return () => {
      reset();
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
    };
  }, []);

  if (!item) return null;
  const bandScore = extractBandScore(item);

  return (
    <article
      ref={cardRef}
      className="credential-plate"
      data-active={active ? "true" : "false"}
      onPointerEnter={onActivate}
      onFocus={onActivate}
    >
      {/* Narrow specular light reflection & engraved registration corners */}
      <span className="credential-sheen" aria-hidden="true" />
      <div className="credential-corners" aria-hidden="true">
        <i /><i /><i /><i />
      </div>

      {/* Technical Archive Top Strip */}
      <div className="credential-plate-header tabular-nums-mono">
        <span className="credential-plate-org">{item.institution}</span>
        <span className="credential-plate-status">
          <span className="credential-status-dot" aria-hidden="true" />
          {item.period}
        </span>
      </div>

      {/* Main Editorial Document Composition */}
      <div className="credential-plate-grid">
        <div className="credential-plate-gauge">
          <BandScoreInstrument
            vi={vi}
            score={bandScore}
            revealed={revealed}
            reducedMotion={reducedMotion}
          />
        </div>

        <div className="credential-plate-info">
          <p className="credential-plate-index tabular-nums-mono" aria-hidden="true">
            {vi ? "CHỨNG CHỈ NGÔN NGỮ" : "LANGUAGE QUALIFICATION"}
          </p>

          <h4 className="credential-plate-title">{item.title}</h4>

          <p className="credential-plate-desc">{item.description}</p>

          {Array.isArray(item.tags) && item.tags.length > 0 && (
            <ul className="credential-tag-list tabular-nums-mono">
              {item.tags.map((tag) => (
                <li key={tag}>
                  <span className="credential-tag-dot" aria-hidden="true" />
                  <span>{tag}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
});
