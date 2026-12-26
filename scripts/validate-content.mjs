import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import {
  IDENTITY,
  CONTACT,
  AVAILABILITY,
  SOCIAL_LINKS,
  PROJECT_CATEGORIES,
  VALID_PROJECT_CATEGORY_IDS,
  FEATURED_PROJECTS,
  PUBLIC_PROJECTS,
  WORK_EXPERIENCE,
  ACADEMIC_EDUCATION,
  CERTIFICATIONS,
  SKILL_CATEGORIES,
  VALID_SKILL_CATEGORY_IDS,
  CAPABILITY_DISCIPLINES,
  ROBOTICS_CONTENT,
  EMBEDDED_CONTENT,
  TEACHING_PROGRAMS,
  TEACHING_STATISTICS,
  MUSIC_PROFILE,
  PHOTOGRAPHY_PROFILE,
  FILMMAKING_PROFILE,
  LEADERSHIP_AND_INTERESTS,
  LOCALES,
  getAllProjects,
  getFeaturedProjects,
  getArchiveProjects,
  getProjectBySlug,
  getProjectsByCategory,
  getProjectCount,
  getAvailableCategories,
} from "../src/content/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_DIR = path.join(ROOT, "src");

const errors = [];

function fail(source, field, message) {
  errors.push(`[${source}] ${field}: ${message}`);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidUrl(value, allowedProtocols = ["https:"]) {
  if (!isNonEmptyString(value)) return false;
  try {
    const parsed = new URL(value);
    return allowedProtocols.includes(parsed.protocol);
  } catch {
    return false;
  }
}

function isValidMachineDate(value) {
  if (typeof value !== "string") return false;
  if (/^\d{4}$/.test(value)) {
    const year = Number(value);
    return year >= 2000 && year <= 2100;
  }
  const match = value.match(/^(\d{4})-(\d{2})$/);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  return year >= 2000 && year <= 2100 && month >= 1 && month <= 12;
}

function collectKeyMap(obj, prefix = "", map = new Map()) {
  if (Array.isArray(obj)) {
    map.set(prefix, `array(${obj.length})`);
    obj.forEach((item, idx) => {
      if (item && typeof item === "object") {
        collectKeyMap(item, `${prefix}[${idx}]`, map);
      } else {
        map.set(`${prefix}[${idx}]`, typeof item);
      }
    });
    return map;
  }
  if (obj && typeof obj === "object") {
    for (const [key, val] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${key}` : key;
      if (val && typeof val === "object") {
        collectKeyMap(val, next, map);
      } else {
        map.set(next, typeof val);
      }
    }
  }
  return map;
}

function validateNonEmptyLocaleStrings(obj, source, prefix = "") {
  if (Array.isArray(obj)) {
    if (obj.length === 0) {
      fail(source, prefix, "Required array must not be empty");
    }
    obj.forEach((item, idx) => {
      const keyPath = `${prefix}[${idx}]`;
      if (typeof item === "string") {
        if (!isNonEmptyString(item)) fail(source, keyPath, "Translation string must not be empty");
      } else if (item && typeof item === "object") {
        validateNonEmptyLocaleStrings(item, source, keyPath);
      } else {
        fail(source, keyPath, `Unexpected value type: ${typeof item}`);
      }
    });
    return;
  }
  if (obj && typeof obj === "object") {
    for (const [key, val] of Object.entries(obj)) {
      const keyPath = prefix ? `${prefix}.${key}` : key;
      if (typeof val === "string") {
        if (!isNonEmptyString(val)) fail(source, keyPath, "Translation string must not be empty");
      } else if (val && typeof val === "object") {
        validateNonEmptyLocaleStrings(val, source, keyPath);
      } else {
        fail(source, keyPath, `Expected non-empty string or object, got ${typeof val}`);
      }
    }
  }
}

// 1. Validate Profile & Contact
if (!isNonEmptyString(IDENTITY.fullName)) fail("profile/identity.js", "fullName", "Required");
if (!isNonEmptyString(IDENTITY.displayName)) fail("profile/identity.js", "displayName", "Required");
if (!isValidUrl(IDENTITY.siteUrl)) fail("profile/identity.js", "siteUrl", "Must be a valid https URL");
if (!isNonEmptyString(AVAILABILITY.statusLabel?.vi) || !isNonEmptyString(AVAILABILITY.statusLabel?.en)) {
  fail("profile/availability.js", "statusLabel", "Both vi and en labels are required");
}

if (!isNonEmptyString(CONTACT.email) || !CONTACT.email.includes("@")) {
  fail("profile/contact.js", "email", "Valid email required");
}
if (!isValidUrl(CONTACT.emailHref, ["mailto:"])) {
  fail("profile/contact.js", "emailHref", "Valid mailto: URL required");
}
if (!isValidUrl(CONTACT.phoneHref, ["tel:"])) {
  fail("profile/contact.js", "phoneHref", "Valid tel: URL required");
}
if (!isValidUrl(CONTACT.zaloUrl)) fail("profile/contact.js", "zaloUrl", "Valid https URL required");
if (!isValidUrl(CONTACT.githubUrl)) fail("profile/contact.js", "githubUrl", "Valid https URL required");
if (!isValidUrl(CONTACT.facebookUrl)) fail("profile/contact.js", "facebookUrl", "Valid https URL required");

const socialIds = new Set();
for (const link of SOCIAL_LINKS) {
  if (!isNonEmptyString(link.id) || socialIds.has(link.id)) {
    fail("profile/socialLinks.js", `id(${link.id})`, "Must be unique non-empty string");
  }
  socialIds.add(link.id);
  const allowed = link.external ? ["https:"] : ["tel:", "mailto:"];
  if (!isValidUrl(link.href, allowed)) {
    fail("profile/socialLinks.js", `${link.id}.href`, `Invalid URL: ${link.href}`);
  }
  if (!isNonEmptyString(link.label?.vi) || !isNonEmptyString(link.label?.en)) {
    fail("profile/socialLinks.js", `${link.id}.label`, "Both vi and en labels required");
  }
}

// 2. Validate Projects, Selectors, Categories, Featured Ordering
const requiredSelectors = {
  getAllProjects,
  getFeaturedProjects,
  getArchiveProjects,
  getProjectBySlug,
  getProjectsByCategory,
  getProjectCount,
  getAvailableCategories,
};
for (const [name, fn] of Object.entries(requiredSelectors)) {
  if (typeof fn !== "function") {
    fail("selectors/projectSelectors.js", name, "Required selector function missing");
  }
}

const validCatSet = new Set(VALID_PROJECT_CATEGORY_IDS);
const seenIds = new Set();
const seenSlugs = new Set();
const featuredOrders = [];

for (const project of PUBLIC_PROJECTS) {
  const src = `projects/${project.id || "unknown"}`;
  if (!isNonEmptyString(project.id)) fail(src, "id", "Missing project id");
  else if (seenIds.has(project.id)) fail(src, "id", `Duplicate project id "${project.id}"`);
  else seenIds.add(project.id);

  if (!isNonEmptyString(project.slug)) fail(src, "slug", "Missing project slug");
  else if (seenSlugs.has(project.slug)) fail(src, "slug", `Duplicate project slug "${project.slug}"`);
  else seenSlugs.add(project.slug);

  if (typeof project.year !== "number" || project.year < 2020 || project.year > 2100) {
    fail(src, "year", `Invalid year: ${project.year}`);
  }
  if (!Array.isArray(project.categoryIds) || project.categoryIds.length === 0) {
    fail(src, "categoryIds", "Must have at least one category ID");
  } else {
    for (const catId of project.categoryIds) {
      if (!validCatSet.has(catId)) {
        fail(src, "categoryIds", `Invalid category reference "${catId}"`);
      }
    }
  }
  if (typeof project.featured !== "boolean") {
    fail(src, "featured", "Must be boolean");
  } else if (project.featured) {
    if (!Number.isInteger(project.featuredOrder) || project.featuredOrder < 1) {
      fail(src, "featuredOrder", "Featured projects require positive integer featuredOrder");
    } else {
      featuredOrders.push(project.featuredOrder);
    }
  } else if (project.featuredOrder !== null) {
    fail(src, "featuredOrder", "Non-featured projects must have featuredOrder: null");
  }

  for (const field of ["status", "type", "role"]) {
    if (!isNonEmptyString(project[field])) fail(src, field, "Required non-empty string");
  }
  if (!Array.isArray(project.technologies) || project.technologies.length === 0) {
    fail(src, "technologies", "Must be non-empty array");
  }
  if (!Array.isArray(project.systemTechnologies)) {
    fail(src, "systemTechnologies", "Must be an array");
  }
  if (!project.links || typeof project.links !== "object") {
    fail(src, "links", "Required links object");
  } else {
    if (project.links.github !== null && !isValidUrl(project.links.github)) {
      fail(src, "links.github", `Invalid URL: ${project.links.github}`);
    }
    if (project.links.demo !== null && !isValidUrl(project.links.demo)) {
      fail(src, "links.demo", `Invalid URL: ${project.links.demo}`);
    }
    if (project.embeddable && !project.links.demo) {
      fail(src, "embeddable", "Embeddable project requires a valid links.demo URL");
    }
  }

  for (const lang of ["vi", "en"]) {
    const loc = project.content?.[lang];
    if (!loc) {
      fail(src, `content.${lang}`, "Missing localized content");
      continue;
    }
    for (const reqField of ["title", "roleLabel", "typeLabel", "statusLabel", "summary", "contribution", "challenge"]) {
      if (!isNonEmptyString(loc[reqField])) {
        fail(src, `content.${lang}.${reqField}`, "Required non-empty translation");
      }
    }
    if (!Array.isArray(loc.highlights) || loc.highlights.length === 0) {
      fail(src, `content.${lang}.highlights`, "Must be non-empty array");
    }
  }
}

// Check featured ordering continuity & orphan featured projects
const sortedOrders = [...featuredOrders].sort((a, b) => a - b);
sortedOrders.forEach((order, idx) => {
  if (order !== idx + 1) {
    fail("projects/index.js", "featuredOrder", `Expected sequential order ${idx + 1}, got ${order}`);
  }
});
for (const fp of FEATURED_PROJECTS) {
  if (!seenIds.has(fp.id)) {
    fail("projects/index.js", "FEATURED_PROJECTS", `Orphaned featured project "${fp.id}" not in PUBLIC_PROJECTS`);
  }
}

// Selector consistency checks
if (getProjectCount("all") !== PUBLIC_PROJECTS.length) {
  fail("selectors/projectSelectors.js", "getProjectCount(all)", "Count mismatch with PUBLIC_PROJECTS");
}
for (const project of PUBLIC_PROJECTS) {
  if (getProjectBySlug(project.slug)?.id !== project.id) {
    fail("selectors/projectSelectors.js", `getProjectBySlug(${project.slug})`, "Lookup failed");
  }
}
for (const lang of ["vi", "en"]) {
  const cats = getAvailableCategories(lang);
  for (const cat of cats) {
    if (cat.id !== "all" && cat.count <= 0) {
      fail("selectors/projectSelectors.js", `getAvailableCategories(${lang})`, `Empty filter category "${cat.id}"`);
    }
    if (cat.count !== getProjectsByCategory(cat.id).length) {
      fail("selectors/projectSelectors.js", `category(${cat.id})`, "Count mismatch");
    }
  }
}
if (PROJECT_CATEGORIES.length === 0) {
  fail("projects/categories.js", "PROJECT_CATEGORIES", "Must not be empty");
}

// 3. Validate Experience, Education & Certifications
for (const exp of WORK_EXPERIENCE) {
  const src = `experience/${exp.id}`;
  if (!isValidMachineDate(exp.startDate)) fail(src, "startDate", `Invalid date: ${exp.startDate}`);
  if (exp.endDate !== null && !isValidMachineDate(exp.endDate)) {
    fail(src, "endDate", `Invalid date: ${exp.endDate}`);
  }
  if (exp.companyUrl !== null && !isValidUrl(exp.companyUrl)) {
    fail(src, "companyUrl", `Invalid URL: ${exp.companyUrl}`);
  }
  for (const lang of ["vi", "en"]) {
    if (!isNonEmptyString(exp.content?.[lang]?.role) || !isNonEmptyString(exp.content?.[lang]?.company)) {
      fail(src, `content.${lang}`, "Role and company are required");
    }
  }
}

for (const edu of ACADEMIC_EDUCATION) {
  const src = `education/${edu.id}`;
  if (!isValidMachineDate(edu.startDate)) fail(src, "startDate", `Invalid date: ${edu.startDate}`);
  if (edu.endDate !== null && !isValidMachineDate(edu.endDate)) {
    fail(src, "endDate", `Invalid date: ${edu.endDate}`);
  }
  for (const lang of ["vi", "en"]) {
    if (!isNonEmptyString(edu.content?.[lang]?.summary)) {
      fail(src, `content.${lang}.summary`, "Required");
    }
  }
}

for (const cert of CERTIFICATIONS) {
  const src = `education/${cert.id}`;
  if (typeof cert.year !== "number" || cert.year < 2000 || cert.year > 2100) {
    fail(src, "year", `Invalid year: ${cert.year}`);
  }
  if (typeof cert.overallBand !== "number" || cert.overallBand < 0 || cert.overallBand > 9) {
    fail(src, "overallBand", `Invalid band score: ${cert.overallBand}`);
  }
}

// 4. Validate Skills & Capability Discipline References
const validSkillCatSet = new Set(VALID_SKILL_CATEGORY_IDS);
for (const cat of SKILL_CATEGORIES) {
  if (!isNonEmptyString(cat.title?.vi) || !isNonEmptyString(cat.title?.en)) {
    fail(`skills/${cat.id}`, "title", "Both vi and en titles required");
  }
  if (!Array.isArray(cat.tiers) || cat.tiers.length === 0) {
    fail(`skills/${cat.id}`, "tiers", "Must have at least one tier");
  }
  for (const tier of cat.tiers) {
    for (const skill of tier.items) {
      if (String(skill).trim().toLowerCase() === "linux") {
        fail(`skills/${cat.id}`, "items", "Linux must not be listed as an established skill");
      }
    }
  }
}
for (const group of CAPABILITY_DISCIPLINES) {
  for (const catId of group.skillCategoryIds) {
    if (!validSkillCatSet.has(catId)) {
      fail("skills/index.js", `${group.id}.skillCategoryIds`, `Invalid skill category reference "${catId}"`);
    }
  }
}

// 5. Validate Teaching, Robotics, Embedded & Creative Modules
if (TEACHING_STATISTICS.nonCumulative !== true || TEACHING_STATISTICS.allowPlusSuffix !== false) {
  fail("teaching/statistics.js", "flags", "Teaching statistics must remain nonCumulative without '+' suffix");
}
for (const stat of TEACHING_STATISTICS.items) {
  if (typeof stat.value !== "number" || !Number.isInteger(stat.value) || stat.value <= 0) {
    fail("teaching/statistics.js", stat.id, "Must be positive integer");
  }
  if (String(stat.label?.vi || "").includes("+") || String(stat.label?.en || "").includes("+")) {
    fail("teaching/statistics.js", stat.id, "Must not include '+' suffix");
  }
}
if (!Array.isArray(TEACHING_PROGRAMS.workAreas) || TEACHING_PROGRAMS.workAreas.length < 4) {
  fail("teaching/programs.js", "workAreas", "Expected distinct teaching work areas");
}
if (!isNonEmptyString(ROBOTICS_CONTENT.positioning?.vi) || !isNonEmptyString(EMBEDDED_CONTENT.positioning?.vi)) {
  fail("robotics/embedded", "positioning", "Required");
}
if (!Array.isArray(MUSIC_PROFILE.instruments) || !Array.isArray(PHOTOGRAPHY_PROFILE.tools) || !Array.isArray(FILMMAKING_PROFILE.roles?.en)) {
  fail("creative/*", "structure", "Creative profile modules incomplete");
}
if (!isValidMachineDate(LEADERSHIP_AND_INTERESTS.leadership.startDate)) {
  fail("creative/leadership.js", "startDate", "Invalid machine date");
}

// 6. Validate Locale Parity & Non-Empty Values (vi <-> en)
const viKeys = collectKeyMap(LOCALES.vi);
const enKeys = collectKeyMap(LOCALES.en);

for (const [key, type] of viKeys.entries()) {
  if (!enKeys.has(key)) {
    fail("locales/en", key, "Missing English translation key present in vi");
  } else if (enKeys.get(key) !== type) {
    fail("locales/en", key, `Type mismatch: vi is ${type}, en is ${enKeys.get(key)}`);
  }
}
for (const key of enKeys.keys()) {
  if (!viKeys.has(key)) {
    fail("locales/vi", key, "Missing Vietnamese translation key present in en");
  }
}
validateNonEmptyLocaleStrings(LOCALES.vi, "locales/vi");
validateNonEmptyLocaleStrings(LOCALES.en, "locales/en");

// 7. Validate Local Public Asset References
const requiredPublicAssets = ["arm-studio.webp", "favicon.svg", "robots.txt", "sitemap.xml", "share-v2.png"];
for (const asset of requiredPublicAssets) {
  if (!fs.existsSync(path.join(PUBLIC_DIR, asset))) {
    fail("public/", asset, "Required public asset missing");
  }
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(jsx?|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const localAssetRefRe = /(?:src|href)=["'](\/[a-zA-Z0-9._/-]+(?:\?[^"']*)?)["']/g;
for (const file of [...walkFiles(SRC_DIR), path.join(ROOT, "index.html")]) {
  const text = fs.readFileSync(file, "utf8");
  let match;
  while ((match = localAssetRefRe.exec(text)) !== null) {
    const raw = match[1].split("?")[0];
    if (raw === "/" || raw.startsWith("/src/")) continue;
    const candidate = path.join(PUBLIC_DIR, raw.slice(1));
    if (!fs.existsSync(candidate)) {
      fail(path.relative(ROOT, file), raw, "Broken local public asset reference");
    }
  }
}

if (errors.length > 0) {
  console.error(`\nContent validation FAILED with ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  [
    "Content validation PASSED:",
    `- Projects: ${PUBLIC_PROJECTS.length} total (${FEATURED_PROJECTS.length} featured, ${getArchiveProjects().length} archive)`,
    `- Categories active: ${getAvailableCategories("en").length} (including "all")`,
    `- Skill categories: ${SKILL_CATEGORIES.length}, disciplines: ${CAPABILITY_DISCIPLINES.length}`,
    `- Experience entries: ${WORK_EXPERIENCE.length}, Education: ${ACADEMIC_EDUCATION.length}, Certifications: ${CERTIFICATIONS.length}`,
    `- Locale keys verified in parity (vi <-> en): ${viKeys.size}`,
  ].join("\n")
);
