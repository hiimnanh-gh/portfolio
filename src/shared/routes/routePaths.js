import { generatePath } from "react-router";

export const ROUTES = {
  home: "/",
  about: "/about",
  development: "/development",
  robotics: "/robotics",
  embedded: "/embedded",
  teaching: "/teaching",
  creative: "/creative",
  contact: "/contact",
  project: "/projects/:slug",
};

export const LEGACY_HASH_ROUTES = {
  "#hero": ROUTES.home,
  "#works": ROUTES.development,
  "#teaching": ROUTES.teaching,
  "#capabilities": ROUTES.development,
  "#contact": ROUTES.contact,
  "#sensor-lab": ROUTES.robotics,
};

export const LEGACY_HASH_SCROLL_TARGETS = Object.freeze({
  "#works": "works",
  "#capabilities": "capabilities",
});

export const PROJECT_CATALOGUE_STATE = Object.freeze({
  scrollTarget: "works",
});

export const EXPLORE_ROUTE_PATHS = [
  ROUTES.development,
  ROUTES.robotics,
  ROUTES.embedded,
  ROUTES.teaching,
  ROUTES.creative,
];

/**
 * Generates a canonical project detail URL using React Router's generatePath.
 */
export function getProjectPath(slug) {
  const safeSlug = String(slug ?? "").trim();
  if (!safeSlug) return ROUTES.development;
  return generatePath(ROUTES.project, { slug: safeSlug });
}

export function isDevelopmentPath(pathname) {
  return (
    pathname === ROUTES.development ||
    pathname.startsWith(`${ROUTES.development}/`) ||
    pathname.startsWith("/projects/")
  );
}

export function isExplorePath(pathname) {
  return (
    isDevelopmentPath(pathname) ||
    EXPLORE_ROUTE_PATHS.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    )
  );
}
