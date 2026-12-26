import { createContext, useContext } from "react";
import { Link as RouterLink, NavLink as RouterNavLink, useLocation } from "react-router";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";

import { canSnapshot } from "./snapshotSupport";

// One preference subscription for the entire shell. React Router owns the
// snapshot lifecycle, including lazy routes and interrupted navigations.
const MotionContext = createContext(false);

export function MotionProvider({ children }) {
  const reduced = useMotionPreference();
  const enabled = !reduced && canSnapshot;
  return <MotionContext.Provider value={enabled}>{children}</MotionContext.Provider>;
}

function usePageTransition(to) {
  const enabled = useContext(MotionContext);
  const { pathname } = useLocation();
  const target = typeof to === "string" ? to.split(/[?#]/, 1)[0] : to?.pathname;
  return enabled && !!target && target !== pathname;
}

export function Link(props) {
  const transition = usePageTransition(props.to);
  return <RouterLink {...props} viewTransition={transition} />;
}

export function NavLink(props) {
  const transition = usePageTransition(props.to);
  return <RouterNavLink {...props} viewTransition={transition} />;
}
