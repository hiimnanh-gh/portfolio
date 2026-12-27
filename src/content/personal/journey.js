/**
 * Pure verified chronological personal timeline for `/about` (2004 -> Present).
 * Anchored exclusively to owner-confirmed dates and events without invented months,
 * unverified achievements, or exposed private employer/club/film details.
 * Zero Vite-only alias imports so it is directly testable in Node.
 */
export const PERSONAL_JOURNEY_MILESTONES = [
  {
    id: "hanoi-origin",
    dateKey: "2004",
    machineDate: "2004",
    motif: "hanoi",
    category: "identity",
    routeKey: null,
  },
  {
    id: "piano",
    dateKey: "2015",
    machineDate: "2015",
    motif: "piano",
    category: "creative",
    routeKey: "creative",
  },
  {
    id: "photography",
    dateKey: "2017",
    machineDate: "2017",
    motif: "aperture",
    category: "creative",
    routeKey: "creative",
  },
  {
    id: "guitar",
    dateKey: "2021",
    machineDate: "2021",
    motif: "guitar",
    category: "creative",
    routeKey: "creative",
  },
  {
    id: "university-film",
    dateKey: "2023",
    machineDate: "2023",
    motif: "university-film",
    category: "education",
    routeKey: "development",
  },
  {
    id: "rikkeisoft-ielts",
    dateKey: "2024",
    machineDate: "2024-08",
    motif: "software",
    category: "career",
    routeKey: "development",
  },
  {
    id: "teaching-club",
    dateKey: "09/2026",
    machineDate: "2026-09",
    motif: "teaching",
    category: "education",
    routeKey: "teaching",
  },
  {
    id: "cmc-completion",
    dateKey: "11/2026",
    machineDate: "2026-11",
    motif: "graduation",
    category: "education",
    routeKey: "ems-cad",
  },
  {
    id: "present",
    dateKey: "present",
    machineDate: "2026-12",
    motif: "horizon",
    category: "direction",
    routeKey: "contact",
  },
];
