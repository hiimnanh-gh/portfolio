import { matchPath } from "react-router";
import {
  CONTACT,
  IDENTITY,
  getLocale,
  getProjectBySlug,
  localizeProject,
  normalizeLang,
} from "../../content/index.js";
import { ROUTES } from "../../shared/routes/routePaths.js";

const SITE_ORIGIN = IDENTITY.siteUrl.replace(/\/+$/, "");

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

function buildCanonicalUrl(pathname) {
  const normalized = normalizePathname(pathname);
  return normalized === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized}`;
}

function resolveProjectDiscipline(rawProject) {
  if (!rawProject || !Array.isArray(rawProject.categoryIds)) return "coding";
  if (
    rawProject.categoryIds.some(
      (id) => id === "iot" || id === "iot-embedded" || id === "embedded"
    )
  ) {
    return "embedded";
  }
  return "coding";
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
      discipline: "brand",
      isNotFound: false,
    };
  }

  const staticRouteMap = {
    [ROUTES.about]: {
      title: meta.aboutTitle,
      description: meta.aboutDescription,
      discipline: "brand",
    },
    [ROUTES.development]: {
      title: meta.developmentTitle,
      description: meta.developmentDescription,
      discipline: "coding",
    },
    [ROUTES.robotics]: {
      title: meta.roboticsTitle,
      description: meta.roboticsDescription,
      discipline: "robotics",
    },
    [ROUTES.embedded]: {
      title: meta.embeddedTitle,
      description: meta.embeddedDescription,
      discipline: "embedded",
    },
    [ROUTES.teaching]: {
      title: meta.teachingTitle,
      description: meta.teachingDescription,
      discipline: "teaching",
    },
    [ROUTES.creative]: {
      title: meta.creativeTitle,
      description: meta.creativeDescription,
      discipline: "creative",
    },
    [ROUTES.contact]: {
      title: meta.contactTitle,
      description: meta.contactDescription,
      discipline: "brand",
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
        discipline: resolveProjectDiscipline(rawProject),
        isNotFound: false,
      };
    }
    return {
      title: meta.projectNotFoundTitle,
      description: meta.projectNotFoundDescription,
      canonicalUrl: buildCanonicalUrl(normalized),
      discipline: "brand",
      isNotFound: true,
    };
  }

  return {
    title: meta.notFoundTitle,
    description: meta.notFoundDescription,
    canonicalUrl: buildCanonicalUrl(normalized),
    discipline: "brand",
    isNotFound: true,
  };
}

export function pageTags({ title, description, canonicalUrl, isNotFound, lang }) {
  const code = normalizeLang(lang);
  const image = SITE_ORIGIN + "/share-v2.png";
  const alt = IDENTITY.fullName + " — " + IDENTITY.titles.combined[code];
  const meta = { robots: isNotFound ? "noindex, follow" : "index, follow", description };
  if (isNotFound) return { meta };

  Object.assign(meta, {
    "og:type": "website",
    "og:site_name": IDENTITY.displayName,
    "og:url": canonicalUrl,
    "og:locale": code === "vi" ? "vi_VN" : "en_US",
    "og:title": title,
    "og:description": description,
    "og:image": image,
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": alt,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
    "twitter:image:alt": alt,
  });

  const path = new URL(canonicalUrl).pathname;
  const person = {
    "@type": "Person", "@id": IDENTITY.siteUrl + "#person",
    name: IDENTITY.fullName, alternateName: [IDENTITY.displayName, IDENTITY.nickname],
    url: IDENTITY.siteUrl, sameAs: [CONTACT.githubUrl, CONTACT.facebookUrl],
    jobTitle: [IDENTITY.titles.primary, IDENTITY.titles.secondary[code]],
    address: { "@type": "PostalAddress", addressLocality: IDENTITY.city[code], addressCountry: IDENTITY.countryCode },
  };
  const site = {
    "@type": "WebSite", "@id": IDENTITY.siteUrl + "#site",
    name: IDENTITY.displayName, url: IDENTITY.siteUrl,
    inLanguage: IDENTITY.supportedLanguages, author: { "@id": person["@id"] },
  };
  const page = {
    "@type": path === ROUTES.about ? "ProfilePage" : path === ROUTES.contact ? "ContactPage" : "WebPage",
    "@id": canonicalUrl + "#page", url: canonicalUrl,
    name: title, description, inLanguage: code, image,
    isPartOf: { "@id": site["@id"] }, author: { "@id": person["@id"] },
  };
  if (path === ROUTES.about || path === ROUTES.home) page.mainEntity = { "@id": person["@id"] };
  if (path.startsWith("/projects/")) {
    page.mainEntity = { "@type": "CreativeWork", name: title, description, url: canonicalUrl };
  }
  const schema = { "@context": "https://schema.org", "@graph": [person, site, page] };
  return { meta, canonicalUrl, schema };
}

export function applyDocumentMetadata(data) {
  if (typeof document === "undefined") return;
  const { meta, canonicalUrl, schema } = pageTags(data);
  document.title = data.title;
  document.documentElement.lang = normalizeLang(data.lang);
  document.documentElement.dataset.discipline = data.discipline || "brand";

  // Only replace tags owned by the portfolio. Preserve theme, viewport and asset hints.
  document.head.querySelectorAll("[data-seo]").forEach(node => node.remove());
  function append(tag, attributes, text) {
    const node = document.createElement(tag);
    node.dataset.seo = "";
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    document.head.appendChild(node);
  }
  for (const [key, content] of Object.entries(meta)) {
    append("meta", { [key.startsWith("og:") ? "property" : "name"]: key, content });
  }
  if (canonicalUrl) append("link", { rel: "canonical", href: canonicalUrl });
  if (schema) append("script", { type: "application/ld+json" }, JSON.stringify(schema));
}
