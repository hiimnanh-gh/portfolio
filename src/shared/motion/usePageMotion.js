import { useLayoutEffect, useRef } from "react";
import { canSnapshot } from "./snapshotSupport";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";

// Only animate editorial blocks. Simulation canvases, sticky stacks and
// elements with their own reveal logic keep their independent lifecycles.
const blocks = [
  ".home-editorial > section", ".arm-context", ".home-lab > header",
  ".home-details", ".class-profile", ".class-next", ".art-spread",
  ".journey-heading", ".person-section", ".project-pagination",
  ".project-layout-content > article > section", ".footer-explore",
].join(",");

export function usePageMotion(shellRef, curtainRef, pathname, historyAction) {
  const previous = useRef(pathname);
  const reduced = useMotionPreference();

  useLayoutEffect(() => {
    const changed = previous.current !== pathname;
    previous.current = pathname;
    const shell = shellRef.current;
    if (reduced || !shell || !Element.prototype.animate) return;
    const playing = new Set();

    function enter(element, distance, duration) {
      const animation = element.animate([
        { opacity: .55, translate: `0 ${distance}px` },
        { opacity: 1, translate: "0 0" },
      ], { duration, easing: "cubic-bezier(.16,1,.3,1)" });
      playing.add(animation);
      animation.onfinish = () => playing.delete(animation);
    }

    // No hidden start state. A delayed observer or missing API never hides text.
    if (changed && !canSnapshot && !document.hidden && curtainRef.current) {
      const reverse = historyAction === "POP";
      const curtain = curtainRef.current.animate([
        { transform: "translateX(0)", opacity: 1 },
        { transform: reverse ? "translateX(-100%)" : "translateX(100%)", opacity: .8 },
      ], { duration: reverse ? 320 : 420, easing: "cubic-bezier(.6,0,.2,1)" });
      playing.add(curtain);
      curtain.onfinish = () => playing.delete(curtain);
    }

    if (!window.IntersectionObserver) return () => playing.forEach(a => a.cancel());
    const pending = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          if (entry.boundingClientRect.top >= window.innerHeight) pending.add(entry.target);
          continue;
        }
        observer.unobserve(entry.target);
        if (pending.delete(entry.target) && !document.hidden &&
            !entry.target.contains(document.activeElement) && entry.boundingClientRect.top > 0) {
          enter(entry.target, 16, 460);
        }
      }
    });
    shell.querySelectorAll(blocks).forEach(node => observer.observe(node));

    return () => {
      observer.disconnect();
      playing.forEach(animation => animation.cancel());
    };
  }, [pathname, reduced, shellRef, curtainRef, historyAction]);
}
