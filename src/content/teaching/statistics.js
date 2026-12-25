// Verified curriculum-development counts.
// IMPORTANT: These metrics may overlap and MUST NEVER be summed into a single combined number
// or displayed with a "+" suffix.
export const TEACHING_STATISTICS = {
  nonCumulative: true,
  allowPlusSuffix: false,
  studentAgeRange: "4–18",
  items: [
    {
      id: "courses-developed",
      value: 6,
      label: {
        vi: "Khóa học đã xây dựng",
        en: "Courses developed",
      },
    },
    {
      id: "curricula-prepared",
      value: 6,
      label: {
        vi: "Giáo trình / giáo án",
        en: "Curricula & lesson plans",
      },
    },
    {
      id: "lessons-prepared",
      value: 20,
      label: {
        vi: "Bài giảng / bộ slide",
        en: "Lessons & slide decks",
      },
    },
  ],
};
