export const DATABASE_SKILLS = {
  id: "databases",
  order: 3,
  title: {
    vi: "Cơ sở dữ liệu",
    en: "Databases",
  },
  tiers: [
    {
      level: "primary",
      label: { vi: "Chủ lực", en: "Primary" },
      items: ["MySQL", "Microsoft SQL Server"],
    },
    {
      level: "additional",
      label: { vi: "Kinh nghiệm bổ trợ", en: "Additional experience" },
      items: ["Database design", "Neon", "Supabase", "MongoDB", "Firebase"],
    },
  ],
};
