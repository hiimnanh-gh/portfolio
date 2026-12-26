import { createContext, useContext } from "react";
import { Link as RouterLink, NavLink as RouterNavLink, useLocation } from "react-router";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";
import { canSnapshot } from "./snapshotSupport";
import { normalizePathname, prepareRouteTransition } from "./transitionConfig";

// One preference subscription for the entire shell. React Router owns the
// snapshot lifecycle, including lazy routes and interrupted navigations.
const MotionContext = createContext(false);

export function MotionProvider({ children }) {
  const reduced = useMotionPreference();
  const enabled = !reduced && canSnapshot;
  return <MotionContext.Provider value={enabled}>{children}</MotionContext.Provider>;
}

function isModifiedClick(event) {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  );
}

function usePageTransition(to) {
  const enabled = useContext(MotionContext);
  const { pathname } = useLocation();
  const target = normalizePathname(to);
  return {
    pathname,
    target,
    transition: enabled && Boolean(target) && target !== pathname,
  };
}

export function Link({
  vtOrigin = null,
  vtProject = null,
  vtWorld = null,
  onClick,
  ...rest
}) {
  const { pathname, target, transition } = usePageTransition(rest.to);

  function handleClick(event) {
    onClick?.(event);
    if (!isModifiedClick(event) && target && target !== pathname) {
      prepareRouteTransition({
        fromPath: pathname,
        toPath: target,
        vtOrigin,
        vtProject,
        vtWorld,
      });
    }
  }

  return (
    <RouterLink
      {...rest}
      onClick={handleClick}
      viewTransition={transition}
    />
  );
}

export function NavLink({
  vtOrigin = null,
  vtProject = null,
  vtWorld = null,
  onClick,
  ...rest
}) {
  const { pathname, target, transition } = usePageTransition(rest.to);

  function handleClick(event) {
    onClick?.(event);
    if (!isModifiedClick(event) && target && target !== pathname) {
      prepareRouteTransition({
        fromPath: pathname,
        toPath: target,
        vtOrigin,
        vtProject,
        vtWorld,
      });
    }
  }

  return (
    <RouterNavLink
      {...rest}
      onClick={handleClick}
      viewTransition={transition}
    />
  );
}
