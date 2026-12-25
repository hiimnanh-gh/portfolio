export const FRONTEND_SKILLS = {
  id: "frontend",
  order: 1,
  title: {
    vi: "Frontend",
    en: "Frontend",
  },
  tiers: [
    {
      level: "primary",
      label: { vi: "Chủ lực", en: "Primary" },
      items: ["React.js", "JavaScript", "HTML5", "CSS3"],
    },
    {
      level: "additional",
      label: { vi: "Kinh nghiệm bổ trợ", en: "Additional experience" },
      items: [
        "Vite",
        "Tailwind CSS",
        "Next.js",
        "React Router",
        "Zustand",
        "Three.js",
        "React Three Fiber",
        "WebGL",
        "Responsive Design",
      ],
    },
    {
      level: "basic",
      label: { vi: "Cơ bản", en: "Basic" },
      items: ["TypeScript"],
    },
    {
      level: "previously-used",
      label: { vi: "Đã từng sử dụng", en: "Previously used" },
      items: ["Vue.js", "Angular"],
    },
  ],
};

export const BACKEND_SKILLS = {
  id: "backend",
  order: 2,
  title: {
    vi: "Backend",
    en: "Backend",
  },
  tiers: [
    {
      level: "working",
      label: { vi: "Công nghệ làm việc", en: "Working stack" },
      items: [
        "Java",
        "Spring Boot",
        "Node.js",
        "C#",
        ".NET",
        "Python",
        "REST APIs",
        "WebSocket",
        "Redis",
      ],
    },
  ],
};
