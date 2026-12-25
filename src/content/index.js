export { IDENTITY } from "./profile/identity.js";
export { CONTACT } from "./profile/contact.js";
export { AVAILABILITY } from "./profile/availability.js";
export { SOCIAL_LINKS } from "./profile/socialLinks.js";

export {
  PROJECT_CATEGORIES,
  VALID_PROJECT_CATEGORY_IDS,
  FEATURED_PROJECTS,
  PUBLIC_PROJECTS,
} from "./projects/index.js";

export { WORK_EXPERIENCE } from "./experience/workExperience.js";
export { ACADEMIC_EDUCATION } from "./education/academic.js";
export { CERTIFICATIONS } from "./education/certifications.js";

export {
  SKILL_CATEGORIES,
  VALID_SKILL_CATEGORY_IDS,
  CAPABILITY_DISCIPLINES,
} from "./skills/index.js";

export { ROBOTICS_CONTENT } from "./robotics/robotics.js";
export { EMBEDDED_CONTENT } from "./embedded/embedded.js";
export { TEACHING_PROGRAMS } from "./teaching/programs.js";
export { TEACHING_STATISTICS } from "./teaching/statistics.js";

export { MUSIC_PROFILE } from "./creative/music.js";
export { PHOTOGRAPHY_PROFILE } from "./creative/photography.js";
export { FILMMAKING_PROFILE } from "./creative/filmmaking.js";
export { LEADERSHIP_AND_INTERESTS } from "./creative/leadership.js";

export {
  LOCALES,
  normalizeLang,
  getLocale,
  formatTemplate,
  formatYearMonth,
  formatDateRange,
} from "./locales/index.js";

export {
  getAllProjects,
  getFeaturedProjects,
  getArchiveProjects,
  getProjectBySlug,
  getProjectById,
  getProjectsByCategory,
  getProjectCount,
  getAvailableCategories,
  localizeProject,
  getLocalizedProjects,
} from "./selectors/projectSelectors.js";

export {
  getProfileView,
  getExperienceView,
  getEducationView,
  getCertificationsView,
  getSkillCategoriesView,
  getCapabilityDisciplinesView,
  getTeachingView,
  getRoboticsView,
  getEmbeddedView,
  getCreativeView,
  getFooterColophon,
} from "./selectors/contentSelectors.js";
