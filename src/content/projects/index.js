import { emsCadProject } from "./emsCad.js";
import { cinemaManagementProject } from "./cinemaManagement.js";
import { smartHomeProject } from "./smartHome.js";
import { devToolsProject } from "./devTools.js";
import { ARCHIVE_PROJECTS } from "./archive.js";

export { PROJECT_CATEGORIES, VALID_PROJECT_CATEGORY_IDS } from "./categories.js";

export const FEATURED_PROJECTS = [
  emsCadProject,
  cinemaManagementProject,
  smartHomeProject,
  devToolsProject,
];

export const PUBLIC_PROJECTS = [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS];
