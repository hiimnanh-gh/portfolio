import { ROUTES, isDevelopmentPath } from "./routePaths";

/**
 * Single canonical navigation configuration shared across Navbar, ExploreMenu,
 * MobileNavigation, HomePage and SiteFooter.
 * Keeps discipline IDs, route paths and order centralized without app-layer coupling.
 */

export const EXPLORE_NAV_ITEMS = [
  { key: "development", discipline: "coding", to: ROUTES.development, index: "01" },
  { key: "robotics", discipline: "robotics", to: ROUTES.robotics, index: "02" },
  { key: "embedded", discipline: "embedded", to: ROUTES.embedded, index: "03" },
  { key: "teaching", discipline: "teaching", to: ROUTES.teaching, index: "04" },
  { key: "creative", discipline: "creative", to: ROUTES.creative, index: "05" },
];

export const PRIMARY_NAV_ITEMS = [
  { key: "about", to: ROUTES.about, index: "01" },
  { key: "explore", isExplore: true, index: "02" },
  { key: "contact", to: ROUTES.contact, index: "03" },
];

export const FOOTER_NAV_ITEMS = [
  { key: "home", to: ROUTES.home, isDiscipline: false },
  { key: "about", to: ROUTES.about, isDiscipline: false },
  { key: "development", to: ROUTES.development, isDiscipline: true },
  { key: "robotics", to: ROUTES.robotics, isDiscipline: true },
  { key: "embedded", to: ROUTES.embedded, isDiscipline: true },
  { key: "teaching", to: ROUTES.teaching, isDiscipline: true },
  { key: "creative", to: ROUTES.creative, isDiscipline: true },
  { key: "contact", to: ROUTES.contact, isDiscipline: false },
];

export function getActiveExploreKey(pathname) {
  if (isDevelopmentPath(pathname)) return "development";
  const matched = EXPLORE_NAV_ITEMS.find(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`)
  );
  return matched ? matched.key : null;
}
