export const PROJECT_CATEGORIES = [
  { id: "all", label: { vi: "Tất cả", en: "All" } },
  { id: "frontend", label: { vi: "Frontend", en: "Frontend" } },
  { id: "web", label: { vi: "Ứng dụng Web", en: "Web Apps" } },
  { id: "fullstack", label: { vi: "Full-stack", en: "Full-stack" } },
  { id: "backend", label: { vi: "Backend", en: "Backend" } },
  { id: "iot", label: { vi: "IoT & Nhúng", en: "IoT & Embedded" } },
  { id: "tooling", label: { vi: "Công cụ", en: "Tooling" } },
  { id: "devops", label: { vi: "DevOps", en: "DevOps" } },
];

export const VALID_PROJECT_CATEGORY_IDS = PROJECT_CATEGORIES.filter(
  (category) => category.id !== "all"
).map((category) => category.id);
