import { useLayoutEffect, useRef } from "react";
import { canSnapshot } from "./snapshotSupport";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import {
  applyTransitionAttributes,
  getPendingTransition,
  resolveTransitionIntent,
  scheduleTransitionCleanup,
} from "./transitionConfig";

// Selective section reveal categories:
// - editorial: calm vertical settle for prose & narrative chapters
// - technical: crisp slight lift for engineering showcases & case study chapters
// - artwork: subtle scale+settle for illustrated spreads
// Never hides content at opacity: 0 before intersection; never replays upward.
const EDITORIAL_BLOCKS = [
  ".home-note",
  ".arm-context",
  ".home-details",
  ".class-profile",
  ".class-next",
  ".journey-heading",
  ".person-section",
  ".dev-ending",
  ".footer-explore",
].join(",");

const TECHNICAL_BLOCKS = [
  ".fp-section",
  ".sc-item",
  ".arc-section",
  ".cs-block",
  ".cs-next-nav",
  ".desk-letter",
].join(",");

const ARTWORK_BLOCKS = [
  ".art-spread",
  ".home-lab > header",
].join(",");

function getRevealPreset(element) {
  if (element.matches(ARTWORK_BLOCKS)) {
    return {
      keyframes: [
        { opacity: 0.62, transform: "translate3d(0, 14px, 0) scale(0.988)" },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
      ],
      duration: 500,
    };
  }
  if (element.matches(TECHNICAL_BLOCKS)) {
    return {
      keyframes: [
        { opacity: 0.68, transform: "translate3d(0, 14px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      duration: 420,
    };
  }
  return {
    keyframes: [
      { opacity: 0.6, transform: "translate3d(0, 16px, 0)" },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
    duration: 460,
  };
}

export function usePageMotion(shellRef, curtainRef, pathname, historyAction) {
  const previous = useRef(pathname);
  const reduced = useMotionPreference();

  useLayoutEffect(() => {
    const prevPath = previous.current;
    const changed = prevPath !== pathname;
    previous.current = pathname;

    const shell = shellRef.current;

    // Synchronize transition intent attributes for POP / programmatic navigations
    // and schedule generation-guarded cleanup after the native View Transition settles.
    if (changed) {
      const pending = getPendingTransition();
      const pendingMatches = pending.toPath === pathname && historyAction !== "POP";
      if (!pendingMatches) {
        const resolved = resolveTransitionIntent({
          fromPath: prevPath,
          toPath: pathname,
          historyAction,
        });
        applyTransitionAttributes(resolved.variant, resolved.tone);
      }

      scheduleTransitionCleanup(640);
    }

    if (reduced || !shell || !Element.prototype.animate) {
      return undefined;
    }

    const playing = new Set();

    function playReveal(element) {
      if (!element?.isConnected || typeof element.animate !== "function") return;
      const preset = getRevealPreset(element);
      const animation = element.animate(preset.keyframes, {
        duration: preset.duration,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      });
      playing.add(animation);
      const release = () => playing.delete(animation);
      animation.onfinish = release;
      animation.oncancel = release;
    }

    function cancelAll() {
      playing.forEach((animation) => {
        animation.onfinish = null;
        animation.oncancel = null;
        animation.cancel();
      });
      playing.clear();
    }

    // Fallback in-layout curtain ONLY when browser lacks native View Transitions API.
    if (changed && !canSnapshot && !document.hidden && curtainRef.current?.isConnected) {
      const neutral = historyAction === "POP";
      const curtain = curtainRef.current.animate(
        neutral
          ? [
              { opacity: 0.72, transform: "translate3d(0, 0, 0)" },
              { opacity: 0, transform: "translate3d(0, 0, 0)" },
            ]
          : [
              { transform: "translate3d(0, 0, 0)", opacity: 0.96 },
              { transform: "translate3d(100%, 0, 0)", opacity: 0.78 },
            ],
        {
          duration: neutral ? 260 : 380,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        }
      );
      playing.add(curtain);
      const release = () => playing.delete(curtain);
      curtain.onfinish = release;
      curtain.oncancel = release;
    }

    if (!window.IntersectionObserver) return cancelAll;

    const allSelector = `${EDITORIAL_BLOCKS},${TECHNICAL_BLOCKS},${ARTWORK_BLOCKS}`;
    const pendingNodes = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            if (entry.boundingClientRect.top >= window.innerHeight) {
              pendingNodes.add(entry.target);
            }
            continue;
          }
          observer.unobserve(entry.target);
          if (
            pendingNodes.delete(entry.target) &&
            !document.hidden &&
            !entry.target.contains(document.activeElement) &&
            entry.boundingClientRect.top > 0
          ) {
            playReveal(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
    );

    shell.querySelectorAll(allSelector).forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      cancelAll();
    };
  }, [pathname, reduced, shellRef, curtainRef, historyAction]);
}
