export const PROFILE_META = {
  fullName: "Đào Nguyên Anh",
  email: "daonguyenanhprivate@gmail.com",
  githubUrl: "https://github.com/hiimnanh-gh",
  cvFileName: "Nguyen_Anh_CV.pdf",
  siteUrl: "https://nguyenanh-dev.vercel.app/",
  location: { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" },
  liveDemoUrl: "https://devtools-suite-lac.vercel.app",
};

function createContent(lang) {
  const t = (vi, en) => lang === "vi" ? vi : en;
  const unpublished = {
    repoUrl: null,
    liveUrl: null,
    visibilityNote: t("Liên hệ để trao đổi về mã nguồn.", "Contact me to discuss the source code."),
  };

  return {
    meta: {
      skipToContent: t("Đến nội dung chính", "Skip to content"),
      langSwitchLabel: t("Chọn ngôn ngữ", "Select language"),
      menuOpenLabel: t("Mở trình đơn", "Open menu"),
      menuCloseLabel: t("Đóng trình đơn", "Close menu"),
      cvButtonLabel: t("Xem CV", "View CV"),
      nav: [
        { href: "#works", label: t("Dự án", "Work") },
        { href: "#teaching", label: t("Giảng dạy", "Teaching") },
        { href: "#capabilities", label: t("Năng lực", "Capabilities") },
        { href: "#contact", label: t("Liên hệ", "Contact") },
      ],
    },
    hero: {
      status: t("Đang tìm vị trí thực tập hoặc mới tốt nghiệp", "Open to internships and entry-level roles"),
      headlinePrefix: t("Tôi viết phần mềm,", "I build software,"),
      headlineAccent: t("thử nghiệm", "experiment"),
      headlineSuffix: t("với mạch nhúng và dạy robotics.", "with embedded systems and teach robotics."),
      lead: t(
        "Tôi phát triển ứng dụng web, mô phỏng 3D và dịch vụ backend, đồng thời học lập trình nhúng qua các bài thực hành STM32F4. Tôi dạy học sinh tiểu học lập trình và điều khiển robot.",
        "I build web applications, 3D simulations and backend services, and learn embedded programming through STM32F4 experiments. I teach programming and robotics to elementary school students."
      ),
      primaryCta: t("Xem dự án", "Explore projects"),
      secondaryCta: t("Liên hệ", "Get in touch"),
      positioningStrip: [
        PROFILE_META.location[lang],
        "TypeScript / C11 / Spring Boot",
        t("Giáo dục robotics", "Robotics education"),
      ],
      workbench: {
        modes: {
          solid: t("Khối đặc", "Solid"),
          wireframe: t("Khung dây", "Wireframe"),
          obb: t("Khối đặc", "Solid"),
          pid: t("Khung dây", "Wireframe"),
        },
        obbLabel: t("Khung OBB", "OBB Bounds"),
        explodeLabel: t("Tách chi tiết", "Explode"),
        orbitLabel: t("Góc xoay", "Orbit"),
        resetLabel: t("Đặt lại", "Reset"),
        hintDesktop: t(
          "Kéo để xoay 3D · Trượt để tách cụm khớp Stick'Em",
          "Drag to orbit 3D · Slide to explode Stick'Em joint"
        ),
        hintTouch: t(
          "Trượt thanh bên dưới để xoay & tách cụm khớp 3D",
          "Use sliders below to orbit & explode 3D joint"
        ),
        reducedMotionNote: t(
          "Chế độ tĩnh (giảm chuyển động)",
          "Static schematic (reduced motion)"
        ),
      },
    },
    works: {
      heading: t("Dự án kỹ thuật", "Engineering projects"),
      subtitle: t("Từ va chạm giữa các khối 3D đến vòng điều khiển trên vi điều khiển.", "From 3D collision detection to microcontroller control loops."),
      filters: [
        { id: "all", label: t("Tất cả", "All") },
        { id: "3d-systems", label: t("Mô phỏng 3D", "3D systems") },
        { id: "backend", label: "Backend" },
        { id: "embedded", label: t("Hệ nhúng", "Embedded") },
        { id: "tooling", label: t("Công cụ", "Tooling") },
      ],
      flagship: {
        ...unpublished,
        id: "stickem",
        category: "3d-systems",
        title: "Stick'Em 3D Robotics Assembly Simulator",
        summary: t("Mô phỏng lắp ráp robot trong không gian 3D với thao tác CAD cơ bản.", "A lightweight CAD workflow for assembling robots in 3D."),
        stack: ["TypeScript", "Vite", "Vitest", "Compound OBB", "SAT"],
        architecture: [
          t("Đặt và xoay từng chi tiết trong không gian lắp ráp.", "Position and rotate parts in the assembly space."),
          t("Mô tả mỗi chi tiết bằng nhiều hộp bao có hướng (OBB).", "Represent each part as a compound of oriented bounding boxes (OBBs)."),
          t("Kiểm tra từng cặp hộp bằng định lý trục phân tách (SAT).", "Test box pairs using the separating axis theorem (SAT)."),
        ],
        equation: {
          formula: "|(cB − cA) · n| > rA(n) + rB(n)",
          note: t("Chỉ cần một trục thỏa bất đẳng thức để kết luận hai hộp tách rời. Kiểm tra các pháp tuyến mặt và tích có hướng khác 0 của từng cặp hướng cạnh.", "One separating axis proves the boxes are apart. Test face normals and nonzero cross products of edge directions."),
          legend: [
            { symbol: "cA, cB", label: t("Tâm hai hộp", "Box centers") },
            { symbol: "n", label: t("Trục đơn vị đang xét", "Candidate unit axis") },
            { symbol: "rA(n), rB(n)", label: t("Nửa độ dài hình chiếu mỗi hộp lên n", "Half-lengths of the box projections onto n") },
          ],
        },
      },
      items: [
        {
          ...unpublished,
          id: "ems-cad",
          category: "backend",
          title: "EMS-CAD",
          summary: t("Hệ thống quản lý và điều phối xe cấp cứu với sự hỗ trợ của máy tính.", "Emergency Ambulance Management & Computer-Aided Dispatch"),
          stack: ["Redis"],
          architecture: [
            t("Xử lý yêu cầu điều xe trong lõi hệ thống.", "Handle dispatch requests in the system core."),
            t("Theo dõi vị trí xe và hỗ trợ điều phối bằng Redis.", "Track vehicles and coordinate dispatch with Redis."),
          ],
        },
        {
          ...unpublished,
          id: "qlkhlt",
          category: "backend",
          title: "QLKHLT",
          summary: t("Hệ thống quản lý khóa học lập trình.", "Programming Course Management System"),
          stack: ["Spring Boot", "JWT"],
          architecture: [
            t("Xác thực người dùng trong ứng dụng Spring Boot.", "Authenticate users in Spring Boot."),
            t("Kiểm tra JWT để bảo vệ các API của hệ thống.", "Validate JWTs to protect course management APIs."),
          ],
        },
        {
          ...unpublished,
          id: "stm32-embedded",
          category: "embedded",
          title: "STM32F4 & C11 Embedded Systems Lab",
          summary: t("Thực hành truyền dữ liệu qua CAN và điều khiển đầu ra PWM trên STM32F4.", "Experiments with CAN communication and PWM output on STM32F4."),
          stack: ["STM32F4", "GCC C11", "-Wall -Wextra", "CAN bus", "RingBuffer", "PID", "PWM"],
          architecture: [
            t("Lưu dữ liệu nhận từ CAN vào bộ đệm vòng.", "Buffer incoming CAN data in a ring buffer."),
            t("Tính tín hiệu điều khiển PID theo chu kỳ và cập nhật PWM.", "Compute the PID output at each sample and update PWM."),
          ],
          equation: {
            formula: "u[k] = Kp·e[k] + Ki·Δt·Σ(i=0…k) e[i] + Kd·(e[k] − e[k−1])/Δt",
            note: t("Dạng PID rời rạc với chu kỳ lấy mẫu cố định.", "Discrete PID with a fixed sampling interval."),
            legend: [
              { symbol: "k, i", label: t("Chỉ số mẫu hiện tại và chỉ số cộng dồn", "Current sample and summation index") },
              { symbol: "e", label: t("Giá trị đặt trừ giá trị đo", "Setpoint minus measurement") },
              { symbol: "Δt", label: t("Chu kỳ lấy mẫu", "Sampling interval") },
              { symbol: "Kp, Ki, Kd", label: t("Hệ số tỉ lệ, tích phân và vi phân", "Proportional, integral and derivative gains") },
              { symbol: "u", label: t("Tín hiệu điều khiển", "Control output") },
            ],
          },
        },
        {
          id: "devtools-suite",
          category: "tooling",
          title: "DevTools Suite",
          summary: t("Tám tiện ích tương tác chạy trực tiếp trong trình duyệt.", "Eight interactive utilities that run in the browser."),
          stack: ["React 19", "Vite", "Web Audio API"],
          architecture: [t("Xử lý dữ liệu phía máy khách, bao gồm âm thanh qua Web Audio API.", "Process data locally in the browser, including audio via the Web Audio API.")],
          repoUrl: "https://github.com/hiimnanh-gh/devtools-suite",
          liveUrl: PROFILE_META.liveDemoUrl,
          embeddable: true,
          visibilityNote: null,
        },
      ],
      drawer: {
        close: t("Đóng chi tiết", "Close details"),
        architecture: t("Kiến trúc", "Architecture"),
        equationNote: t("Công thức và ký hiệu", "Equation and symbols"),
        stack: t("Công nghệ", "Stack"),
        viewRepo: t("Xem mã nguồn", "View source"),
        openDemo: t("Mở bản chạy thử", "Open demo"),
        privateRepoNote: unpublished.visibilityNote,
      },
    },
    teaching: {
      heading: t("Lập trình và robotics ở tiểu học", "Elementary programming and robotics"),
      lead: t("Tôi bắt đầu bằng một câu hỏi mà học sinh có thể kiểm chứng: robot sẽ làm gì khi gặp vật cản?", "I start with a question students can test: what will the robot do when it meets an obstacle?"),
      philosophyPoints: [
        t("Cho học sinh xếp thẻ lệnh theo thứ tự trước khi ghép khối trên màn hình.", "Arrange instruction cards in sequence before connecting blocks on screen."),
        t("Để học sinh dự đoán đường đi, chạy thử rồi so sánh với chuyển động thật.", "Ask students to predict a route, run the robot and compare its path with their prediction."),
        t("Mỗi lần thử chỉ đổi một điều kiện để tìm nguyên nhân khi robot đi sai.", "Change one condition at a time to find out why the robot went off course."),
      ],
      roadmapLevels: [
        {
          id: "logic",
          title: t("Logic và khối lệnh", "Foundation logic and visual blocks"),
          description: t("Dùng trình tự và vòng lặp để vẽ hình vuông.", "Draw a square using sequences and loops."),
        },
        {
          id: "sensors",
          title: t("Robot và cảm biến", "Robotics and sensors"),
          description: t("Đọc khoảng cách và dừng robot trước vật cản.", "Read a distance sensor and stop before an obstacle."),
        },
        {
          id: "projects",
          title: t("Thuật toán và dự án nhỏ", "Algorithmic thinking and mini projects"),
          description: t("Chia đường đi thành từng chặng và lập trình robot vượt mê cung.", "Break a route into steps and program the robot to navigate a maze."),
        },
      ],
    },
    capabilities: {
      heading: t("Năng lực", "Capabilities"),
      groups: [
        { id: "web", title: t("Web và mô phỏng 3D", "Web and 3D simulation"), skills: ["TypeScript", "React", "Vite", "Compound OBB", "SAT"] },
        { id: "backend", title: t("Backend và hệ phân tán", "Backend and distributed systems"), skills: ["Spring Boot", "JWT", "Redis", "MySQL", "WebSocket"] },
        { id: "embedded", title: t("Lập trình nhúng C11 / STM32F4", "Embedded C11 / STM32F4"), skills: ["GCC", "CAN bus", "RingBuffer", "PID", "PWM"] },
        { id: "teaching", title: t("Sư phạm và công cụ", "Pedagogy and tooling"), skills: [t("Lập trình khối", "Block programming"), t("Robot và cảm biến", "Robotics and sensors"), "Git", "Vitest", "Postman"] },
      ],
    },
    credentials: {
      heading: t("Học vấn và chứng chỉ", "Education and credentials"),
      items: [
        {
          id: 1,
          type: "education",
          title: t("Cử nhân Công nghệ Thông tin và Truyền thông", "Bachelor of Information & Communications Technology"),
          institution: t("Đại học CMC", "CMC University"),
          period: t("2023 - 2026 (dự kiến)", "2023 - 2026 (expected)"),
          description: t("Chuyên ngành Kỹ thuật Phần mềm. Kiến trúc phần mềm, cấu trúc dữ liệu, thuật toán và cơ sở dữ liệu.", "Software Engineering major. Software architecture, data structures, algorithms and databases."),
          tags: [t("Kỹ thuật Phần mềm", "Software Engineering"), t("Phát triển web", "Web development")],
        },
        {
          id: 2,
          type: "certification",
          title: "IELTS Academic (Overall 6.0)",
          institution: "IDP / British Council",
          period: t("Đã đạt chứng chỉ", "Certified"),
          description: t("Giao tiếp chuyên môn và đọc tài liệu kỹ thuật tiếng Anh.", "Professional communication and technical reading in English."),
          tags: ["IELTS 6.0", t("Tiếng Anh chuyên ngành", "Technical English")],
        },
      ],
    },
    contact: {
      heading: t("Liên hệ", "Contact"),
      lead: t("Gửi email cho tôi để trao đổi về vị trí kỹ sư phần mềm hoặc lớp học robotics.", "Email me about software engineering roles or robotics classes."),
      copyEmailLabel: t("Sao chép email", "Copy email"),
      copiedLabel: t("Đã sao chép", "Copied"),
      emailCopiedToast: t("Đã sao chép địa chỉ email.", "Email address copied."),
      copyFailedToast: t("Không thể sao chép tự động. Hãy chọn và sao chép địa chỉ email.", "Couldn’t copy automatically. Select and copy the email address manually."),
      downloadCvLabel: t("Tải CV", "Download CV"),
      githubLabel: "GitHub",
      footerNote: t("Đào Nguyên Anh · Hà Nội, Việt Nam", "Đào Nguyên Anh · Hanoi, Vietnam"),
    },
    dialogs: {
      cv: {
        title: "CV · Đào Nguyên Anh",
        downloadLabel: t("Tải PDF", "Download PDF"),
        openNewTabLabel: t("Mở trong thẻ mới", "Open in a new tab"),
        mobilePreviewNote: t("Nếu điện thoại không hiển thị CV, hãy mở PDF trong thẻ mới hoặc tải về.", "If the preview is unavailable on your phone, open the PDF in a new tab or download it."),
        closeLabel: t("Đóng CV", "Close CV"),
      },
      liveDemo: {
        title: "DevTools Suite",
        startLabel: t("Chạy thử", "Start demo"),
        fullscreenLabel: t("Toàn màn hình", "Enter fullscreen"),
        exitFullscreenLabel: t("Thoát toàn màn hình", "Exit fullscreen"),
        openExternalLabel: t("Mở ứng dụng trong thẻ mới", "Open app in a new tab"),
        closeLabel: t("Đóng bản chạy thử", "Close demo"),
        loadingLabel: t("Đang tải ứng dụng…", "Loading app…"),
      },
    },
  };
}

export const PORTFOLIO_CONTENT = {
  vi: createContent("vi"),
  en: createContent("en"),
};
