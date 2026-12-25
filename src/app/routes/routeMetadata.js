import { matchPath } from "react-router";
import {
  IDENTITY,
  getLocale,
  getProjectBySlug,
  localizeProject,
  normalizeLang,
} from "@/content";
import { ROUTES } from "./routePaths";

const SITE_ORIGIN = IDENTITY.siteUrl.replace(/\/+$/, "");

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

function buildCanonicalUrl(pathname) {
  const normalized = normalizePathname(pathname);
  return normalized === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized}`;
}

export function resolveRouteMetadata({ pathname, lang = "vi" }) {
  const code = normalizeLang(lang);
  const meta = getLocale(code).pages.meta;
  const normalized = normalizePathname(pathname);

  if (normalized === ROUTES.home) {
    return {
      title: meta.homeTitle,
      description: meta.homeDescription,
      canonicalUrl: buildCanonicalUrl(ROUTES.home),
      isNotFound: false,
    };
  }

  const staticRouteMap = {
    [ROUTES.about]: {
      title: meta.aboutTitle,
      description: meta.aboutDescription,
    },
    [ROUTES.development]: {
      title: meta.developmentTitle,
      description: meta.developmentDescription,
    },
    [ROUTES.robotics]: {
      title: meta.roboticsTitle,
      description: meta.roboticsDescription,
    },
    [ROUTES.embedded]: {
      title: meta.embeddedTitle,
      description: meta.embeddedDescription,
    },
    [ROUTES.teaching]: {
      title: meta.teachingTitle,
      description: meta.teachingDescription,
    },
    [ROUTES.creative]: {
      title: meta.creativeTitle,
      description: meta.creativeDescription,
    },
    [ROUTES.contact]: {
      title: meta.contactTitle,
      description: meta.contactDescription,
    },
  };

  if (staticRouteMap[normalized]) {
    return {
      ...staticRouteMap[normalized],
      canonicalUrl: buildCanonicalUrl(normalized),
      isNotFound: false,
    };
  }

  const projectMatch = matchPath(ROUTES.project, normalized);
  if (projectMatch?.params?.slug) {
    const rawProject = getProjectBySlug(projectMatch.params.slug);
    if (rawProject) {
      const project = localizeProject(rawProject, code);
      return {
        title: `${project.title} — ${meta.titleSuffix}`,
        description: project.summary,
        canonicalUrl: buildCanonicalUrl(normalized),
        isNotFound: false,
      };
    }
    return {
      title: meta.projectNotFoundTitle,
      description: meta.projectNotFoundDescription,
      canonicalUrl: buildCanonicalUrl(normalized),
      isNotFound: true,
    };
  }

  return {
    title: meta.notFoundTitle,
    description: meta.notFoundDescription,
    canonicalUrl: buildCanonicalUrl(normalized),
    isNotFound: true,
  };
}

export function applyDocumentMetadata({ title, description, canonicalUrl, lang }) {
  if (typeof document === "undefined") return;

  if (title) {
    document.title = title;
  }
  if (lang) {
    document.documentElement.lang = normalizeLang(lang);
  }

  // Ensure strictly one <meta name="description"> tag exists.
  const descNodes = Array.from(
    document.head.querySelectorAll('meta[name="description"]')
  );
  let descNode = descNodes[0];
  if (!descNode) {
    descNode = document.createElement("meta");
    descNode.setAttribute("name", "description");
    document.head.appendChild(descNode);
  }
  descNode.setAttribute("content", description ?? "");
  for (let i = 1; i < descNodes.length; i += 1) {
    descNodes[i].remove();
  }

  // Ensure strictly one <link rel="canonical"> tag exists.
  const canonicalNodes = Array.from(
    document.head.querySelectorAll('link[rel="canonical"]')
  );
  let canonicalNode = canonicalNodes[0];
  if (!canonicalNode) {
    canonicalNode = document.createElement("link");
    canonicalNode.setAttribute("rel", "canonical");
    document.head.appendChild(canonicalNode);
  }
  canonicalNode.setAttribute("href", canonicalUrl ?? `${SITE_ORIGIN}/`);
  for (let i = 1; i < canonicalNodes.length; i += 1) {
    canonicalNodes[i].remove();
  }
}
