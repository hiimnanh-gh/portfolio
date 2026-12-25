import { FRONTEND_SKILLS, BACKEND_SKILLS } from "./development.js";
import { DATABASE_SKILLS } from "./databases.js";
import { INFRASTRUCTURE_SKILLS } from "./infrastructure.js";
import { AI_SKILLS } from "./artificialIntelligence.js";
import { DESIGN_SKILLS } from "./design.js";

export const SKILL_CATEGORIES = [
  FRONTEND_SKILLS,
  BACKEND_SKILLS,
  DATABASE_SKILLS,
  INFRASTRUCTURE_SKILLS,
  AI_SKILLS,
  DESIGN_SKILLS,
];

export const VALID_SKILL_CATEGORY_IDS = SKILL_CATEGORIES.map((category) => category.id);

// Four visual discipline groups driving the interactive 3D particle sculpture selector
// while referencing canonical skill categories and verified technologies only.
export const CAPABILITY_DISCIPLINES = [
  {
    id: "frontend-interactive",
    sculptureIndex: 0,
    skillCategoryIds: ["frontend", "uiux-creative"],
    title: {
      vi: "Frontend & Giao diện tương tác",
      en: "Frontend & Interactive Web",
    },
    skills: ["React.js", "JavaScript", "Vite", "Tailwind CSS", "WebGL / 3D"],
  },
  {
    id: "backend-data",
    sculptureIndex: 1,
    skillCategoryIds: ["backend", "databases", "devops-testing"],
    title: {
      vi: "Backend, Dữ liệu & Triển khai",
      en: "Backend, Databases & DevOps",
    },
    skills: ["Spring Boot", ".NET 8", "MySQL / SQL Server", "WebSocket", "Docker / CI/CD"],
  },
  {
    id: "embedded-ai-exploring",
    sculptureIndex: 2,
    skillCategoryIds: ["ai-integration"],
    title: {
      vi: "Hệ nhúng, IoT & AI (Đang tìm hiểu)",
      en: "Embedded, IoT & AI (Exploring)",
    },
    skills: ["ESP32 / Arduino", "C / C++", "Wi-Fi / JSON", "AI API integration", "Coding agents"],
  },
  {
    id: "teaching-robotics",
    sculptureIndex: 3,
    skillCategoryIds: ["uiux-creative"],
    title: {
      vi: "Giảng dạy & Giáo dục Robotics",
      en: "Teaching & Robotics Education",
    },
    skills: ["Scratch", "Minecraft Education", "Roblox Studio", "Curriculum Design", "Sensor Simulations"],
  },
];
