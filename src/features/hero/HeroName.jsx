import { useEffect, useMemo, useRef } from "react";

const FINE_POINTER_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Safely splits a word into user-perceived Vietnamese/Latin graphemes so
 * combining diacritics (ê, ễ, ế, ệ, ữ...) are never broken apart.
 */
function segmentGraphemes(text, lang) {
  const input = String(text ?? "");
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    try {
      const segmenter = new Intl.Segmenter(lang || "vi", { granularity: "grapheme" });
      return Array.from(segmenter.segment(input), (entry) => entry.segment);
    } catch {
      // Fallback below
    }
  }
  return Array.from(input);
}

/**
 * Signature Homepage Display Name ("Nguyên Anh.")
 *
 * - Semantic single <h1> preserving text selection and screen-reader fidelity
 * - Grapheme-safe staggered masked entrance that plays once per homepage mount
 *   and never replays on language, theme, world hover, resize or tab visibility
 * - Fine-pointer localized cyan/rose circuit trace scan with RAF-interpolated
 *   CSS custom properties (zero React setState on pointermove)
 */
export default function HeroName({
  firstWord,
  secondWord,
  fullName,
  lang,
  reducedMotion,
}) {
  const headingRef = useRef(null);
  const lineRefs = useRef([null, null]);

  const lines = useMemo(
    () => [
      { word: firstWord, graphemes: segmentGraphemes(firstWord, lang), isLast: false, baseDelay: 100 },
      { word: secondWord, graphemes: segmentGraphemes(secondWord, lang), isLast: true, baseDelay: 290 },
    ],
    [firstWord, secondWord, lang]
  );

  // Smooth RAF-interpolated localized pointer scan (only on fine pointers, zero React state)
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || reducedMotion || typeof window === "undefined") return undefined;

    const media = window.matchMedia(FINE_POINTER_QUERY);
    let activeLine = null;
    let targetX = 0;
    let currentX = 0;
    let activeTarget = 0;
    let activeCurrent = 0;
    let rafId = 0;

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function clearLine(line) {
      if (!line) return;
      line.dataset.scanning = "false";
      line.style.setProperty("--scan-active", "0");
    }

    function step() {
      rafId = 0;
      if (!activeLine || !activeLine.isConnected || document.hidden || !media.matches) {
        clearLine(activeLine);
        activeLine = null;
        return;
      }

      currentX += (targetX - currentX) * 0.22;
      activeCurrent += (activeTarget - activeCurrent) * 0.22;

      activeLine.style.setProperty("--scan-x", `${currentX.toFixed(1)}px`);
      activeLine.style.setProperty("--scan-active", activeCurrent.toFixed(3));

      const xSettled = Math.abs(targetX - currentX) < 0.35;
      const aSettled = Math.abs(activeTarget - activeCurrent) < 0.01;

      if (!xSettled || !aSettled) {
        rafId = requestAnimationFrame(step);
      } else if (activeTarget === 0) {
        activeLine.dataset.scanning = "false";
        activeLine.style.setProperty("--scan-active", "0");
        activeLine = null;
      }
    }

    function onMove(event) {
      if (!media.matches || event.pointerType === "touch") return;
      const line = event.target.closest(".hero-name-line");
      if (!line) return;
      const rect = line.getBoundingClientRect();
      if (!rect.width) return;

      const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
      if (activeLine && activeLine !== line) {
        clearLine(activeLine);
        currentX = x;
        activeCurrent = 0;
      }
      if (!activeLine) {
        currentX = x;
      }
      activeLine = line;
      targetX = x;
      activeTarget = 1;
      line.dataset.scanning = "true";
      if (!rafId) rafId = requestAnimationFrame(step);
    }

    function onLeave() {
      activeTarget = 0;
      if (activeLine && !rafId) {
        rafId = requestAnimationFrame(step);
      }
    }

    function onVisibility() {
      if (document.hidden) {
        stopLoop();
        clearLine(activeLine);
        activeLine = null;
      }
    }

    function onMediaChange() {
      if (!media.matches) {
        stopLoop();
        clearLine(activeLine);
        activeLine = null;
      }
    }

    heading.addEventListener("pointermove", onMove);
    heading.addEventListener("pointerleave", onLeave);
    heading.addEventListener("pointercancel", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", onMediaChange);

    return () => {
      stopLoop();
      clearLine(activeLine);
      heading.removeEventListener("pointermove", onMove);
      heading.removeEventListener("pointerleave", onLeave);
      heading.removeEventListener("pointercancel", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", onMediaChange);
    };
  }, [reducedMotion]);

  return (
    <h1
      ref={headingRef}
      id="hero-heading"
      aria-label={fullName}
      className="hero-name"
    >
      {lines.map((line, lineIdx) => (
        <span
          key={lineIdx}
          ref={(node) => {
            lineRefs.current[lineIdx] = node;
          }}
          className="hero-name-line"
          data-text={line.word}
          data-scanning="false"
        >
          {/* Real selectable semantic word with grapheme-safe masked rise */}
          <span className="hero-name-word">
            {line.graphemes.map((char, charIdx) => (
              <span key={charIdx} className="hero-glyph-mask">
                <span
                  className="hero-glyph"
                  style={{ "--g-delay": `${line.baseDelay + charIdx * 42}ms` }}
                >
                  {char}
                </span>
              </span>
            ))}
            {!line.isLast && <span className="sr-only"> </span>}
            {line.isLast && (
              <span className="hero-name-dot-wrap" aria-hidden="true">
                <i className="hero-name-dot" />
                <span className="hero-name-dot-tick" />
              </span>
            )}
          </span>

          {/* Brief technical outline trace resolved during initial entrance */}
          <span
            className="hero-name-outline"
            aria-hidden="true"
            data-text={line.word}
            style={{ "--w-delay": `${line.baseDelay - 40}ms` }}
          />

          {/* Fine-pointer localized cyan/rose circuit aperture & laser reticle */}
          <span className="hero-name-scan" aria-hidden="true" data-text={line.word} />
          <span className="hero-name-beam" aria-hidden="true" />
        </span>
      ))}
    </h1>
  );
}
