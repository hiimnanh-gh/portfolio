/**
 * Single authoritative bilingual email templates & collaboration definitions
 * for the lazy-loaded `/contact` experience (5 topics).
 * Pure data module — directly testable in Node with zero DOM dependencies.
 */

export const CONTACT_TOPIC_ORDER = ["job", "web", "teaching", "lab", "creative"];

export const CONTACT_STUDIO_LOCALES = {
  vi: {
    hero: {
      kicker: "KẾT NỐI TRỰC TIẾP",
      headingLine1: "Cùng làm",
      headingLine2: "việc nhé.",
      intro:
        "Tôi đang tìm kiếm cơ hội phát triển ở vị trí Frontend hoặc Full-stack Developer, đồng thời sẵn sàng trao đổi về những dự án web, giáo dục công nghệ và hợp tác sáng tạo.",
      availabilityLabel: "Sẵn sàng cho cơ hội Frontend & Full-stack",
      locationLabel: "Hà Nội, Việt Nam",
      clockPrefix: "Giờ địa phương Hà Nội",
      directChannelsAria: "Các kênh liên hệ công khai trực tiếp",
      copyEmail: "Sao chép email",
      copyPhone: "Sao chép số điện thoại",
      copiedEmail: "Đã sao chép email",
      copiedPhone: "Đã sao chép số điện thoại",
      copyFailed: "Không thể sao chép tự động — hãy chọn và sao chép thủ công.",
      emailLabel: "Email",
      phoneLabel: "Điện thoại",
      zaloLabel: "Zalo",
      githubLabel: "GitHub",
      facebookLabel: "Facebook",
    },
    postcard: {
      heading: "Bưu thiếp thư nháp",
      toPrefix: "Gửi tới",
      stampCity: "HÀ NỘI · VN",
      stampMark: "NA STUDIO",
      topicsAria: "Chọn chủ đề trao đổi cho bưu thiếp",
      subjectLabel: "Tiêu đề thư",
      messageLabel: "Nội dung thư",
      openEmailApp: "Mở ứng dụng email",
      copyDraft: "Sao chép nội dung thư",
      copiedDraft: "Đã sao chép nội dung thư",
      restoreTemplate: "Khôi phục mẫu",
      undoRestore: "Hoàn tác khôi phục",
      clearDraft: "Xóa nháp tạm",
      editedBadge: "Đã chỉnh sửa",
      templateBadge: "Mẫu gợi ý",
      charsUnit: "ký tự",
      handoffNote:
        "Nếu ứng dụng email không mở, bạn có thể sao chép nội dung thư và gửi trực tiếp tới địa chỉ email bên cạnh.",
      handoffOpened:
        "Đã kích hoạt trình soạn email trên thiết bị của bạn. Nếu ứng dụng email không mở, bạn có thể sao chép nội dung thư.",
      longWarning:
        "Nội dung thư khá dài — một số ứng dụng email có thể giới hạn độ dài liên kết mailto. Bạn nên sao chép toàn bộ nội dung để không bị thiếu chữ.",
      sessionNote:
        "Bản nháp chỉ được giữ tạm trong phiên duyệt web hiện tại (không gửi ra máy chủ ngoài).",
      topics: {
        job: {
          code: "01",
          label: "Tuyển dụng",
          hint: "Trao đổi vị trí Frontend, Full-stack hoặc Software Developer (Full-time / Part-time).",
          subject: "Trao đổi cơ hội việc làm cùng Nguyên Anh",
          body: "Chào Nguyên Anh,\n\nMình muốn trao đổi với bạn về một cơ hội làm việc trong lĩnh vực phát triển phần mềm.\n\nCông ty:\nVị trí:\nHình thức làm việc:\nThông tin thêm:\n\nMong nhận được phản hồi từ bạn.",
        },
        web: {
          code: "02",
          label: "Dự án web",
          hint: "Xây dựng ứng dụng web React, giao diện tương tác hoặc hợp tác phát triển sản phẩm.",
          subject: "Trao đổi dự án phát triển website",
          body: "Chào Nguyên Anh,\n\nMình muốn trao đổi với bạn về một dự án website.\n\nMục tiêu dự án:\nPhạm vi công việc:\nThời gian dự kiến:\nThông tin thêm:",
        },
        teaching: {
          code: "03",
          label: "Giảng dạy",
          hint: "Hợp tác giảng dạy lập trình, biên soạn giáo trình hoặc workshop công nghệ.",
          subject: "Trao đổi cơ hội hợp tác giảng dạy",
          body: "Chào Nguyên Anh,\n\nMình muốn trao đổi với bạn về một cơ hội hợp tác trong lĩnh vực giáo dục công nghệ.\n\nNội dung:\nĐối tượng học:\nHình thức giảng dạy:\nThời gian dự kiến:",
        },
        lab: {
          code: "04",
          label: "Robotics & IoT",
          hint: "Trao đổi học tập, mô phỏng trình duyệt hoặc hoạt động giáo dục Robotics & Hệ thống nhúng.",
          subject: "Trao đổi về Robotics và IoT",
          body: "Chào Nguyên Anh,\n\nMình muốn kết nối và trao đổi với bạn về một ý tưởng liên quan đến robotics hoặc hệ thống nhúng.\n\nÝ tưởng:\nPhạm vi hợp tác:\nThông tin thêm:",
        },
        creative: {
          code: "05",
          label: "Sáng tạo",
          hint: "Kết nối quanh âm nhạc, nhiếp ảnh, sản xuất hình ảnh sinh viên hoặc trải nghiệm web sáng tạo.",
          subject: "Trao đổi về một dự án sáng tạo",
          body: "Chào Nguyên Anh,\n\nMình muốn trao đổi với bạn về một ý tưởng hợp tác liên quan đến âm nhạc, hình ảnh hoặc công nghệ sáng tạo.\n\nÝ tưởng:\nVai trò mong muốn:\nThời gian dự kiến:",
        },
      },
    },
    collaboration: {
      kicker: "02 / HỢP TÁC & CƠ HỘI",
      heading: "Chúng ta có thể làm gì cùng nhau?",
      lead: "Chọn một hướng phù hợp để xem rõ phạm vi hợp tác và nạp nhanh chủ đề tương ứng vào bưu thiếp (các nội dung bạn đã tự viết ở chủ đề khác vẫn được giữ nguyên).",
      selectorAria: "Chọn lĩnh vực hợp tác",
      useInPostcard: "Soạn thư theo chủ đề này",
      availabilityKicker: "Khu vực & Hình thức làm việc",
      availabilitySummary:
        "Ưu tiên tại Hà Nội (Onsite / Hybrid / Remote) · Sẵn sàng làm việc cùng đội ngũ Việt Nam và quốc tế (môi trường tiếng Anh).",
      items: [
        {
          id: "software",
          topicId: "job",
          code: "01",
          title: "Frontend & Full-stack Development",
          tag: "Ưu tiên chính",
          summary:
            "Phát triển giao diện React rõ ràng, dễ bảo trì cùng khả năng kết nối API backend, cơ sở dữ liệu và luồng dữ liệu thời gian thực.",
          points: [
            "Vị trí Frontend Developer, Full-stack Developer, Software Developer",
            "React, JavaScript/TypeScript, Tailwind CSS, REST API & WebSocket",
            "Toàn thời gian, bán thời gian hoặc hợp tác sản phẩm dài hạn",
          ],
        },
        {
          id: "interactive-web",
          topicId: "web",
          code: "02",
          title: "Trải nghiệm Web Tương tác",
          tag: "Freelance & Sản phẩm",
          summary:
            "Thiết kế và hiện thực hóa website sáng tạo, trình diễn kỹ thuật trực quan, storytelling cuộn trang và mô phỏng chạy mượt trên trình duyệt.",
          points: [
            "Website giới thiệu sản phẩm, portfolio biên tập và micro-interaction tinh tế",
            "SVG & Canvas tương tác tối ưu tốc độ tải và khả năng tiếp cận",
            "Hợp tác freelance hoặc cùng phát triển nguyên mẫu sản phẩm",
          ],
        },
        {
          id: "education",
          topicId: "teaching",
          code: "03",
          title: "Giáo dục Công nghệ",
          tag: "Giảng dạy",
          summary:
            "Giảng dạy lập trình trực quan, biên soạn giáo trình, slide bài giảng và thiết kế bài tập thực nghiệm giúp học sinh tự kiểm chứng tư duy.",
          points: [
            "Giảng dạy lập trình từ nhập môn trực quan đến Web cơ bản–nâng cao",
            "Xây dựng giáo án, bộ slide và công cụ minh họa trên trình duyệt",
            "Hỗ trợ workshop trải nghiệm lập trình & công nghệ giáo dục",
          ],
        },
        {
          id: "robotics-iot",
          topicId: "lab",
          code: "04",
          title: "Khám phá Robotics & IoT",
          tag: "Học tập & Giáo dục",
          summary:
            "Kết nối quanh giáo dục robotics, mô phỏng cảm biến/cơ cấu trên web và các dự án học tập thử nghiệm với Arduino, ESP32.",
          points: [
            "Mô phỏng trực quan hỗ trợ giảng dạy tư duy điều khiển cảm biến",
            "Thử nghiệm kết nối giao diện web với thiết bị IoT ở quy mô học tập",
            "Trao đổi kỹ thuật minh bạch theo định hướng nghiên cứu & học hỏi",
          ],
        },
        {
          id: "creative-collab",
          topicId: "creative",
          code: "05",
          title: "Hợp tác Sáng tạo",
          tag: "Âm nhạc & Hình ảnh",
          summary:
            "Giao lưu âm nhạc (guitar, piano, hát, sân khấu), dự án nhiếp ảnh/quay dựng phi thương mại và các thí nghiệm kết hợp nghệ thuật với lập trình.",
          points: [
            "Biểu diễn, giao lưu ban nhạc hoặc phối hợp hoạt động âm nhạc sinh viên",
            "Chụp ảnh, ánh sáng, máy quay và dựng phim cho dự án sáng tạo",
            "Thử nghiệm trải nghiệm web tương tác mang màu sắc nghệ thuật",
          ],
        },
      ],
    },
  },
  en: {
    hero: {
      kicker: "GET IN TOUCH",
      headingLine1: "Let’s build",
      headingLine2: "something together.",
      intro:
        "I’m exploring Frontend and Full-stack Developer opportunities and welcome conversations about web projects, technology education and creative collaboration.",
      availabilityLabel: "Open to Frontend & Full-stack opportunities",
      locationLabel: "Hanoi, Vietnam",
      clockPrefix: "Hanoi local time",
      directChannelsAria: "Direct public contact channels",
      copyEmail: "Copy email",
      copyPhone: "Copy phone number",
      copiedEmail: "Email copied",
      copiedPhone: "Phone number copied",
      copyFailed: "Automatic copying is unavailable — please select and copy manually.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      zaloLabel: "Zalo",
      githubLabel: "GitHub",
      facebookLabel: "Facebook",
    },
    postcard: {
      heading: "Draft postcard",
      toPrefix: "To",
      stampCity: "HANOI · VN",
      stampMark: "NA STUDIO",
      topicsAria: "Select a collaboration topic for your postcard draft",
      subjectLabel: "Subject",
      messageLabel: "Message",
      openEmailApp: "Open email app",
      copyDraft: "Copy message",
      copiedDraft: "Message copied",
      restoreTemplate: "Restore template",
      undoRestore: "Undo restore",
      clearDraft: "Clear session draft",
      editedBadge: "Edited",
      templateBadge: "Starter template",
      charsUnit: "chars",
      handoffNote:
        "If your email app doesn’t open, you can copy the message and send it directly to the email address alongside.",
      handoffOpened:
        "Email compose link triggered. If your email app doesn’t open, you can copy the message below.",
      longWarning:
        "This message is fairly long — some email clients cap mailto URI length. Copying the full text ensures nothing gets cut off.",
      sessionNote:
        "Draft edits stay temporarily in this browser session only and are never sent to any external server.",
      topics: {
        job: {
          code: "01",
          label: "Recruitment",
          hint: "Frontend, Full-stack or Software Developer roles (Full-time / Part-time).",
          subject: "Software development opportunity",
          body: "Hi Nguyên Anh,\n\nI'd like to discuss a software development opportunity with you.\n\nCompany:\nPosition:\nWorking arrangement:\nAdditional information:\n\nLooking forward to hearing from you.",
        },
        web: {
          code: "02",
          label: "Web Development",
          hint: "React applications, interactive web experiences or product collaborations.",
          subject: "Website development project inquiry",
          body: "Hi Nguyên Anh,\n\nI'd like to discuss a website or web application project with you.\n\nProject goal:\nScope of work:\nTarget timeline:\nAdditional details:",
        },
        teaching: {
          code: "03",
          label: "Technology Education",
          hint: "Programming instruction, curriculum authoring or educational workshops.",
          subject: "Technology education collaboration",
          body: "Hi Nguyên Anh,\n\nI'd like to talk about a technology education or programming instruction opportunity.\n\nTopic / curriculum:\nStudent group:\nTeaching format:\nExpected schedule:",
        },
        lab: {
          code: "04",
          label: "Robotics & IoT",
          hint: "Educational robotics, interactive simulations or embedded learning projects.",
          subject: "Robotics and IoT discussion",
          body: "Hi Nguyên Anh,\n\nI'd like to connect about a learning or educational idea related to robotics or embedded systems.\n\nIdea:\nCollaboration scope:\nAdditional details:",
        },
        creative: {
          code: "05",
          label: "Creative Collaboration",
          hint: "Music, photography, student film collaboration or creative coding experiments.",
          subject: "Creative project collaboration",
          body: "Hi Nguyên Anh,\n\nI'd like to discuss a creative collaboration involving music, visuals or interactive web technology.\n\nConcept:\nSuggested role:\nTarget timeline:",
        },
      },
    },
    collaboration: {
      kicker: "02 / COLLABORATION",
      heading: "What could we build together?",
      lead: "Select an area to inspect collaboration scope and switch the postcard template without losing any customized text you already wrote.",
      selectorAria: "Select a collaboration area",
      useInPostcard: "Draft with this topic",
      availabilityKicker: "Location & Working Arrangements",
      availabilitySummary:
        "Based in Hanoi (Onsite / Hybrid / Remote) · Open to Vietnamese and international English-speaking teams.",
      items: [
        {
          id: "software",
          topicId: "job",
          code: "01",
          title: "Frontend & Full-stack Development",
          tag: "Primary Focus",
          summary:
            "Maintainable React interfaces paired with backend API integration, database workflows and real-time web applications.",
          points: [
            "Frontend Developer, Full-stack Developer & Software Developer roles",
            "React, JavaScript, Tailwind CSS, REST APIs & WebSocket state",
            "Full-time, part-time or product engineering collaboration",
          ],
        },
        {
          id: "interactive-web",
          topicId: "web",
          code: "02",
          title: "Interactive Web Experiences",
          tag: "Freelance & Product",
          summary:
            "Creative websites, interactive technical demonstrations, editorial storytelling and lightweight browser simulations.",
          points: [
            "Product showcases, personal brand sites and restrained motion craft",
            "Accessible SVG & Canvas visualizers tuned for smooth performance",
            "Freelance web builds or early product prototyping",
          ],
        },
        {
          id: "education",
          topicId: "teaching",
          code: "03",
          title: "Technology Education",
          tag: "Teaching",
          summary:
            "Hands-on programming instruction, curriculum design, lesson slide authoring and visual explanations for learners.",
          points: [
            "Programming classes from visual foundations to web development",
            "Structured lesson plans, slide decks and browser teaching aids",
            "Workshops and introductory coding & AI education",
          ],
        },
        {
          id: "robotics-iot",
          topicId: "lab",
          code: "04",
          title: "Robotics & IoT Exploration",
          tag: "Learning & Education",
          summary:
            "Educational robotics sessions, browser sensor simulations and self-directed hardware experiments with Arduino and ESP32.",
          points: [
            "Visual browser demonstrations explaining sensor-driven control logic",
            "Learning-focused prototypes connecting web UIs with IoT devices",
            "Open knowledge sharing rooted in honest ongoing exploration",
          ],
        },
        {
          id: "creative-collab",
          topicId: "creative",
          code: "05",
          title: "Creative Collaboration",
          tag: "Music & Visuals",
          summary:
            "Music sessions (guitar, piano, vocals), student photography/cinematography collaboration and interactive creative coding.",
          points: [
            "Live music performances, rehearsals and student music collaborations",
            "Photography, lighting, camera operation and editing on creative sets",
            "Experimental web pieces blending audio, visuals and engineering",
          ],
        },
      ],
    },
  },
};

export function getContactStudioLocale(lang = "vi") {
  return lang === "en" ? CONTACT_STUDIO_LOCALES.en : CONTACT_STUDIO_LOCALES.vi;
}
