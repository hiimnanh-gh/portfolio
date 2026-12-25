export const TEACHING_PROGRAMS = {
  studentAgeRange: "4–18",
  workAreas: [
    {
      id: "direct-teaching",
      category: "direct-classroom",
      topics: ["Minecraft Education", "Scratch", "Coding & AI"],
      content: {
        vi: {
          label: "Giảng dạy trực tiếp",
          summary:
            "Trực tiếp đứng lớp giảng dạy Minecraft Education, Scratch và lập trình tích hợp tư duy AI cho học sinh.",
        },
        en: {
          label: "Direct classroom instruction",
          summary:
            "Directly teach Minecraft Education, Scratch and programming lessons incorporating AI concepts.",
        },
      },
    },
    {
      id: "teaching-assistance",
      category: "assistance",
      topics: ["Robotics Classes", "Demo Lessons"],
      content: {
        vi: {
          label: "Trợ giảng & Minh họa Robotics",
          summary:
            "Hỗ trợ giảng dạy các lớp robotics và đồng hành trong các buổi học trải nghiệm minh họa.",
        },
        en: {
          label: "Robotics teaching assistance",
          summary:
            "Assist robotics classroom sessions and hands-on demonstration lessons.",
        },
      },
    },
    {
      id: "curriculum-development",
      category: "curriculum",
      topics: [
        "Grade 11 & 12 Computer Science",
        "High School Exam Prep",
        "Roblox Studio",
        "Basic Web Development",
        "Advanced Web Development",
      ],
      content: {
        vi: {
          label: "Phát triển chương trình & Giáo án",
          summary:
            "Biên soạn chương trình học, giáo án và slide cho Tin học lớp 11–12, ôn thi tốt nghiệp THPT, Roblox Studio và lập trình Web cơ bản–nâng cao.",
        },
        en: {
          label: "Curriculum development",
          summary:
            "Develop curricula, lesson plans and presentations for Grade 11–12 Computer Science, high school graduation exam preparation, Roblox Studio and basic to advanced web development.",
        },
      },
    },
    {
      id: "education-research",
      category: "research",
      topics: ["Game Development Education"],
      content: {
        vi: {
          label: "Nghiên cứu & Mở rộng",
          summary:
            "Tìm hiểu phương pháp xây dựng học liệu và định hướng giáo dục phát triển game cho học sinh.",
        },
        en: {
          label: "Research & exploration",
          summary:
            "Exploring educational pathways and teaching materials for game development.",
        },
      },
    },
  ],
  // Generic classroom example stages illustrated in the interactive roadmap cards
  exampleStages: [
    {
      id: "logic",
      code: "L01",
      content: {
        vi: {
          title: "Logic trực quan & Khối lệnh",
          description:
            "Bắt đầu từ Scratch và Minecraft Education: dùng trình tự và vòng lặp để giải bài toán trực quan như vẽ hình vuông.",
          principle:
            "Cho học sinh sắp xếp ý tưởng theo từng bước rõ ràng trước khi ghép khối lệnh hoặc viết mã.",
        },
        en: {
          title: "Visual logic & command blocks",
          description:
            "Starting with Scratch and Minecraft Education: using sequences and loops to solve visual challenges like tracing a square.",
          principle:
            "Guide students to order steps clearly before connecting blocks or writing code.",
        },
      },
    },
    {
      id: "sensors",
      code: "L02",
      content: {
        vi: {
          title: "Mô phỏng cảm biến & Điều kiện",
          description:
            "Minh họa câu lệnh điều kiện thông qua ví dụ cảm biến khoảng cách: dự đoán điểm dừng trước khi chạy mô phỏng.",
          principle:
            "Khuyến khích học sinh dự đoán kết quả, chạy thử mô phỏng rồi đối chiếu với điều kiện đã đặt.",
        },
        en: {
          title: "Sensor simulation & conditionals",
          description:
            "Illustrating conditional logic through a generic distance-sensor simulation: predict where the rover stops before running it.",
          principle:
            "Encourage students to predict an outcome, run the simulation and compare results against their rule.",
        },
      },
    },
    {
      id: "projects",
      code: "L03",
      content: {
        vi: {
          title: "Tư duy thuật toán & Xây dựng sản phẩm",
          description:
            "Tiến tới lập trình Web, Roblox Studio, tư duy AI và Tin học THPT: chia nhỏ bài toán thành các bước kiểm chứng được.",
          principle:
            "Mỗi lần thử chỉ thay đổi một điều kiện hoặc thành phần để hiểu rõ nguyên nhân khi kết quả chưa đúng ý.",
        },
        en: {
          title: "Algorithmic thinking & project building",
          description:
            "Progressing into web development, Roblox Studio, AI literacy and high school CS by decomposing problems into testable steps.",
          principle:
            "Change one variable or condition at a time so students understand why behavior shifts.",
        },
      },
    },
  ],
};
