import { getActiveExploreKey } from "@/shared/routes/navigation";

const PROJECT_PREFIX = "/projects/";

const WORLD_TONE_MAP = {
  development: "development",
  robotics: "robotics",
  embedded: "embedded",
  teaching: "teaching",
  creative: "creative",
};

let pendingTransition = {
  variant: "editorial-fade",
  tone: "brand",
  projectSlug: null,
  originKey: null,
  fromPath: null,
  toPath: null,
  timestamp: 0,
};

let homeIntroCompleted = false;
let transitionSeq = 0;
let cleanupTimerId = null;

function cancelScheduledCleanup() {
  if (cleanupTimerId !== null && typeof window !== "undefined") {
    window.clearTimeout(cleanupTimerId);
    cleanupTimerId = null;
  }
}

export function scheduleTransitionCleanup(delayMs = 640) {
  if (typeof window === "undefined") return;
  cancelScheduledCleanup();
  const capturedSeq = transitionSeq;
  cleanupTimerId = window.setTimeout(() => {
    cleanupTimerId = null;
    if (capturedSeq !== transitionSeq) return;
    clearTransitionAttributes();
    resetPendingTransition();
  }, delayMs);
}

export function hasCompletedHomeIntro() {
  if (homeIntroCompleted) return true;
  if (pendingTransition.variant === "home-return") return true;
  try {
    return window.sessionStorage.getItem("na_home_intro") === "1";
  } catch {
    return false;
  }
}

export function markHomeIntroCompleted() {
  homeIntroCompleted = true;
  try {
    window.sessionStorage.setItem("na_home_intro", "1");
  } catch {
    // Ignore storage restrictions
  }
}

export function normalizePathname(to) {
  if (!to) return "";
  if (typeof to === "string") {
    return to.split(/[?#]/, 1)[0] || "/";
  }
  return to.pathname || "/";
}

export function getProjectSlugFromPath(pathname) {
  if (!pathname || !pathname.startsWith(PROJECT_PREFIX)) return null;
  const slug = pathname.slice(PROJECT_PREFIX.length).split("/", 1)[0];
  return slug || null;
}

/**
 * Classifies navigation intent cleanly into a bounded set of reusable
 * transition variants and discipline accents.
 *
 * Never assumes every browser POP navigation is backward; POP uses a neutral
 * restrained transition unless an explicit click prepared a directional intent.
 */
export function resolveTransitionIntent({
  fromPath = "/",
  toPath = "/",
  historyAction = "PUSH",
  vtOrigin = null,
  vtProject = null,
  vtWorld = null,
}) {
  const from = normalizePathname(fromPath);
  const to = normalizePathname(toPath);
  const fromSlug = getProjectSlugFromPath(from);
  const toSlug = getProjectSlugFromPath(to);
  const toWorld = vtWorld || getActiveExploreKey(to);

  if (historyAction === "POP") {
    const tone = WORLD_TONE_MAP[toWorld] ?? "brand";
    return {
      variant: "history-neutral",
      tone,
      projectSlug: toSlug || fromSlug,
      originKey: null,
    };
  }

  // Return to Homepage (via NA brand logo or nav)
  if (to === "/") {
    return {
      variant: "home-return",
      tone: "brand",
      projectSlug: fromSlug,
      originKey: vtOrigin || "brand-home",
    };
  }

  // Project-to-Project continuation (/projects/A -> /projects/B)
  if (fromSlug && toSlug && fromSlug !== toSlug) {
    return {
      variant: "project-next",
      tone: "development",
      projectSlug: vtProject || toSlug,
      originKey: vtOrigin || `case-next-${toSlug}`,
    };
  }

  // Homepage or Development -> Project Case Study expansion
  if (toSlug) {
    return {
      variant: "project-expand",
      tone: "development",
      projectSlug: vtProject || toSlug,
      originKey: vtOrigin || null,
    };
  }

  // Project Case Study -> Development Catalogue return
  if (fromSlug && to === "/development") {
    return {
      variant: "project-return",
      tone: "development",
      projectSlug: fromSlug,
      originKey: vtOrigin || "case-return",
    };
  }

  // Five Worlds discipline transitions (from Homepage, Explore menu or cross-links)
  if (toWorld && WORLD_TONE_MAP[toWorld]) {
    return {
      variant: `world-${toWorld}`,
      tone: WORLD_TONE_MAP[toWorld],
      projectSlug: null,
      originKey: vtOrigin || `world-${toWorld}`,
    };
  }

  // Personal editorial & correspondence chapters
  if (to === "/about") {
    return {
      variant: "about-editorial",
      tone: "brand",
      projectSlug: null,
      originKey: vtOrigin || "nav-about",
    };
  }

  if (to === "/contact") {
    return {
      variant: "contact-paper",
      tone: "brand",
      projectSlug: null,
      originKey: vtOrigin || "nav-contact",
    };
  }

  return {
    variant: "editorial-fade",
    tone: "brand",
    projectSlug: null,
    originKey: vtOrigin,
  };
}

export function applyTransitionAttributes(variant, tone) {
  if (typeof document === "undefined") return;
  cancelScheduledCleanup();
  transitionSeq += 1;
  const root = document.documentElement;
  if (variant) root.dataset.vtVariant = variant;
  else delete root.dataset.vtVariant;
  if (tone) root.dataset.vtTone = tone;
  else delete root.dataset.vtTone;
}

export function clearTransitionAttributes() {
  cancelScheduledCleanup();
  if (typeof document === "undefined") return;
  delete document.documentElement.dataset.vtVariant;
  delete document.documentElement.dataset.vtTone;
}

/**
 * Called synchronously inside MotionLinks click handlers right before
 * React Router invokes document.startViewTransition so the OLD snapshot
 * captures the exact intended variant, tone and single shared-element origin.
 */
export function prepareRouteTransition({
  fromPath,
  toPath,
  vtOrigin = null,
  vtProject = null,
  vtWorld = null,
}) {
  const intent = resolveTransitionIntent({
    fromPath,
    toPath,
    historyAction: "PUSH",
    vtOrigin,
    vtProject,
    vtWorld,
  });

  pendingTransition = {
    ...intent,
    fromPath: normalizePathname(fromPath),
    toPath: normalizePathname(toPath),
    timestamp: Date.now(),
  };

  applyTransitionAttributes(intent.variant, intent.tone);
  return pendingTransition;
}

export function getPendingTransition() {
  // Expire stale pending entries after 2.5s so an aborted click never leaks state
  if (pendingTransition.timestamp && Date.now() - pendingTransition.timestamp > 2500) {
    pendingTransition = {
      variant: "editorial-fade",
      tone: "brand",
      projectSlug: null,
      originKey: null,
      fromPath: null,
      toPath: null,
      timestamp: 0,
    };
  }
  return pendingTransition;
}

export function resetPendingTransition() {
  pendingTransition = {
    variant: "editorial-fade",
    tone: "brand",
    projectSlug: null,
    originKey: null,
    fromPath: null,
    toPath: null,
    timestamp: 0,
  };
}
