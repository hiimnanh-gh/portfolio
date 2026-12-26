import { useViewTransitionState } from "react-router";
import { getProjectPath } from "@/app/routes/routePaths";
import { getPendingTransition } from "./transitionConfig";
import { canSnapshot } from "./snapshotSupport";
import { useMotionPreference } from "@/shared/hooks/useMotionPreference";

function sanitizeSlugToken(slug) {
  return String(slug || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");
}

/**
 * Coordinates unique, collision-free `view-transition-name` assignment for
 * shared project artwork across Homepage, Development Showcase, Development
 * Archive, Case Study Hero and Next Project navigation.
 *
 * Pure during render (zero ref reads) and guaranteed duplicate-free:
 * - Active ONLY during an in-flight native View Transition matching `slug`.
 * - Deduplicates desktop/mobile and showcase/archive instances via exact
 *   `originKey` matching against the clicked link's registered intent.
 */
export function useSharedProjectTransition(
  slug,
  { role = "source", originKey = null, enabled = true } = {}
) {
  const reduced = useMotionPreference();
  const projectPath = getProjectPath(slug);
  const isTransitioningProject = useViewTransitionState(projectPath);

  if (!enabled || reduced || !canSnapshot || !slug || !isTransitioningProject) {
    return undefined;
  }

  const pending = getPendingTransition();
  const token = sanitizeSlugToken(slug);
  if (!token) return undefined;

  if (role === "destination") {
    // Only claim destination hero plate when this project is the target (or returning subject),
    // never when navigating away from project A to project B where NextProjectBand owns B.
    if (pending.projectSlug && pending.projectSlug !== slug) {
      return undefined;
    }
    return { viewTransitionName: `project-art-${token}` };
  }

  // Source side: require exact originKey match so at most ONE visible plate on
  // the current page receives `project-art-<slug>` during snapshot capture.
  if (!originKey || pending.originKey !== originKey) {
    return undefined;
  }

  return { viewTransitionName: `project-art-${token}` };
}
