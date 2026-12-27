/**
 * Route-scoped bilingual editorial dictionary exclusively for lazy-loaded `/about`.
 * Keeps the Homepage entry JS lean while maintaining strict 100% VI <-> EN parity
 * (verified by scripts/test-about-content.mjs).
 */

export const ABOUT_PROFILE_LOCALES = {
  vi: {
    hero: {
      kicker: "01 / HỒ SƠ CÁ NHÂN",
      locationBadge: "HÀ NỘI, VIỆT NAM",
      greeting: "Xin chào, tôi là",
      displayName: "Nguyên Anh.",
      tagline: "Nguyên Anh. Một con người, nhiều thế giới.",
      roles: ["Full-stack Developer (thiên về Frontend)", "Giảng viên lập trình"],
      nicknameLabel: "Biệt danh",
      introPrimary:
        "Tôi sinh ra và lớn lên tại Hà Nội. Tôi phát triển ứng dụng web, giảng dạy lập trình và đang khám phá cách kết nối phần mềm với thế giới vật lý.",
      introSecondary:
        "Ngoài công việc, bạn có thể tìm thấy tôi bên cây guitar, trước những phím đàn hoặc phía sau máy quay.",
      primaryCta: "Khám phá hành trình",
      secondaryCta: "Xem dự án",
      portraitFallbackLabel: "Bản sắc cá nhân · Hà Nội",
      portraitFallbackCaption:
        "Hồ Hoàn Kiếm lúc hoàng hôn — khung cảnh khởi nguồn cho hành trình học nhạc, chụp ảnh và viết phần mềm của tôi. Thử chuyển thời điểm trong ngày ở chương tiếp theo.",
      portraitNavAria: "Chuyển đổi ảnh chân dung",
      portraitPrev: "Ảnh trước",
      portraitNext: "Ảnh tiếp theo",
      identityCard: {
        originLabel: "Xuất thân",
        originValue: "Hà Nội · Sinh năm 2004",
        focusLabel: "Trọng tâm hiện tại",
        focusValue: "Frontend & Full-stack Web",
        exploringLabel: "Đang mở rộng",
        exploringValue: "Embedded, IoT & Robotics giáo dục",
      },
    },
    hanoi: {
      kicker: "01 / HÀ NỘI — NƠI MỌI THỨ BẮT ĐẦU",
      heading: "Hà Nội, nơi tôi lớn lên.",
      body: "Hà Nội là nơi tôi sinh ra và lớn lên. Đây cũng là nơi tôi bắt đầu học nhạc, tìm hiểu lập trình và có những trải nghiệm đầu tiên với nhiếp ảnh, điện ảnh.",
      lakeCaption: "Hồ Hoàn Kiếm · Tháp Rùa, Hà Nội",
      timeGroupAria: "Chọn thời điểm trong ngày cho khung cảnh Hà Nội",
      independentNote:
        "Thời điểm khung cảnh độc lập với giao diện Sáng / Tối của trang web.",
      modes: {
        day: {
          label: "Buổi sáng",
          short: "Sáng",
          atmosphere: "Ánh sáng sớm dịu nhẹ, bầu trời trong và mặt hồ phẳng lặng soi bóng Tháp Rùa.",
        },
        dusk: {
          label: "Hoàng hôn",
          short: "Hoàng hôn",
          atmosphere: "Sắc cam ấm hòa tím dịu cuối ngày — khung giờ gợi nhiều cảm hứng nhất cho nhiếp ảnh và âm nhạc.",
        },
        night: {
          label: "Buổi tối",
          short: "Buổi tối",
          atmosphere: "Trời xanh thẫm, ánh đèn phố xa và những gợn sáng yên tĩnh trên mặt hồ.",
        },
      },
    },
    journey: {
      kicker: "02 / HÀNH TRÌNH CÁ NHÂN",
      heading: "Hành trình của tôi.",
      lead: "Mỗi cột mốc từ năm 2004 đến hiện tại kết nối dần kỹ thuật phần mềm, giáo dục công nghệ và những sở thích sáng tạo.",
      controlsHint: "Chọn năm hoặc dùng phím mũi tên trái / phải để di chuyển giữa các cột mốc.",
      railAria: "Các mốc thời gian trong hành trình cá nhân",
      prevLabel: "Cột mốc trước",
      nextLabel: "Cột mốc tiếp",
      presentShort: "Hiện tại",
      illustrationNote: "Minh họa biểu tượng nguyên bản cho cột mốc — không phải tư liệu ảnh chụp.",
      categories: {
        identity: "Khởi nguồn",
        creative: "Nghệ thuật",
        education: "Học vấn & Giáo dục",
        career: "Kinh nghiệm",
        direction: "Định hướng hiện tại",
      },
      milestones: {
        "hanoi-origin": {
          dateDisplay: "2004",
          title: "Sinh ra và lớn lên tại Hà Nội",
          body: "Khởi đầu hành trình tại Hà Nội — môi trường nuôi dưỡng thói quen quan sát bình tĩnh, tập trung và cởi mở với nhiều lĩnh vực từ kỹ thuật đến nghệ thuật.",
          detail: "Hà Nội, Việt Nam",
          linkLabel: "",
        },
        piano: {
          dateDisplay: "2015",
          title: "Bắt đầu với Piano",
          body: "Làm quen với phím đàn và nhạc lý từ năm 2015. Đây là nền tảng cảm âm đầu tiên và vẫn là một trong hai nhạc cụ gắn bó nhất của tôi đến hôm nay.",
          detail: "Âm nhạc · Piano",
          linkLabel: "Thử phím đàn tại trang Nghệ thuật",
        },
        photography: {
          dateDisplay: "2017",
          title: "Khám phá nhiếp ảnh từ thời phổ thông",
          body: "Cầm máy ảnh từ khoảng năm 2017, bắt đầu với chân dung, tĩnh vật, thể thao, kiến trúc và phong cảnh trước khi mở rộng sang sân khấu và hậu trường.",
          detail: "Nhiếp ảnh · Khung hình & Ánh sáng",
          linkLabel: "Thử mô phỏng máy ảnh",
        },
        guitar: {
          dateDisplay: "2021",
          title: "Mở rộng sang Guitar Acoustic & Electric",
          body: "Năm 2021, tôi bắt đầu chơi guitar mộc lẫn guitar điện, kết hợp hát, cajón và tham gia biểu diễn trực tiếp cùng ban nhạc sinh viên.",
          detail: "Guitar Acoustic & Electric · Sân khấu",
          linkLabel: "Khám phá phòng thu âm nhạc",
        },
        "university-film": {
          dateDisplay: "2023",
          title: "Đại học CMC & các đoàn phim sinh viên",
          body: "Bắt đầu theo học ngành Công nghệ thông tin và truyền thông (chuyên ngành Kỹ thuật phần mềm) tại Đại học CMC. Cùng năm đó, tôi tham gia các đoàn phim sinh viên ở vai trò Gaffer, Assistant Camera, Camera Operator, chụp hậu trường và dựng phim.",
          detail: "Đại học CMC · Gaffer / Camera / Dựng phim",
          linkLabel: "Xem các dự án phần mềm",
        },
        "rikkeisoft-ielts": {
          dateDisplay: "2024",
          title: "Thực tập tại Rikkeisoft & IELTS Academic 6.0",
          body: "Hoàn thành kỳ thực tập Software Developer Intern tại Công ty Cổ phần Rikkeisoft (08/2024 – 11/2024) với React, Spring Boot, Git, SQL Server và Redis; đồng thời đạt chứng chỉ IELTS Academic Overall 6.0 (British Council).",
          detail: "08/2024 – 11/2024 · Full-stack Intern & IELTS 6.0",
          linkLabel: "Xem năng lực phát triển web",
        },
        "teaching-club": {
          dateDisplay: "09/2026",
          title: "Giảng viên lập trình & Chủ nhiệm CLB âm nhạc sinh viên",
          body: "Bắt đầu công việc giảng dạy lập trình bán thời gian cho học sinh 4–18 tuổi, biên soạn 6 khóa học, 6 bộ giáo trình/giáo án và 20 bài giảng slide cùng hỗ trợ robotics. Cùng tháng 09/2026, tôi đảm nhận vai trò chủ nhiệm câu lạc bộ âm nhạc sinh viên (~17–20 thành viên).",
          detail: "09/2026 – Hiện tại · Giáo dục công nghệ & Dẫn dắt CLB",
          linkLabel: "Xem trang Giảng dạy",
        },
        "cmc-completion": {
          dateDisplay: "11/2026",
          title: "Hoàn thành chương trình Đại học CMC & Đồ án EMS-CAD",
          body: "Hoàn thành toàn bộ chương trình đào tạo tại Đại học CMC (hiện đang chờ cấp bằng). Trong đồ án tốt nghiệp EMS-CAD, tôi phụ trách phát triển toàn bộ giao diện web cho 3 vai trò Admin, Dispatcher, Provider và tham gia triển khai.",
          detail: "Đã hoàn thành chương trình · Đang chờ cấp bằng",
          linkLabel: "Đọc hồ sơ đồ án EMS-CAD",
        },
        present: {
          dateDisplay: "Hiện tại",
          title: "Phát triển Web Full-stack, Giảng dạy & Mở rộng Phần cứng",
          body: "Tập trung sâu vào phát triển web Frontend & Full-stack song song với giảng dạy lập trình, đồng thời chủ động tìm hiểu Hệ thống nhúng, IoT, giáo dục Robotics và công nghệ sáng tạo.",
          detail: "Sẵn sàng trao đổi cơ hội phát triển sản phẩm & nghề nghiệp",
          linkLabel: "Kết nối với tôi",
        },
      },
    },
    experience: {
      kicker: "03 / HỌC VẤN & KINH NGHIỆM",
      heading: "Học vấn và kinh nghiệm.",
      lead: "Tóm tắt trực diện quá trình đào tạo, thực tập doanh nghiệp, giảng dạy và ngoại ngữ — tách bạch rõ phạm vi đóng góp cá nhân.",
      educationGroup: "Đào tạo & Chứng chỉ",
      workGroup: "Kinh nghiệm làm việc",
      detailsExpand: "Xem chi tiết phạm vi công việc",
      detailsCollapse: "Thu gọn chi tiết",
      capstoneLabel: "Đồ án tốt nghiệp",
      capstoneLink: "Xem case study EMS-CAD",
      teachingLink: "Xem chi tiết trang Giảng dạy",
      cmc: {
        period: "2023 – 11/2026",
        institution: "Đại học CMC",
        field: "Ngành: Công nghệ thông tin và truyền thông",
        specialization: "Chuyên ngành: Kỹ thuật phần mềm",
        status: "Đã hoàn thành chương trình · Đang chờ cấp bằng",
        capstoneTitle:
          "EMS-CAD — Xây dựng hệ thống quản lý y tế và điều phối cấp cứu thời gian thực bằng Spring Boot và React Native",
        capstoneContribution:
          "Đóng góp cá nhân: phát triển toàn bộ web frontend cho 3 phân hệ Admin, Dispatcher, Provider và tham gia triển khai (không phải trưởng nhóm; phần backend, ứng dụng di động, AI và thiết kế cơ sở dữ liệu do thành viên khác đảm nhiệm).",
      },
      ielts: {
        period: "2024",
        title: "IELTS Academic",
        overall: "Overall 6.0",
        issuer: "British Council · 2024",
        note: "Sử dụng cho việc đọc tài liệu kỹ thuật và làm việc trong môi trường tiếng Anh.",
      },
      rikkeisoft: {
        period: "08/2024 – 11/2024",
        company: "Công ty Cổ phần Rikkeisoft",
        role: "Software Developer Intern",
        summary:
          "Thực tập phát triển phần mềm với React và Spring Boot, làm quen với quy trình sử dụng Git và phát triển ứng dụng web full-stack.",
        stack: ["React", "Spring Boot", "Git", "SQL Server", "Redis"],
      },
      teaching: {
        period: "09/2026 – Hiện tại",
        company: "Đơn vị giáo dục công nghệ tư nhân",
        role: "Giảng viên lập trình · Bán thời gian",
        summary:
          "Trực tiếp giảng dạy lập trình cho học sinh 4–18 tuổi, xây dựng học liệu và hỗ trợ hoạt động giáo dục robotics.",
        metricsNote: "Hoạt động học liệu đã thực hiện (các hạng mục độc lập, không cộng dồn):",
        metrics: [
          "6 khóa học đã xây dựng",
          "6 bộ giáo trình / giáo án",
          "20 bài giảng / bộ slide",
        ],
      },
    },
    disciplines: {
      kicker: "04 / NĂM THẾ GIỚI",
      heading: "Những mảnh ghép tạo nên tôi.",
      lead: "Năm lĩnh vực không đứng tách rời nhau — kỹ thuật phần mềm tạo nền tảng hệ thống, giáo dục rèn tư duy diễn giải, phần cứng mở rộng góc nhìn vật lý và nghệ thuật nuôi dưỡng cảm nhận con người.",
      selectorAria: "Chọn một khía cạnh cá nhân để xem góc nhìn tương ứng",
      tierLabels: {
        core: "Thế mạnh cốt lõi",
        active: "Thực hành song song",
        exploring: "Đang khám phá sâu",
      },
      items: [
        {
          id: "development",
          code: "01",
          name: "Lập trình & Phần mềm",
          short: "Developer",
          tier: "core",
          accent: "coding",
          statement:
            "Tôi thích biến ý tưởng thành những ứng dụng mà người khác có thể trực tiếp sử dụng.",
          detail:
            "Ưu tiên trải nghiệm frontend mạch lạc, kiến trúc component dễ bảo trì và hiểu rõ cách frontend kết nối với API, cơ sở dữ liệu cùng luồng dữ liệu thời gian thực.",
          cta: "Khám phá trang Lập trình",
        },
        {
          id: "robotics",
          code: "02",
          name: "Robotics",
          short: "Robotics",
          tier: "exploring",
          accent: "robotics",
          statement:
            "Robotics cho tôi một cách trực quan để kết nối lập trình với chuyển động và hoạt động giảng dạy.",
          detail:
            "Sử dụng mô hình mô phỏng động cơ và cảm biến khoảng cách để giúp học sinh quan sát trực tiếp cách thuật toán điều khiển phản ứng ngoài đời thực.",
          cta: "Xem phòng thí nghiệm Robotics",
        },
        {
          id: "embedded",
          code: "03",
          name: "Hệ thống nhúng & IoT",
          short: "Embedded",
          tier: "exploring",
          accent: "embedded",
          statement:
            "Tôi đang tìm hiểu cách phần mềm tương tác với cảm biến, vi điều khiển và các thiết bị.",
          detail:
            "Chủ động tự học C/C++, Arduino, ESP32 và kiến trúc kết nối thiết bị nhà thông minh — giữ rõ ranh giới trung thực giữa giai đoạn học tập và năng lực phần mềm cốt lõi.",
          cta: "Xem hành trình Hệ thống nhúng",
        },
        {
          id: "teaching",
          code: "04",
          name: "Giáo dục công nghệ",
          short: "Educator",
          tier: "active",
          accent: "teaching",
          statement:
            "Tôi thích tìm những cách giải thích đơn giản để người học có thể tự thử và hiểu một khái niệm.",
          detail:
            "Biến các khái niệm vòng lặp, thuật toán và AI nhập môn thành thí nghiệm trực quan cho học sinh từ 4 đến 18 tuổi.",
          cta: "Mở trang Giảng dạy",
        },
        {
          id: "creative",
          code: "05",
          name: "Nghệ thuật & Điện ảnh",
          short: "Artist",
          tier: "active",
          accent: "creative",
          statement:
            "Âm nhạc, nhiếp ảnh và điện ảnh là những cách khác để tôi thể hiện sự sáng tạo.",
          detail:
            "Từ cảm nhận nhịp điệu của guitar, piano đến tư duy ánh sáng và bố cục trên phim trường — tất cả quay lại nuôi dưỡng sự tinh tế trong từng giao diện tôi thiết kế.",
          cta: "Ghé thăm trang Nghệ thuật",
        },
      ],
    },
    interests: {
      kicker: "05 / NGOÀI GIỜ LÀM VIỆC",
      heading: "Ngoài những giờ làm việc.",
      lead: "Một vài thói quen và góc giải trí giúp tôi giữ tinh thần thoải mái, tập trung và cân bằng giữa công việc kỹ thuật với đời sống thường ngày.",
      selectorAria: "Chọn một sở thích cá nhân để đọc chia sẻ ngắn",
      leadershipKicker: "Cộng đồng sinh viên · 09/2026 – Hiện tại",
      leadershipRole: "Chủ nhiệm câu lạc bộ âm nhạc sinh viên",
      leadershipMeta: "Quy mô khoảng 17–20 thành viên",
      leadershipSummary:
        "Phối hợp điều hành hoạt động câu lạc bộ, hỗ trợ lịch tập luyện, hướng dẫn thành viên và tổ chức các chương trình biểu diễn trực tiếp.",
      creativeLink: "Xem góc Âm nhạc & Điện ảnh",
      items: [
        {
          id: "guitar",
          group: "Âm nhạc",
          label: "Guitar & Piano",
          note: "Chơi guitar acoustic, guitar điện, piano, cajón và hát cùng ban nhạc là cách tự nhiên nhất để tôi nạp lại năng lượng sau những giờ tập trung viết code.",
          linkToCreative: true,
        },
        {
          id: "camera",
          group: "Hình ảnh",
          label: "Nhiếp ảnh & Phim trường",
          note: "Chụp ảnh bằng Canon/Sony, tìm hiểu ánh sáng 3 điểm và tham gia hậu trường các đoàn phim sinh viên giúp tôi rèn đôi mắt quan sát bố cục và nhịp điệu.",
          linkToCreative: true,
        },
        {
          id: "badminton",
          group: "Thể thao",
          label: "Cầu lông",
          note: "Vận động nhanh, đòi hỏi phản xạ và nhịp thở đều — cách hiệu quả để rời khỏi màn hình và giữ thể lực ổn định.",
          linkToCreative: false,
        },
        {
          id: "basketball",
          group: "Thể thao",
          label: "Bóng rổ",
          note: "Yêu thích cảm giác phối hợp đồng đội, di chuyển theo nhịp và tinh thần tích cực trên sân.",
          linkToCreative: false,
        },
        {
          id: "billiards",
          group: "Thể thao",
          label: "Bi-a",
          note: "Một bộ môn đòi hỏi sự điềm tĩnh, tính toán góc đánh và kiểm soát lực chính xác — khá giống cách tôi tiếp cận những chi tiết nhỏ trong lập trình.",
          linkToCreative: false,
        },
        {
          id: "drinks",
          group: "Đời sống",
          label: "Nấu ăn & Pha chế đồ uống",
          note: "Thích tự tay nấu ăn và pha chế đồ uống đơn giản cho những buổi nghỉ ngơi hay trò chuyện cùng bạn bè.",
          linkToCreative: false,
        },
        {
          id: "gaming",
          group: "Giải trí",
          label: "Chơi game",
          note: "Dành thời gian giải trí cùng bạn bè qua các tựa game giúp thư giãn đầu óc và giữ tinh thần thoải mái sau những tuần làm việc tập trung.",
          linkToCreative: false,
        },
        {
          id: "travel",
          group: "Khám phá",
          label: "Du lịch & Đọc sách",
          note: "Đi đến những vùng đất mới và đọc chọn lọc những cuốn sách hay giúp tôi mở rộng góc nhìn ngoài chuyên ngành kỹ thuật.",
          linkToCreative: false,
        },
      ],
    },
    gallery: {
      kicker: "06 / KHUNG HÌNH CÁ NHÂN",
      heading: "Khoảnh khắc đã chọn lọc.",
      lead: "Bộ sưu tập ảnh cá nhân được phân loại theo chủ đề, hỗ trợ xem phóng lớn và điều hướng bằng bàn phím.",
      openLabel: "Xem ảnh kích thước lớn",
      closeLabel: "Đóng xem ảnh",
      prevLabel: "Ảnh trước",
      nextLabel: "Ảnh tiếp theo",
    },
    closing: {
      kicker: "06 / CHẶNG ĐƯỜNG TIẾP THEO",
      heading: "Chặng đường tiếp theo.",
      bodyPrimary:
        "Tôi muốn tiếp tục phát triển chuyên môn lập trình, đặc biệt ở frontend và full-stack, đồng thời tìm hiểu sâu hơn về hệ thống nhúng, IoT và robotics.",
      bodySecondary:
        "Tôi luôn sẵn sàng trao đổi về những cơ hội phát triển sản phẩm, công việc lập trình và hợp tác giáo dục.",
      primaryCta: "Kết nối với tôi",
      secondaryCta: "Khám phá dự án",
      availability: {
        rolesLabel: "Vị trí quan tâm",
        rolesValue: "Frontend Developer · Full-stack Developer · Software Developer",
        modesLabel: "Hình thức hợp tác",
        modesValue:
          "Toàn thời gian · Bán thời gian · Freelance · Hợp tác sản phẩm · Giảng dạy",
        locationLabel: "Khu vực & Môi trường",
        locationValue:
          "Hà Nội (Onsite / Hybrid / Remote) · Doanh nghiệp Việt Nam & quốc tế",
      },
    },
  },
  en: {
    hero: {
      kicker: "01 / PERSONAL PROFILE",
      locationBadge: "HANOI, VIETNAM",
      greeting: "Hi, I’m",
      displayName: "Nguyên Anh.",
      tagline: "Nguyên Anh. Many interests, one journey.",
      roles: ["Full-stack Developer (Frontend-focused)", "Programming Instructor"],
      nicknameLabel: "Nickname",
      introPrimary:
        "Born and raised in Hanoi, I build web applications, teach programming and explore how software connects with the physical world.",
      introSecondary:
        "Away from code, I spend time with a guitar, a piano or behind the camera.",
      primaryCta: "Explore my journey",
      secondaryCta: "Explore projects",
      portraitFallbackLabel: "Personal Identity · Hanoi",
      portraitFallbackCaption:
        "Hoàn Kiếm Lake at dusk — the city where my paths in music, photography and software engineering began. Switch times of day in the chapter below.",
      portraitNavAria: "Switch portrait images",
      portraitPrev: "Previous portrait",
      portraitNext: "Next portrait",
      identityCard: {
        originLabel: "Based in",
        originValue: "Hanoi · Born 2004",
        focusLabel: "Primary focus",
        focusValue: "Frontend & Full-stack Web",
        exploringLabel: "Exploring",
        exploringValue: "Embedded, IoT & Robotics Education",
      },
    },
    hanoi: {
      kicker: "01 / HANOI — WHERE IT STARTED",
      heading: "Hanoi, where I grew up.",
      body: "Hanoi is where I was born and raised. It is also where I began learning music, studying software development and having my first experiences with photography and filmmaking.",
      lakeCaption: "Hoàn Kiếm Lake · Turtle Tower, Hanoi",
      timeGroupAria: "Select time of day for the Hanoi illustration",
      independentNote:
        "Scene lighting stays independent from your Dark or Light website theme.",
      modes: {
        day: {
          label: "Morning",
          short: "Morning",
          atmosphere: "Soft morning light, calm skies and clear reflections across Hoàn Kiếm Lake.",
        },
        dusk: {
          label: "Sunset",
          short: "Sunset",
          atmosphere: "Warm amber fading into muted dusk violet — my favorite lighting window for photography and music.",
        },
        night: {
          label: "Night",
          short: "Night",
          atmosphere: "Deep evening blue, distant city lights and quiet reflections rippling across the water.",
        },
      },
    },
    journey: {
      kicker: "02 / MY JOURNEY",
      heading: "My journey.",
      lead: "Every verified milestone from 2004 to today connects software engineering, technology education and creative practice.",
      controlsHint: "Select a year or use Left / Right arrow keys to step through the timeline.",
      railAria: "Personal journey milestones",
      prevLabel: "Previous milestone",
      nextLabel: "Next milestone",
      presentShort: "Present",
      illustrationNote: "Original symbolic motif for this milestone — not a personal photograph.",
      categories: {
        identity: "Roots",
        creative: "Creative",
        education: "Education",
        career: "Experience",
        direction: "Current Focus",
      },
      milestones: {
        "hanoi-origin": {
          dateDisplay: "2004",
          title: "Born and raised in Hanoi",
          body: "Growing up in Hanoi shaped a calm, focused and curious mindset — comfortable bridging structured engineering work with human, creative pursuits.",
          detail: "Hanoi, Vietnam",
          linkLabel: "",
        },
        piano: {
          dateDisplay: "2015",
          title: "Starting with Piano",
          body: "Began learning piano and musical foundations in 2015. Alongside guitar, it remains one of the two instruments closest to my creative routine.",
          detail: "Music · Piano",
          linkLabel: "Try the interactive piano",
        },
        photography: {
          dateDisplay: "2017",
          title: "Exploring Photography",
          body: "Picked up a camera around 2017 during school years, practicing portraits, objects, sports, architecture and landscapes before moving into live stages and behind-the-scenes work.",
          detail: "Photography · Light & Framing",
          linkLabel: "Try the camera simulator",
        },
        guitar: {
          dateDisplay: "2021",
          title: "Acoustic & Electric Guitar",
          body: "Started playing both acoustic and electric guitar in 2021 alongside vocals, cajón and live student band performances.",
          detail: "Acoustic & Electric Guitar · Live Sets",
          linkLabel: "Visit the music studio",
        },
        "university-film": {
          dateDisplay: "2023",
          title: "CMC University & Student Filmmaking",
          body: "Entered CMC University studying Information and Communication Technology with a Software Engineering specialization. The same year, I joined student film crews as Gaffer, Assistant Camera, Camera Operator, BTS photographer and editor.",
          detail: "CMC University · Gaffer / Camera / Editing",
          linkLabel: "Explore software projects",
        },
        "rikkeisoft-ielts": {
          dateDisplay: "2024",
          title: "Rikkeisoft Internship & IELTS Academic 6.0",
          body: "Completed a Software Developer Internship at Rikkeisoft (August – November 2024) working with React, Spring Boot, Git, SQL Server and Redis, and earned IELTS Academic Overall 6.0 from the British Council.",
          detail: "Aug – Nov 2024 · Full-stack Intern & IELTS 6.0",
          linkLabel: "Inspect development work",
        },
        "teaching-club": {
          dateDisplay: "09/2026",
          title: "Programming Instructor & Music Club President",
          body: "Started teaching programming part-time for students aged 4–18 — developing 6 courses, 6 curricula/lesson-plan sets and 20 slide decks while supporting robotics education. In September 2026, I also took on leadership as president of a student music club (~17–20 members).",
          detail: "Sep 2026 – Present · Tech Education & Club Leadership",
          linkLabel: "Visit the Teaching page",
        },
        "cmc-completion": {
          dateDisplay: "11/2026",
          title: "Completing CMC University & EMS-CAD Capstone",
          body: "Completed the academic program at CMC University (official degree issuance pending). For the EMS-CAD graduation project, I built the complete web frontend for Admin, Dispatcher and Provider roles and participated in deployment.",
          detail: "Program completed · Degree pending",
          linkLabel: "Read EMS-CAD case study",
        },
        present: {
          dateDisplay: "Present",
          title: "Frontend / Full-stack Growth, Teaching & Hardware Exploration",
          body: "Focused on building thoughtful frontend and full-stack web software alongside teaching programming, while continuing self-directed study in Embedded Systems, IoT, Robotics education and creative technology.",
          detail: "Open to product development, engineering roles and educational collaboration",
          linkLabel: "Get in touch",
        },
      },
    },
    experience: {
      kicker: "03 / EDUCATION & EXPERIENCE",
      heading: "Education & experience.",
      lead: "A clear overview of academic preparation, software internship, programming instruction and English qualification — with exact personal scope.",
      educationGroup: "Academic & Certification",
      workGroup: "Work Experience",
      detailsExpand: "View responsibility details",
      detailsCollapse: "Hide details",
      capstoneLabel: "Graduation project",
      capstoneLink: "Open EMS-CAD case study",
      teachingLink: "Explore Teaching page",
      cmc: {
        period: "2023 – Nov 2026",
        institution: "CMC University",
        field: "Major: Information and Communication Technology",
        specialization: "Specialization: Software Engineering",
        status: "Program completed · Degree pending",
        capstoneTitle:
          "EMS-CAD — Real-Time Healthcare Management & Emergency Dispatch System (Spring Boot & React Native)",
        capstoneContribution:
          "Personal scope: built the complete web frontend for Admin, Dispatcher and Provider roles and participated in deployment (not team leader; backend, mobile app, AI module and database design were owned by teammates).",
      },
      ielts: {
        period: "2024",
        title: "IELTS Academic",
        overall: "Overall 6.0",
        issuer: "British Council · 2024",
        note: "Applied in technical documentation reading and English-speaking professional collaboration.",
      },
      rikkeisoft: {
        period: "Aug 2024 – Nov 2024",
        company: "Rikkeisoft Corporation",
        role: "Software Developer Intern",
        summary:
          "Software development internship working with React and Spring Boot, Git team workflows and full-stack web application development.",
        stack: ["React", "Spring Boot", "Git", "SQL Server", "Redis"],
      },
      teaching: {
        period: "Sep 2026 – Present",
        company: "Private Technology Education Organization",
        role: "Programming Instructor · Part-time",
        summary:
          "Teach programming to students aged 4–18, author learning curricula and support hands-on robotics instruction.",
        metricsNote: "Verified curriculum outputs (separate non-cumulative metrics):",
        metrics: [
          "6 courses developed",
          "6 curricula / lesson-plan sets",
          "20 lesson slide decks",
        ],
      },
    },
    disciplines: {
      kicker: "04 / FIVE SIDES OF ME",
      heading: "The different sides of me.",
      lead: "These five worlds reinforce one another — software engineering provides structure, teaching sharpens clarity, hardware grounds code in the physical world, and the arts keep interfaces human.",
      selectorAria: "Select a personal discipline perspective",
      tierLabels: {
        core: "Core Strength",
        active: "Active Practice",
        exploring: "Actively Exploring",
      },
      items: [
        {
          id: "development",
          code: "01",
          name: "Software Development",
          short: "Developer",
          tier: "core",
          accent: "coding",
          statement:
            "I enjoy turning ideas into applications that people can actually pick up and use.",
          detail:
            "Focused on clean frontend craft, maintainable React architecture and dependable full-stack integration across APIs, databases and real-time interfaces.",
          cta: "Explore Development",
        },
        {
          id: "robotics",
          code: "02",
          name: "Robotics",
          short: "Robotics",
          tier: "exploring",
          accent: "robotics",
          statement:
            "Robotics gives me a tangible way to connect code with physical movement and teaching.",
          detail:
            "Interactive motor and sensor simulations make conditional logic and feedback loops concrete for students and curious visitors.",
          cta: "Open Robotics Lab",
        },
        {
          id: "embedded",
          code: "03",
          name: "Embedded Systems & IoT",
          short: "Embedded",
          tier: "exploring",
          accent: "embedded",
          statement:
            "I am exploring how software interacts with sensors, microcontrollers and everyday devices.",
          detail:
            "Learning C/C++, Arduino, ESP32 and connected-home concepts step by step while keeping a clear boundary between core web strengths and hardware study.",
          cta: "Visit Embedded Systems",
        },
        {
          id: "teaching",
          code: "04",
          name: "Technology Education",
          short: "Educator",
          tier: "active",
          accent: "teaching",
          statement:
            "I enjoy finding simple explanations so learners can test an idea themselves and truly grasp it.",
          detail:
            "Turning loops, algorithms and introductory AI into hands-on visual experiments for students aged 4 to 18.",
          cta: "Visit Teaching",
        },
        {
          id: "creative",
          code: "05",
          name: "Creative Arts & Film",
          short: "Artist",
          tier: "active",
          accent: "creative",
          statement:
            "Music, photography and filmmaking are other ways I explore rhythm, light and expression.",
          detail:
            "Playing guitar and piano or lighting a student film set continuously sharpens my eye for pacing, contrast and framing on the web.",
          cta: "Explore Creative Arts",
        },
      ],
    },
    interests: {
      kicker: "05 / LIFE OUTSIDE WORK",
      heading: "Life outside work.",
      lead: "A curated set of everyday habits and pursuits that keep my work grounded, energetic and enjoyable.",
      selectorAria: "Select a personal interest to read a short note",
      leadershipKicker: "Student Community · Sep 2026 – Present",
      leadershipRole: "President of a student music club",
      leadershipMeta: "Approx. 17–20 members",
      leadershipSummary:
        "Coordinate club operations, rehearsal schedules, member mentoring and live student music events.",
      creativeLink: "Explore Music & Cinematography",
      items: [
        {
          id: "guitar",
          group: "Music",
          label: "Guitar & Piano",
          note: "Playing acoustic and electric guitar, piano, cajón and singing with other musicians is my favorite way to unwind after deep coding sessions.",
          linkToCreative: true,
        },
        {
          id: "camera",
          group: "Visuals",
          label: "Photography & Film Sets",
          note: "Shooting with Canon/Sony cameras, shaping light and working on student film crews sharpens how I think about framing and rhythm.",
          linkToCreative: true,
        },
        {
          id: "badminton",
          group: "Sports",
          label: "Badminton",
          note: "Fast rallies, footwork and focus — a dependable reset away from the keyboard.",
          linkToCreative: false,
        },
        {
          id: "basketball",
          group: "Sports",
          label: "Basketball",
          note: "I enjoy the pace, teamwork and positive energy of playing pick-up games with friends.",
          linkToCreative: false,
        },
        {
          id: "billiards",
          group: "Sports",
          label: "Billiards",
          note: "Calm focus, angle geometry and controlled touch — surprisingly close to refining small interaction details in software.",
          linkToCreative: false,
        },
        {
          id: "drinks",
          group: "Everyday",
          label: "Cooking & Making Drinks",
          note: "Enjoy preparing simple meals and crafting drinks during relaxed weekends or catch-ups with friends.",
          linkToCreative: false,
        },
        {
          id: "gaming",
          group: "Leisure",
          label: "Gaming",
          note: "Unwinding with games alongside friends is a simple, enjoyable way to recharge after focused stretches of engineering work.",
          linkToCreative: false,
        },
        {
          id: "travel",
          group: "Explore",
          label: "Travel & Reading",
          note: "Exploring new places and reading selected books help me gather fresh perspectives beyond code.",
          linkToCreative: false,
        },
      ],
    },
    gallery: {
      kicker: "06 / PERSONAL FRAMES",
      heading: "Selected moments.",
      lead: "A curated collection of owner-approved photographs with accessible lightbox viewing and keyboard navigation.",
      openLabel: "Inspect full-size photograph",
      closeLabel: "Close photograph",
      prevLabel: "Previous photograph",
      nextLabel: "Next photograph",
    },
    closing: {
      kicker: "06 / LOOKING AHEAD",
      heading: "What’s next.",
      bodyPrimary:
        "I want to continue growing as a frontend and full-stack developer while exploring embedded systems, IoT and robotics in greater depth.",
      bodySecondary:
        "I am always glad to talk about software engineering roles, product collaboration and technology education.",
      primaryCta: "Get in touch",
      secondaryCta: "Explore projects",
      availability: {
        rolesLabel: "Target roles",
        rolesValue: "Frontend Developer · Full-stack Developer · Software Developer",
        modesLabel: "Collaboration types",
        modesValue:
          "Full-time · Part-time · Freelance · Product collaboration · Teaching",
        locationLabel: "Location & Environment",
        locationValue:
          "Hanoi (Onsite / Hybrid / Remote) · Vietnamese & international teams",
      },
    },
  },
};

export function getAboutProfileLocale(lang = "vi") {
  return lang === "en" ? ABOUT_PROFILE_LOCALES.en : ABOUT_PROFILE_LOCALES.vi;
}
