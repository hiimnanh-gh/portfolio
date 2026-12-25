import { PROJECT_CATEGORIES, PUBLIC_PROJECTS } from "../projects/index.js";
import { normalizeLang } from "../locales/index.js";

function compareProjects(a, b) {
  if (a.featured && !b.featured) return -1;
  if (!a.featured && b.featured) return 1;
  if (a.featured && b.featured) {
    return (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999);
  }
  if (b.year !== a.year) return b.year - a.year;
  return a.id.localeCompare(b.id);
}

const ORDERED_PROJECTS = [...PUBLIC_PROJECTS].sort(compareProjects);

export function getAllProjects() {
  return ORDERED_PROJECTS;
}

export function getFeaturedProjects() {
  return ORDERED_PROJECTS.filter((project) => project.featured);
}

export function getArchiveProjects() {
  return ORDERED_PROJECTS.filter((project) => !project.featured);
}

export function getProjectBySlug(slug) {
  if (!slug) return null;
  return ORDERED_PROJECTS.find((project) => project.slug === slug) ?? null;
}

export function getProjectById(id) {
  if (!id) return null;
  return ORDERED_PROJECTS.find((project) => project.id === id) ?? null;
}

export function getProjectsByCategory(categoryId = "all") {
  if (!categoryId || categoryId === "all") {
    return ORDERED_PROJECTS;
  }
  const seen = new Set();
  const matched = [];
  for (const project of ORDERED_PROJECTS) {
    if (project.categoryIds.includes(categoryId) && !seen.has(project.id)) {
      seen.add(project.id);
      matched.push(project);
    }
  }
  return matched;
}

export function getProjectCount(categoryId = "all") {
  return getProjectsByCategory(categoryId).length;
}

export function getAvailableCategories(lang = "vi") {
  const code = normalizeLang(lang);
  return PROJECT_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label[code],
    count: getProjectCount(category.id),
  })).filter((category) => category.id === "all" || category.count > 0);
}

export function localizeProject(project, lang = "vi") {
  if (!project) return null;
  const code = normalizeLang(lang);
  const copy = project.content[code] ?? project.content.vi;
  const categoryLabels = project.categoryIds.map((catId) => {
    const match = PROJECT_CATEGORIES.find((item) => item.id === catId);
    return match ? match.label[code] : catId;
  });

  return {
    id: project.id,
    slug: project.slug,
    year: project.year,
    categoryIds: project.categoryIds,
    categoryLabels,
    primaryCategoryLabel: categoryLabels[0] ?? "",
    featured: project.featured,
    featuredOrder: project.featuredOrder,
    status: project.status,
    type: project.type,
    role: project.role,
    teamSize: project.teamSize,
    embeddable: Boolean(project.embeddable),
    visualVariant: project.visualVariant,
    caption: project.caption,
    technologies: project.technologies,
    systemTechnologies: project.systemTechnologies ?? [],
    links: project.links,
    ...copy,
  };
}

export function getLocalizedProjects(lang = "vi", categoryId = "all") {
  return getProjectsByCategory(categoryId).map((project) => localizeProject(project, lang));
}
