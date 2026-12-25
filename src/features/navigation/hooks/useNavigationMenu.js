import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

/**
 * Coordinates all interactive navigation panels ("explore" | "theme" | "mobile")
 * under one single mutually-exclusive disclosure state so panels never overlap
 * and never register competing document-level listeners.
 *
 * Also drives scroll-aware header elevation via a top IntersectionObserver
 * sentinel (zero per-pixel scroll listeners or React updates).
 */
export function useNavigationMenu() {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.search}`;

  const [panelState, setPanelState] = useState({ routeKey: null, panel: null });
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef(null);
  const sentinelRef = useRef(null);
  const exploreTriggerRef = useRef(null);
  const mobileTriggerRef = useRef(null);

  const activePanel =
    panelState.routeKey === routeKey ? panelState.panel : null;

  const exploreOpen = activePanel === "explore";
  const themeOpen = activePanel === "theme";
  const mobileOpen = activePanel === "mobile";

  const setActivePanel = useCallback(
    (nextPanel) => {
      setPanelState((prev) => {
        const current = prev.routeKey === routeKey ? prev.panel : null;
        const resolved =
          typeof nextPanel === "function" ? nextPanel(current) : nextPanel;
        return { routeKey, panel: resolved };
      });
    },
    [routeKey]
  );

  const closeAll = useCallback(
    ({ restoreFocusTo = null } = {}) => {
      setPanelState({ routeKey, panel: null });
      if (restoreFocusTo === "explore") {
        exploreTriggerRef.current?.focus({ preventScroll: true });
      } else if (restoreFocusTo === "mobile") {
        mobileTriggerRef.current?.focus({ preventScroll: true });
      }
    },
    [routeKey]
  );

  const toggleExplore = useCallback(() => {
    setActivePanel((current) => (current === "explore" ? null : "explore"));
  }, [setActivePanel]);

  const setThemeOpen = useCallback(
    (nextOpen) => {
      setActivePanel((current) => {
        const wantOpen =
          typeof nextOpen === "function" ? nextOpen(current === "theme") : nextOpen;
        if (wantOpen) return "theme";
        return current === "theme" ? null : current;
      });
    },
    [setActivePanel]
  );

  const toggleMobile = useCallback(() => {
    setActivePanel((current) => (current === "mobile" ? null : "mobile"));
  }, [setActivePanel]);

  // Top sentinel IntersectionObserver for scroll-aware header surface separation.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Single unified outside-click & Escape coordinator for desktop disclosure panels.
  useEffect(() => {
    if (!exploreOpen && !themeOpen) return undefined;

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setPanelState({ routeKey, panel: null });
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (exploreOpen) {
          closeAll({ restoreFocusTo: "explore" });
        } else {
          setPanelState({ routeKey, panel: null });
        }
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [exploreOpen, themeOpen, routeKey, closeAll]);

  // Close mobile menu cleanly if viewport expands into desktop layout.
  useEffect(() => {
    if (!mobileOpen || typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(min-width: 900px)");
    const handleChange = (event) => {
      if (event.matches) {
        setPanelState({ routeKey, panel: null });
      }
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [mobileOpen, routeKey]);

  return {
    headerRef,
    sentinelRef,
    exploreTriggerRef,
    mobileTriggerRef,
    isScrolled,
    activePanel,
    exploreOpen,
    themeOpen,
    mobileOpen,
    closeAll,
    toggleExplore,
    setThemeOpen,
    toggleMobile,
  };
}
