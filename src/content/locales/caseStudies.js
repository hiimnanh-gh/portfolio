/**
 * Route-scoped Bilingual (VI/EN) Case Study Storytelling & Interactive Copy.
 * Imported ONLY by the lazy-loaded ProjectDetailPage chunk so the Homepage
 * and Development overview bundles incur zero additional JavaScript weight.
 *
 * All technical details are verified directly against public GitHub repositories
 * (hiimnanh-gh) and the local portfolio workspace.
 */

const UI_VI = {
  exploreExperience: "Khám phá mô phỏng",
  viewSource: "Xem mã nguồn GitHub",
  readingNavAria: "Mục lục hồ sơ kỹ thuật",
  ownershipFilterAria: "Lọc phạm vi kiến trúc",
  myContributionScope: "Phần tôi phát triển",
  fullSystemScope: "Toàn hệ thống",
  ownerMine: "Tôi phát triển",
  ownerShared: "Phối hợp tích hợp",
  ownerTeam: "Thành viên khác phụ trách",
  traceFlow: "Theo dõi luồng dữ liệu",
  replayFlow: "Chạy lại luồng",
  resetFlow: "Đặt lại luồng",
  selectNodeAria: "Chọn thành phần kiến trúc để xem chi tiết",
  systemStackNote: "Các thành phần nền tảng do thành viên khác phụ trách hoặc chạy trong hạ tầng chung của hệ thống.",
  chapters: {
    context: "Bối cảnh",
    contribution: "Đóng góp",
    experience: "Trải nghiệm",
    architecture: "Kiến trúc",
    decisions: "Quyết định",
    technology: "Công nghệ",
    outcomes: "Kết quả",
  },
  sectionKickers: {
    context: "01 // BỐI CẢNH & BÀI TOÁN",
    contribution: "02 // VAI TRÒ & ĐÓNG GÓP CÁ NHÂN",
    experience: "03 // TRẢI NGHIỆM TƯƠNG TÁC",
    architecture: "04 // KIẾN TRÚC & LUỒNG DỮ LIỆU",
    decisions: "05 // QUYẾT ĐỊNH KỸ THUẬT & ĐÁNH ĐỔI",
    technology: "06 // CÔNG NGHỆ & VAI TRÒ TỪNG LỚP",
    outcomes: "07 // KẾT QUẢ, GIỚI HẠN & HƯỚNG PHÁT TRIỂN",
    archiveContext: "01 // BỐI CẢNH & ĐÓNG GÓP",
    archiveExperience: "02 // KHÁM PHÁ CẤU TRÚC",
    archiveTech: "03 // CÔNG NGHỆ & BÀI HỌC",
  },
  headings: {
    context: "Bài toán thực tế & mục tiêu xây dựng",
    contribution: "Phạm vi tôi trực tiếp triển khai",
    decisions: "Lựa chọn kỹ thuật & sự đánh đổi",
    technology: "Công nghệ được chọn vì lý do gì",
    outcomes: "Những gì đã đạt được & giới hạn trung thực",
  },
  labels: {
    problem: "Bài toán cốt lõi",
    audience: "Người dùng mục tiêu",
    scope: "Phạm vi dự án",
    choice: "Lựa chọn",
    rationale: "Lý do",
    tradeoff: "Đánh đổi / giới hạn",
    outcomes: "Kết quả đã hoàn thiện",
    limitations: "Giới hạn trung thực hiện tại",
    nextSteps: "Hướng cải thiện tiếp theo",
    loadingExperience: "Đang tải mô-đun tương tác…",
  },
};

const UI_EN = {
  exploreExperience: "Explore interactive demo",
  viewSource: "View GitHub source",
  readingNavAria: "Case study section navigation",
  ownershipFilterAria: "Filter architecture ownership scope",
  myContributionScope: "My Contribution",
  fullSystemScope: "Full System",
  ownerMine: "Built by me",
  ownerShared: "Shared integration",
  ownerTeam: "Teammates' scope",
  traceFlow: "Trace data flow",
  replayFlow: "Replay flow",
  resetFlow: "Reset flow",
  selectNodeAria: "Select an architecture component to inspect",
  systemStackNote: "System-wide infrastructure and backend modules developed by teammates or shared in deployment.",
  chapters: {
    context: "Context",
    contribution: "Contribution",
    experience: "Experience",
    architecture: "Architecture",
    decisions: "Decisions",
    technology: "Technology",
    outcomes: "Outcomes",
  },
  sectionKickers: {
    context: "01 // CONTEXT & PROBLEM",
    contribution: "02 // PERSONAL ROLE & CONTRIBUTION",
    experience: "03 // INTERACTIVE EXPERIENCE",
    architecture: "04 // ARCHITECTURE & DATA FLOW",
    decisions: "05 // ENGINEERING DECISIONS & TRADE-OFFS",
    technology: "06 // TECHNOLOGY WITH PURPOSE",
    outcomes: "07 // OUTCOMES, LIMITATIONS & NEXT STEPS",
    archiveContext: "01 // CONTEXT & CONTRIBUTION",
    archiveExperience: "02 // STRUCTURAL EXPLORATION",
    archiveTech: "03 // STACK & TAKEAWAYS",
  },
  headings: {
    context: "Problem statement & engineering focus",
    contribution: "What I personally designed & built",
    decisions: "Key technical choices & trade-offs",
    technology: "Why each technology was chosen",
    outcomes: "What shipped & honest constraints",
  },
  labels: {
    problem: "Core problem",
    audience: "Target users",
    scope: "Project scope",
    choice: "Choice",
    rationale: "Why",
    tradeoff: "Trade-off / constraint",
    outcomes: "Verified outcomes",
    limitations: "Honest current limitations",
    nextSteps: "Next engineering steps",
    loadingExperience: "Loading interactive module…",
  },
};

export const CASE_STUDIES_CONTENT = {
  vi: {
    ui: UI_VI,
    projects: {
      /* ==================================================================
       * 01. EMS-CAD (Featured Level 1)
       * ================================================================== */
      "ems-cad": {
        eyebrow: "CASE STUDY 01 · WEB FRONTEND",
        displayTitle: "EMS-CAD",
        plateBadge: "3 VAI TRÒ · BẢN ĐỒ THỜI GIAN THỰC",
        primaryActionLabel: "Thử bảng điều phối",
        experienceHeading: "Trung tâm điều phối đa vai trò (Mô phỏng giao diện)",
        experienceLead:
          "Chuyển đổi qua lại giữa 3 phân hệ Admin, Dispatcher và Provider mà tôi xây dựng trên React, đồng thời chạy thử một tình huống điều phối giả lập giữ nguyên tiến độ giữa các góc nhìn.",
        context: {
          problem:
            "Trong quy trình tiếp nhận và điều phối cấp cứu, nhân sự điều hành, điều phối viên và đơn vị y tế cần nhìn thấy cùng một trạng thái sự cố nhưng với các thao tác và thông tin khác nhau. Nếu màn hình bị rối hoặc mất đồng bộ giữa bản đồ và danh sách ca trực, tốc độ ra quyết định sẽ giảm rõ rệt.",
          audience:
            "Ba nhóm người dùng vận hành trên nền web: Quản trị viên (Admin), Điều phối viên trực ca (Dispatcher) và Đơn vị cung cấp y tế / bệnh viện (Provider).",
          scope:
            "Đồ án tốt nghiệp nhóm 4 thành viên. Đây là nguyên mẫu học thuật minh họa luồng quản lý y tế và điều phối thời gian thực, chưa triển khai trong hệ thống cấp cứu thực tế.",
        },
        contribution: {
          intro:
            "Tôi phụ trách toàn bộ ứng dụng Web Frontend (datn-website) từ tổ chức thư mục theo feature, tách layout theo vai trò, quản lý trạng thái bằng Zustand, tích hợp bản đồ React Leaflet tới kênh cập nhật thời gian thực WebSocket/STOMP, và cùng nhóm tham gia bước triển khai tích hợp.",
          items: [
            {
              title: "Ba phân hệ web độc lập theo vai trò",
              detail:
                "Tổ chức các mô-đun features/admin, features/dispatcher, features/provider, features/hospital và hai bố cục vận hành riêng (AdminLayout, DispatcherLayout) kèm phân quyền tuyến đường với React Router 7.",
            },
            {
              title: "Bản đồ tác nghiệp & mô phỏng di chuyển xe cứu thương",
              detail:
                "Tích hợp Leaflet / React Leaflet hiển thị vùng hoạt động (operationZoneService), cơ sở y tế (medicalHospitalService), tuyến đường và vị trí phương tiện theo tiến độ nhiệm vụ.",
            },
            {
              title: "Đồng bộ thời gian thực qua WebSocket/STOMP & tầng service",
              detail:
                "Xây dựng lớp giao tiếp @stomp/stompjs (websocketService.js), tách các service gọi API qua Axios (dispatchRequestService, dispatchMissionService, dispatchResourceService) và quản lý trạng thái đăng nhập / thanh điều hướng qua Zustand.",
            },
          ],
          disclaimer:
            "Phân định trách nhiệm minh bạch: Tôi là Frontend Developer trong nhóm 4 người (không phải trưởng nhóm). Backend Spring Boot, ứng dụng di động React Native, xử lý AI và thiết kế cơ sở dữ liệu PostgreSQL/PostGIS/OSRM do các thành viên khác phụ trách.",
        },
        experience: {
          simBanner: "MÔ PHỎNG GIAO DIỆN · DỮ LIỆU GIẢ LẬP",
          roleSwitchAria: "Chọn góc nhìn vai trò trong hệ thống EMS-CAD",
          scenarioStatusLabel: "TRẠNG THÁI KỊCH BẢN",
          pausedLabel: "ĐANG TẠM DỪNG",
          mapAria: "Sơ đồ bản đồ điều phối giả lập với tuyến xe cứu thương từ HUB-A tới CASE-04",
          startBtn: "Bắt đầu điều phối",
          replayBtn: "Chạy lại kịch bản",
          pauseBtn: "Tạm dừng",
          continueBtn: "Tiếp tục",
          resetBtn: "Đặt lại",
          fictionalNote: "Tọa độ & đơn vị hoàn toàn giả lập · Không kết nối dịch vụ cấp cứu thật",
          phaseLabels: {
            idle: "CHỜ TÍN HIỆU",
            alert: "TIẾP NHẬN SỰ CỐ",
            routing: "TÍNH TUYẾN TỪ HUB-A",
            enroute: "AMB-04 ĐANG DI CHUYỂN",
            arrived: "ĐÃ TỚI HIỆN TRƯỜNG",
          },
          phaseDescriptions: {
            idle: "Nhấn 'Bắt đầu điều phối' để xem cách trạng thái bản đồ và danh sách nghiệp vụ cập nhật đồng bộ qua cả 3 vai trò.",
            alert: "Tiếp nhận yêu cầu giả lập CASE-04. Hệ thống phát tín hiệu tới bảng điều phối viên qua kênh STOMP.",
            routing: "Gán đơn vị AMB-04 từ trạm HUB-A và nhận tuyến đường gợi ý hiển thị trực tiếp lên bản đồ Leaflet.",
            enroute: "Tọa độ mô phỏng của AMB-04 cập nhật liên tục theo tuyến; bạn có thể chuyển sang góc nhìn Admin hoặc Provider ngay lúc này.",
            arrived: "AMB-04 đã đến vị trí CASE-04. Trạng thái nhiệm vụ được đồng bộ hoàn tất cho điều phối viên và đơn vị tiếp nhận.",
          },
          roles: {
            admin: {
              label: "Admin",
              moduleTag: "ADMIN LAYOUT · QUẢN TRỊ MẠNG LƯỚI",
              heading: "Quản trị vùng hoạt động, đơn vị & thống kê",
              summary:
                "Kiểm soát phạm vi vùng trực (operationZoneService), danh mục cơ sở y tế, tài khoản vận hành và biểu đồ theo dõi bằng Recharts.",
              items: [
                {
                  tag: "ZONES",
                  title: "Ranh giới vùng hoạt động",
                  detail: "Vùng phủ nét đứt trên bản đồ thể hiện khu vực giám sát mà quản trị viên cấu hình cho từng nhóm trực.",
                },
                {
                  tag: "PROVIDERS",
                  title: "Danh mục bệnh viện & đơn vị y tế",
                  detail: "Quản lý trạng thái sẵn sàng của HUB-A, HUB-B cùng phân quyền truy cập tài khoản.",
                },
              ],
            },
            dispatcher: {
              label: "Dispatcher",
              moduleTag: "DISPATCHER LAYOUT · TRỰC ĐIỀU PHỐI",
              heading: "Tiếp nhận yêu cầu & điều xe trên bản đồ",
              summary:
                "Góc nhìn trọng tâm khi xảy ra sự cố: tiếp nhận ca mới (dispatchRequestService), chọn xe khả dụng và theo dõi hành trình theo thời gian thực.",
              items: [
                {
                  tag: "QUEUE",
                  title: "Hàng đợi sự cố ưu tiên (CASE-04)",
                  detail: "Hiển thị ca mới phát sinh kèm trạng thái gán xe để điều phối viên theo dõi mà không bị chuyển trang đột ngột.",
                },
                {
                  tag: "MISSION",
                  title: "Theo dõi tiến độ nhiệm vụ trực tuyến",
                  detail: "Nhận bản tin WebSocket/STOMP để cập nhật marker phương tiện trên React Leaflet.",
                },
              ],
            },
            provider: {
              label: "Provider",
              moduleTag: "PROVIDER PORTAL · ĐƠN VỊ Y TẾ",
              heading: "Điều hành nguồn lực & tiếp nhận ca bàn giao",
              summary:
                "Cho phép đơn vị y tế theo dõi trạng thái phương tiện trực thuộc (dispatchResourceService) và chuẩn bị tiếp nhận khi nhiệm vụ hoàn tất.",
              items: [
                {
                  tag: "FLEET",
                  title: "Trạng thái đội xe (AMB-04)",
                  detail: "Cập nhật nhanh xe đang sẵn sàng hay đang thực hiện nhiệm vụ cùng tỷ lệ hoàn thành tuyến.",
                },
                {
                  tag: "HANDOFF",
                  title: "Đồng bộ thông tin tiếp nhận",
                  detail: "Nhận thông báo khi phương tiện tiếp cận hiện trường để phối hợp tuyến bệnh viện.",
                },
              ],
            },
          },
        },
        architecture: {
          heading: "Kiến trúc Web Frontend & ranh giới đóng góp trong hệ thống",
          lead: "Dùng bộ lọc 'Phần tôi phát triển' / 'Toàn hệ thống' để phân biệt rõ tầng Web Frontend tôi xây dựng với các dịch vụ nền do thành viên khác phát triển.",
          ariaLabel: "Sơ đồ kiến trúc EMS-CAD phân định tầng Web Frontend và các dịch vụ backend của nhóm",
          supportsOwnershipFilter: true,
          flowOrder: ["web-roles", "state-map", "api-ws", "backend-core", "geo-routing", "mobile-ai"],
          nodes: [
            {
              id: "web-roles",
              x: 128,
              y: 84,
              tag: "REACT 19 UI",
              label: "Admin / Dispatcher / Provider",
              owner: "mine",
              description:
                "Ba phân hệ giao diện tách theo feature và layout chuyên biệt, dùng React Router 7 để phân quyền tuyến đường và giữ ngữ cảnh trực ca rõ ràng.",
              tech: "React 19 · React Router 7 · Tailwind CSS · Recharts",
            },
            {
              id: "state-map",
              x: 410,
              y: 84,
              tag: "CLIENT CORE",
              label: "Zustand + React Leaflet",
              owner: "mine",
              description:
                "Tập trung trạng thái phiên đăng nhập (useAuthStore, useHospitalAuthStore), trạng thái thanh điều hướng và lớp hiển thị bản đồ tương tác cho các sự cố & xe cứu thương.",
              tech: "Zustand 5 · Leaflet · React Leaflet 5",
            },
            {
              id: "api-ws",
              x: 692,
              y: 84,
              tag: "TRANSPORT",
              label: "Axios + STOMP/WS",
              owner: "mine",
              description:
                "Lớp service chuẩn hóa yêu cầu REST (yêu cầu cấp cứu, nhiệm vụ, vùng trực, bệnh viện) và đăng ký kênh thời gian thực qua @stomp/stompjs.",
              tech: "Axios · @stomp/stompjs 7 · WebSocket",
            },
            {
              id: "backend-core",
              x: 692,
              y: 230,
              tag: "TEAM BACKEND",
              label: "Spring Boot Services",
              owner: "team",
              description:
                "Dịch vụ nghiệp vụ trung tâm cung cấp REST API và message broker STOMP do thành viên backend trong nhóm xây dựng; tôi phối hợp tích hợp hợp đồng API và kiểm thử end-to-end.",
              tech: "Spring Boot · REST · STOMP Broker",
            },
            {
              id: "geo-routing",
              x: 410,
              y: 230,
              tag: "TEAM DATA/GEO",
              label: "PostgreSQL + PostGIS + OSRM",
              owner: "team",
              description:
                "Lưu trữ dữ liệu không gian địa lý và tính toán tuyến đường định tuyến (OSRM), đóng gói qua Docker trong môi trường đồ án chung của nhóm.",
              tech: "PostgreSQL · PostGIS · OSRM · Docker",
            },
            {
              id: "mobile-ai",
              x: 128,
              y: 230,
              tag: "TEAM EXTENSIONS",
              label: "React Native + AI Assist",
              owner: "shared",
              description:
                "Ứng dụng di động React Native và phần xử lý hỗ trợ AI do thành viên khác phụ trách; tôi tham gia phối hợp triển khai và đồng bộ hiển thị sự kiện lên giao diện web.",
              tech: "React Native · AI-assisted processing · Deployment",
            },
          ],
          edges: [
            { from: "web-roles", to: "state-map", label: "STATE / VIEW" },
            { from: "state-map", to: "api-ws", label: "REST / SUB" },
            { from: "api-ws", to: "backend-core", label: "HTTP / WS" },
            { from: "backend-core", to: "geo-routing", label: "SQL / OSRM" },
            { from: "mobile-ai", to: "backend-core", label: "EVENTS", dashed: true, curveY: 318 },
          ],
        },
        decisions: [
          {
            title: "Tách cây thư mục theo vai trò & domain service",
            choice: "Chia src/features/ thành admin, dispatcher, provider, hospital, auth và đưa toàn bộ lời gọi HTTP/WS vào src/services/.",
            rationale:
              "Ba vai trò có tần suất cập nhật và luồng thao tác hoàn toàn khác nhau; việc gom theo vai trò giúp sửa giao diện điều phối mà không ảnh hưởng luồng quản trị.",
            tradeoff:
              "Một số bảng biểu và modal cần chia sẻ component dùng chung cẩn thận để tránh lặp code giữa provider và hospital.",
          },
          {
            title: "Chọn Zustand thay cho cấu hình state nặng hơn",
            choice: "Dùng các store gọn nhẹ (useAuthStore, useHospitalAuthStore, useTopbarStore) kết hợp state cục bộ cho bản đồ.",
            rationale:
              "Giảm boilerplate khi xử lý dữ liệu phiên đăng nhập và thông báo thanh trên cùng, đồng thời tránh re-render toàn cây giao diện mỗi khi có tín hiệu bản đồ.",
            tradeoff:
              "Đòi hỏi quy ước rõ ràng giữa trạng thái dùng chung toàn cục và trạng thái nhiệm vụ tạm thời trong từng màn hình.",
          },
          {
            title: "Kết hợp REST API (Axios) với STOMP WebSocket",
            choice: "Tải danh sách và thao tác CRUD qua Axios, còn cập nhật trạng thái trực tiếp nhận qua @stomp/stompjs.",
            rationale:
              "Tách biệt rõ hành động gửi lệnh có phản hồi xác nhận và luồng đẩy sự kiện liên tục lên bản đồ React Leaflet.",
            tradeoff:
              "Cần xử lý vòng đời kết nối lại (reconnect) và hủy đăng ký topic chặt chẽ khi người dùng chuyển màn hình hoặc đăng xuất.",
          },
        ],
        techItems: [
          {
            name: "React 19 & Vite",
            group: "Frontend Core",
            purpose: "Xây dựng ứng dụng SPA phản hồi nhanh cho 3 phân hệ vận hành và tối ưu vòng lặp phát triển trong đồ án nhóm.",
          },
          {
            name: "React Leaflet & Leaflet",
            group: "Geospatial UI",
            purpose: "Hiển thị bản đồ sự cố, cơ sở y tế, vùng hoạt động và cập nhật vị trí phương tiện trực tiếp trên trình duyệt.",
          },
          {
            name: "WebSocket & @stomp/stompjs",
            group: "Real-Time",
            purpose: "Nhận sự kiện cập nhật yêu cầu và tiến độ nhiệm vụ theo thời gian thực từ backend Spring Boot mà không cần polling liên tục.",
          },
          {
            name: "Zustand & React Router 7",
            group: "State & Routing",
            purpose: "Quản lý phiên đăng nhập theo từng loại tài khoản và tách luồng điều hướng bảo vệ riêng cho Admin, Dispatcher và Provider.",
          },
          {
            name: "Axios & Recharts",
            group: "Data & Analytics",
            purpose: "Chuẩn hóa lớp gọi REST API theo từng thực thể nghiệp vụ và trực quan hóa số liệu tổng hợp ở trang quản trị.",
          },
          {
            name: "Tailwind CSS",
            group: "Styling",
            purpose: "Xây dựng hệ thống giao diện nhất quán, dễ quét thông tin mật độ cao trên màn hình trực ca.",
          },
        ],
        reflection: {
          outcomes: [
            "Hoàn thiện trọn vẹn 3 phân hệ web Admin, Dispatcher và Provider kết nối trực tiếp với hệ thống backend của nhóm.",
            "Tích hợp thành công luồng bản đồ React Leaflet cùng kênh sự kiện WebSocket/STOMP trong bối cảnh đồ án tốt nghiệp.",
            "Rèn luyện kỹ năng làm việc nhóm liên ngành giữa Frontend, Backend, Mobile và triển khai hệ thống.",
          ],
          limitations: [
            "Đây là nguyên mẫu học thuật, chưa trải qua kiểm định tải lớn hay yêu cầu an toàn y tế thực tế.",
            "Dữ liệu thử nghiệm trong đồ án sử dụng kịch bản mô phỏng thay vì kết nối tổng đài cấp cứu thật.",
          ],
          nextSteps: [
            "Bổ sung hàng đợi ngoại tuyến (offline queue) và cơ chế cảnh báo mất kết nối WebSocket rõ ràng hơn cho điều phối viên.",
            "Tối ưu cụm marker (marker clustering) nếu quy mô dữ liệu bản đồ tăng lên hàng trăm đơn vị đồng thời.",
          ],
        },
      },

      /* ==================================================================
       * 02. CINEMA MANAGEMENT SYSTEM (Featured Level 1)
       * ================================================================== */
      "cinema-management": {
        eyebrow: "CASE STUDY 02 · FULL-STACK .NET 8",
        displayTitle: "Cinema Booking",
        plateBadge: ".NET 8 MVC · CHỐNG ĐẶT TRÙNG GHẾ",
        primaryActionLabel: "Thử xung đột đặt ghế",
        experienceHeading: "Phòng chiếu tương tác & mô phỏng xung đột 2 người dùng",
        experienceLead:
          "Chuyển giữa chế độ 'Tranh chấp 2 người' để quan sát cách một ghế chung chỉ được xác nhận duy nhất một lần, và chế độ 'Đặt ghế cá nhân' hỗ trợ điều hướng hoàn toàn bằng phím mũi tên.",
        context: {
          problem:
            "Đặt vé xem phim trực tuyến luôn có điểm nghẽn kinh điển: hai khách hàng cùng nhìn thấy ghế C4 còn trống trên trình duyệt và gửi yêu cầu đặt gần như cùng lúc. Nếu hệ thống không kiểm tra lại tính khả dụng của ghế trước khi xác nhận, hai vé trùng một chỗ ngồi sẽ xảy ra.",
          audience:
            "Khách hàng tra cứu lịch chiếu và đặt ghế trực tuyến; nhân viên quầy và quản trị viên quản lý rạp, phòng chiếu, thể loại phim và suất chiếu.",
          scope:
            "Dự án cá nhân Full-stack tự thiết kế và xây dựng trọn gói bằng ASP.NET Core MVC (.NET 8), Entity Framework Core và SQL Server.",
        },
        contribution: {
          intro:
            "Tôi tự thực hiện toàn bộ vòng đời ứng dụng trong repo CMS: từ thiết kế sơ đồ thực thể SQL Server với CinemaDbContext, tổ chức controller theo vai trò khách hàng / nhân viên / quản trị, băm mật khẩu với BCrypt.Net-Next, đến giao diện Razor Views và quy trình kiểm tra trùng ghế khi xác nhận đơn đặt.",
          items: [
            {
              title: "Thiết kế mô hình dữ liệu rạp chiếu hoàn chỉnh",
              detail:
                "Xây dựng các thực thể quan hệ rõ ràng: Cinema, Theatre, Movie, Genre, ShowingTime, Seat, SeatType, Booking, BookingSeat, User và Role thông qua EF Core.",
            },
            {
              title: "Phân tách controller nghiệp vụ rõ ràng",
              detail:
                "Tổ chức các bộ điều khiển MovieC, ShowMovie, book, Customer, staff, admin và LoginController kèm các ViewModel riêng cho bước xác nhận (BookingConfirmViewModel, BookingSuccessViewModel).",
            },
            {
              title: "Luồng chọn ghế & xử lý yêu cầu đặt trùng",
              detail:
                "Xây dựng sơ đồ chọn ghế gắn với suất chiếu và kiểm tra trạng thái ghế đã đặt trong cơ sở dữ liệu trước khi hoàn tất đơn, ngăn phát sinh hai bản ghi đặt cho cùng một vị trí.",
            },
          ],
        },
        experience: {
          simBanner: "MÔ PHỎNG FRONTEND · KHÔNG GỌI SERVER",
          modeSwitchAria: "Chọn chế độ mô phỏng rạp chiếu",
          conflictModeLabel: "Tranh chấp 2 người",
          singleModeLabel: "Đặt vé cá nhân",
          screenLabel: "MÀN HÌNH PHÒNG CHIẾU 01",
          auditoriumAria: "Sơ đồ ghế phòng chiếu 5 hàng 8 cột, dùng phím mũi tên để di chuyển",
          seatPrefix: "Ghế",
          legendAria: "Chú thích trạng thái ghế",
          legend: {
            available: "Còn trống",
            selected: "Đang chọn",
            reserved: "Đã đặt",
            conflict: "Xung đột",
          },
          sharedStateHeading: "TRẠNG THÁI CHUNG CHO CÙNG MỘT GHẾ",
          userALabel: "NGƯỜI DÙNG A",
          userBLabel: "NGƯỜI DÙNG B",
          targetSeatLabel: "Ghế mục tiêu",
          userASuccess: "Xác nhận thành công ghế {seat} — yêu cầu được ghi nhận trước.",
          userBUnavailable: "Ghế {seat} không còn trống — hệ thống từ chối đặt trùng và yêu cầu chọn ghế khác.",
          requestingText: "Đang gửi yêu cầu xác nhận ghế…",
          readyText: "Chọn một ghế trống trên sơ đồ rồi chạy mô phỏng.",
          timelineStep1: "Cả A và B cùng chọn ghế {seat} khi ghế đang trống.",
          timelineStep2: "Hai yêu cầu gửi gần như đồng thời tới bước kiểm tra ghế.",
          timelineStep3: "Ghế {seat} chỉ cấp cho A; yêu cầu của B nhận thông báo ghế đã có người giữ.",
          runConflictBtn: "Mô phỏng 2 người đặt cùng lúc",
          resetBtn: "Đặt lại sơ đồ",
          singlePanelHeading: "LUỒNG ĐẶT VÉ CÁ NHÂN (TỐI ĐA 4 GHẾ)",
          selectedSeatsTemplate: "Bạn đang chọn: {seats}",
          pickSeatHint: "Chọn một hoặc nhiều ghế trống (tối đa 4 ghế) rồi nhấn xác nhận.",
          confirmSeatBtn: "Xác nhận đặt ghế",
          ticketBadge: "VÉ MẪU GIẢ LẬP",
          ticketShowTitle: "Suất chiếu thử nghiệm · Phòng 01",
          ticketSeatsLabel: "Vị trí",
          ticketDisclaimer: "Chỉ phục vụ minh họa luồng giao diện",
          keyboardNote: "Hỗ trợ bàn phím: Tab vào lưới ghế, dùng ↑ ↓ ← → và Space/Enter để chọn.",
        },
        architecture: {
          heading: "Kiến trúc MVC & dòng chảy dữ liệu đặt vé",
          lead: "Tất cả luồng từ trình duyệt đến SQL Server được xử lý theo mô hình ASP.NET Core MVC kết hợp Entity Framework Core.",
          ariaLabel: "Sơ đồ kiến trúc hệ thống quản lý rạp chiếu phim ASP.NET Core MVC",
          supportsOwnershipFilter: false,
          flowOrder: ["razor-ui", "mvc-controllers", "booking-check", "ef-core", "sql-server"],
          nodes: [
            {
              id: "razor-ui",
              x: 124,
              y: 176,
              tag: "PRESENTATION",
              label: "Razor Views + Seat UI",
              owner: "mine",
              description:
                "Hiển thị danh mục phim, suất chiếu theo phòng và sơ đồ ghế trực quan, kết hợp ViewModel riêng cho bước xác nhận và hoàn tất vé.",
              tech: "Razor Views · HTML/CSS · JavaScript",
            },
            {
              id: "mvc-controllers",
              x: 382,
              y: 90,
              tag: "ASP.NET CORE",
              label: "MVC Controllers",
              owner: "mine",
              description:
                "Tách các controller theo nghiệp vụ: MovieC, ShowMovie, book, Customer, staff, admin và LoginController (băm mật khẩu bằng BCrypt).",
              tech: "C# · .NET 8 · BCrypt.Net-Next",
            },
            {
              id: "booking-check",
              x: 668,
              y: 90,
              tag: "BOOKING FLOW",
              label: "Kiểm tra & Xác nhận ghế",
              owner: "mine",
              description:
                "Tiếp nhận BookingRequest, đối chiếu trạng thái ghế trong suất chiếu hiện tại trước khi tạo bản ghi Booking và BookingSeat nhằm tránh cấp trùng chỗ.",
              tech: "BookingRequest · BookingConfirmViewModel",
            },
            {
              id: "ef-core",
              x: 668,
              y: 262,
              tag: "ORM LAYER",
              label: "CinemaDbContext (EF Core)",
              owner: "mine",
              description:
                "Ánh xạ trực tiếp các thực thể quan hệ (Cinema, Theatre, ShowingTime, Seat, Booking, BookingSeat) qua Entity Framework Core.",
              tech: "Entity Framework Core 8",
            },
            {
              id: "sql-server",
              x: 382,
              y: 262,
              tag: "DATABASE",
              label: "SQL Server",
              owner: "mine",
              description:
                "Lưu trữ dữ liệu rạp chiếu, lịch chiếu, danh mục ghế theo phòng và lịch sử đơn đặt vé làm nguồn dữ liệu duy nhất.",
              tech: "Microsoft SQL Server",
            },
          ],
          edges: [
            { from: "razor-ui", to: "mvc-controllers", label: "HTTP POST" },
            { from: "mvc-controllers", to: "booking-check", label: "VALIDATE" },
            { from: "booking-check", to: "ef-core", label: "QUERY/SAVE" },
            { from: "ef-core", to: "sql-server", label: "SQL" },
            { from: "sql-server", to: "razor-ui", label: "SEAT STATE", dashed: true },
          ],
        },
        decisions: [
          {
            title: "Mô hình hóa riêng bảng BookingSeat gắn với suất chiếu",
            choice: "Tách Seat (ghế vật lý trong phòng) khỏi BookingSeat (ghế đã được đặt cho một đơn và suất chiếu cụ thể).",
            rationale:
              "Một phòng chiếu có nhiều suất chiếu trong ngày; tách bảng trung gian cho phép tái sử dụng sơ đồ ghế phòng mà vẫn kiểm soát độc lập từng suất.",
            tradeoff:
              "Truy vấn sơ đồ ghế khả dụng cần join giữa ghế của phòng và các bản ghi đã đặt theo ShowingTime.",
          },
          {
            title: "Tách ViewModel chuyên biệt cho bước xác nhận đặt vé",
            choice: "Dùng BookingRequest, BookingConfirmViewModel và BookingSuccessViewModel thay vì truyền thẳng entity EF Core ra View.",
            rationale:
              "Tránh lộ các trường không cần thiết của cơ sở dữ liệu ra form HTML và giữ dữ liệu hiển thị gọn rõ ở mỗi bước thanh toán.",
            tradeoff:
              "Tăng thêm mã ánh xạ giữa entity và ViewModel ở controller.",
          },
          {
            title: "Chọn ASP.NET Core MVC server-rendered cho phạm vi dự án cá nhân",
            choice: "Xây dựng trọn gói backend + Razor Views trong cùng một solution .NET 8.",
            rationale:
              "Tập trung tối đa vào tính chặt chẽ của mô hình dữ liệu quan hệ, phân quyền quản trị/nhân viên và luồng đặt vé thay vì phân tán hạ tầng.",
            tradeoff:
              "Cập nhật trạng thái ghế theo thời gian thực tức thì giữa nhiều tab chưa có kênh push như SignalR; người dùng thấy trạng thái mới khi tải lại hoặc gửi yêu cầu xác nhận.",
          },
        ],
        techItems: [
          {
            name: "C# & .NET 8 (ASP.NET Core MVC)",
            group: "Full-Stack Runtime",
            purpose: "Cung cấp khung MVC chặt chẽ cho quản trị rạp, phim, suất chiếu và xử lý đặt vé trong một kiến trúc thống nhất.",
          },
          {
            name: "Entity Framework Core",
            group: "Data Access",
            purpose: "Quản lý ánh xạ quan hệ phức tạp giữa rạp, phòng chiếu, suất chiếu, loại ghế và đơn đặt vé qua CinemaDbContext.",
          },
          {
            name: "SQL Server",
            group: "Relational DB",
            purpose: "Đảm bảo tính toàn vẹn quan hệ giữa lịch chiếu, chỗ ngồi và đơn đặt vé của khách hàng.",
          },
          {
            name: "BCrypt.Net-Next",
            group: "Security",
            purpose: "Băm mật khẩu người dùng an toàn trong LoginController thay vì lưu mật khẩu thô.",
          },
        ],
        reflection: {
          outcomes: [
            "Hoàn thiện ứng dụng web full-stack cá nhân bao phủ trọn quy trình từ quản trị lịch chiếu đến đặt vé và chọn ghế.",
            "Rèn luyện tư duy thiết kế lược đồ cơ sở dữ liệu quan hệ cho bài toán đặt chỗ có ràng buộc trùng lặp.",
            "Cấu trúc rõ ràng giữa các phân hệ Khách hàng, Nhân viên và Quản trị viên.",
          ],
          limitations: [
            "Chưa tích hợp cổng thanh toán trực tuyến thực tế hoặc cơ chế giữ ghế tạm thời có đồng hồ đếm ngược tự động giải phóng.",
            "Chưa có kênh push (SignalR/WebSocket) để cập nhật ghế vừa bị người khác đặt ngay lập tức mà không cần kiểm tra lúc xác nhận.",
          ],
          nextSteps: [
            "Bổ sung khóa ràng buộc duy nhất ở mức bảng cho cặp (ShowingTimeId, SeatId) kết hợp cơ chế giữ ghế tạm có thời hạn (TTL).",
            "Thêm SignalR để đồng bộ trạng thái sơ đồ ghế trực tiếp giữa các phiên đang xem cùng suất chiếu.",
          ],
        },
      },

      /* ==================================================================
       * 03. SMARTHOME ULTRA (Featured Level 1)
       * ================================================================== */
      "smart-home": {
        eyebrow: "CASE STUDY 03 · WEB + ESP32 IOT PROTOTYPE",
        displayTitle: "SmartHome Ultra",
        plateBadge: "PROTOTYPE · CHƯA KIỂM THỬ PHẦN CỨNG THẬT",
        primaryActionLabel: "Thử điều khiển nhà mô phỏng",
        experienceHeading: "Mặt bằng điều khiển tương tác & mô hình luồng tín hiệu 4 lớp",
        experienceLead:
          "Bật/tắt đèn phòng, điều chỉnh độ sáng, quạt trần, nhiệt độ và chế độ Ngày/Đêm cục bộ trên sơ đồ nhà (không ảnh hưởng theme toàn trang) để theo dõi cách một lệnh dự kiến đi qua 4 lớp từ Web tới ESP32.",
        context: {
          problem:
            "Nhiều giao diện nhà thông minh mẫu chỉ dừng ở các nút công tắc rời rạc, khó hình dung mối liên hệ không gian giữa các phòng cũng như cách bản tin điều khiển đi từ trình duyệt xuống vi điều khiển.",
          audience:
            "Người học và kỹ sư phát triển giao diện điều khiển thiết bị kết nối IoT trên nền web kết hợp firmware ESP32.",
          scope:
            "Dự án cá nhân đang phát triển (smart_house). Hiện tại phần giao diện web và mã nguồn firmware ESP32 đã được viết ở mức nguyên mẫu phần mềm; chưa hoàn tất kiểm thử trên phần cứng vật lý.",
        },
        contribution: {
          intro:
            "Tôi tự xây dựng đồng thời ứng dụng bảng điều khiển React/Vite (dashboard, floorplan, lighting, climate, devices, analytics, automation, security, settings) và mã nguồn firmware thử nghiệm cho ESP32 (firmware/esp32_smarthome_node) giao tiếp bằng bản tin JSON qua Wi-Fi/WebSocket.",
          items: [
            {
              title: "Bảng điều khiển & sơ đồ mặt bằng tương tác",
              detail:
                "Xây dựng nhiều góc nhìn quản lý thiết bị trên React 18 và Vite 5, trực quan hóa trạng thái đèn, khí hậu và kịch bản phòng ngay trên mặt bằng.",
            },
            {
              title: "Thử nghiệm điều khiển giọng nói trên trình duyệt",
              detail:
                "Kết hợp Web Speech API để chuyển câu lệnh thoại cơ bản thành hành động điều khiển trong giao diện web.",
            },
            {
              title: "Mã nguồn firmware ESP32 C++ / ArduinoJson",
              detail:
                "Định nghĩa cấu trúc bản tin WebSocket/JSON và ánh xạ chân GPIO dự kiến cho cảm biến nhiệt ẩm DHT22, khối relay, LED trạng thái và còi báo.",
            },
          ],
          disclaimer:
            "Trạng thái trung thực: Đây là nguyên mẫu phần mềm & firmware đang phát triển, CHƯA hoàn thành kiểm thử trên bo mạch ESP32 vật lý hay hệ thống điện gia đình thực tế. Mọi giá trị nhiệt độ/thiết bị trên trang này đều là trạng thái mô phỏng.",
        },
        experience: {
          defaultCommand: "Chạm bất kỳ công tắc nào để theo dõi đường đi bản tin 4 lớp",
          simBanner: "MÔ PHỎNG MẶT BẰNG · CHƯA KẾT NỐI PHẦN CỨNG THẬT",
          embeddedLabLink: "Xem phòng thí nghiệm Embedded",
          floorplanAria: "Sơ đồ mặt bằng nhà thông minh mô phỏng gồm Phòng khách, Phòng ngủ, Bếp và Lối vào kết nối nút ESP32 trung tâm",
          rooms: {
            living: "PHÒNG KHÁCH",
            bedroom: "PHÒNG NGỦ",
            kitchen: "BẾP / CẢM BIẾN",
            entrance: "LỐI VÀO",
          },
          sceneNight: "Ban đêm",
          sceneDay: "Ban ngày",
          controlsAria: "Điều khiển thiết bị mô phỏng trong sơ đồ nhà",
          controls: {
            livingLight: "Đèn phòng khách",
            bedroomLight: "Đèn phòng ngủ",
            fan: "Quạt trần",
            brightness: "Độ sáng phòng khách",
            tempAria: "Điều chỉnh nhiệt độ mục tiêu mô phỏng",
            tempDown: "Giảm nhiệt độ mục tiêu",
            tempUp: "Tăng nhiệt độ mục tiêu",
          },
          cmdLivingOn: "CMD → living_lamp: ON (JSON payload)",
          cmdLivingOff: "CMD → living_lamp: OFF (JSON payload)",
          cmdBedroomOn: "CMD → bedroom_lamp: ON (JSON payload)",
          cmdBedroomOff: "CMD → bedroom_lamp: OFF (JSON payload)",
          cmdFanOn: "CMD → ceiling_fan: ON (relay pulse)",
          cmdFanOff: "CMD → ceiling_fan: OFF (relay cut)",
          cmdSceneDay: "SCENE → local_view: DAY",
          cmdSceneNight: "SCENE → local_view: NIGHT",
          flowHeading: "MÔ HÌNH LUỒNG TÍN HIỆU 4 LỚP (KHÁI NIỆM)",
          flowLayers: {
            ui: {
              title: "1. Giao diện Web (React)",
              status: "ĐÃ XÂY DỰNG",
              detail: "Người dùng tương tác mặt bằng, công tắc hoặc giọng nói; UI tạo gói lệnh JSON gọn rõ.",
            },
            api: {
              title: "2. Kênh WebSocket / API",
              status: "NGUYÊN MẪU",
              detail: "Truyền bản tin JSON hai chiều giữa trình duyệt và nút điều khiển qua mạng Wi-Fi nội bộ.",
            },
            controller: {
              title: "3. Vi điều khiển ESP32 (C++)",
              status: "FIRMWARE MẪU",
              detail: "Phân tích gói tin bằng ArduinoJson và ánh xạ tới chân GPIO đã cấu hình trong firmware.",
            },
            device: {
              title: "4. Thiết bị / Cảm biến (Relay · DHT22)",
              status: "CHƯA TEST VẬT LÝ",
              detail: "Bật/tắt tải qua relay và đọc phản hồi cảm biến — sẽ kiểm chứng ở bước lắp ráp mạch thực tế.",
            },
          },
        },
        architecture: {
          heading: "Kiến trúc dự kiến giữa Web Dashboard và Firmware ESP32",
          lead: "Tách rạch ròi giữa tầng giao diện phần mềm đã chạy thử trên trình duyệt và tầng phần cứng ESP32 đang chờ kiểm thử vật lý.",
          ariaLabel: "Sơ đồ kiến trúc 4 lớp giữa giao diện React SmartHome và firmware ESP32",
          supportsOwnershipFilter: false,
          flowOrder: ["react-ui", "voice-assistant", "ws-protocol", "esp32-fw", "gpio-io"],
          nodes: [
            {
              id: "react-ui",
              x: 128,
              y: 98,
              tag: "FRONTEND",
              label: "React Dashboard & Floorplan",
              owner: "mine",
              description:
                "Gồm các phân hệ dashboard, floorplan, lighting, climate, devices, analytics, automation, security và settings chạy ở chế độ mô phỏng cục bộ khi chưa có bo mạch.",
              tech: "React 18 · Vite 5 · React Router 6",
            },
            {
              id: "voice-assistant",
              x: 128,
              y: 256,
              tag: "BROWSER API",
              label: "Web Speech & Assistant",
              owner: "mine",
              description:
                "Thử nghiệm nhập lệnh giọng nói trực tiếp trên trình duyệt kết hợp route trợ lý (api/assistant.js).",
              tech: "Web Speech API · JSON commands",
            },
            {
              id: "ws-protocol",
              x: 410,
              y: 176,
              tag: "PROTOCOL",
              label: "Wi-Fi WebSocket / JSON",
              owner: "mine",
              description:
                "Giao thức bản tin JSON hai chiều giúp web gửi lệnh điều khiển và nhận trạng thái thiết bị với chi phí phân tích thấp.",
              tech: "WebSocket · Structured JSON",
            },
            {
              id: "esp32-fw",
              x: 692,
              y: 98,
              tag: "FIRMWARE DRAFT",
              label: "ESP32 Node (C++)",
              owner: "mine",
              description:
                "Mã nguồn firmware/esp32_smarthome_node dùng C++ và ArduinoJson để giải mã lệnh Wi-Fi/WebSocket; đang ở mức firmware thử nghiệm chưa test trên mạch thật.",
              tech: "C++ · ESP32 · ArduinoJson",
            },
            {
              id: "gpio-io",
              x: 692,
              y: 256,
              tag: "TARGET HARDWARE",
              label: "DHT22 · Relay · LED · Buzzer",
              owner: "mine",
              description:
                "Các ngoại vi mục tiêu đã được định nghĩa chân GPIO trong mã nguồn firmware, chờ kiểm thử thực tế trên breadboard và nguồn cách ly an toàn.",
              tech: "GPIO · DHT22 · Relay Module (Chưa test vật lý)",
            },
          ],
          edges: [
            { from: "react-ui", to: "ws-protocol", label: "CMD JSON" },
            { from: "voice-assistant", to: "react-ui", label: "INTENT", dashed: true },
            { from: "ws-protocol", to: "esp32-fw", label: "WS/WIFI" },
            { from: "esp32-fw", to: "gpio-io", label: "GPIO I/O" },
          ],
        },
        decisions: [
          {
            title: "Tách trạng thái mô phỏng khỏi kết nối phần cứng thật",
            choice: "Cho phép bảng điều khiển hoạt động độc lập bằng trạng thái mô phỏng trên trình duyệt ngay cả khi không có ESP32 kết nối.",
            rationale:
              "Giúp phát triển, kiểm thử UI mặt bằng và kịch bản người dùng trước khi có mạch phần cứng hoàn chỉnh, đồng thời minh bạch rõ với người xem đâu là dữ liệu giả lập.",
            tradeoff:
              "Khi nối mạch thật cần bổ sung lớp xác nhận trạng thái thực tế từ phần cứng (ACK/telemetry) để tránh lệch UI.",
          },
          {
            title: "Chọn WebSocket + JSON thay vì HTTP polling liên tục",
            choice: "Thiết kế hợp đồng bản tin JSON cho cả React và thư viện ArduinoJson trên ESP32.",
            rationale:
              "JSON dễ đọc, dễ gỡ lỗi khi phát triển giữa web và firmware, còn WebSocket phù hợp cho phản hồi nhanh khi bật/tắt thiết bị.",
            tradeoff:
              "Trên vi điều khiển tài nguyên hạn chế cần giới hạn kích thước buffer JSON chặt chẽ để tránh phân mảnh bộ nhớ.",
          },
        ],
        techItems: [
          {
            name: "React 18 & Vite 5",
            group: "Web Control UI",
            purpose: "Xây dựng các màn hình quản trị phòng, sơ đồ mặt bằng, ánh sáng và nhiệt độ mượt mà trên trình duyệt.",
          },
          {
            name: "WebSocket & JSON",
            group: "Messaging",
            purpose: "Tạo cầu nối truyền lệnh nhẹ giữa trình duyệt và vi điều khiển ESP32 trong mạng nội bộ.",
          },
          {
            name: "ESP32 Firmware (C++ / ArduinoJson)",
            group: "Embedded Draft",
            purpose: "Cấu trúc sẵn logic kết nối Wi-Fi, đọc bản tin JSON và ánh xạ chân GPIO cho DHT22, relay, LED, buzzer.",
          },
          {
            name: "Web Speech API",
            group: "Voice Prototype",
            purpose: "Thử nghiệm điều khiển nhanh thiết bị bằng giọng nói ngay trong trình duyệt mà không cần dịch vụ bên thứ ba.",
          },
        ],
        reflection: {
          outcomes: [
            "Hoàn thiện kiến trúc bảng điều khiển đa tính năng với sơ đồ mặt bằng và điều khiển tương tác chạy mượt trên web.",
            "Định nghĩa trọn bộ hợp đồng giao tiếp JSON và khung mã nguồn firmware ESP32 sẵn sàng cho giai đoạn nạp thử.",
          ],
          limitations: [
            "Chưa hoàn thành bước kiểm thử thực tế trên bo mạch ESP32, cảm biến DHT22 và mạch relay vật lý.",
            "Chưa có lớp bảo mật TLS/xác thực thiết bị phù hợp để triển khai ngoài mạng thử nghiệm cục bộ.",
          ],
          nextSteps: [
            "Nạp và đo kiểm độ trễ thực tế của firmware trên bo mạch ESP32 với cảm biến DHT22 và tải mô phỏng an toàn (LED/relay áp thấp).",
            "Bổ sung heartbeat, trạng thái mất kết nối thiết bị và cơ chế đồng bộ lại trạng thái sau khi mất điện.",
          ],
        },
      },

      /* ==================================================================
       * 04. DEVTOOLS SUITE (Featured Level 1)
       * ================================================================== */
      "devtools-suite": {
        eyebrow: "CASE STUDY 04 · 100% CLIENT-SIDE TOOLING",
        displayTitle: "DevTools Suite",
        plateBadge: "ZERO BACKEND · CHẠY TỨC THÌ TRÊN TRÌNH DUYỆT",
        primaryActionLabel: "Dùng thử tiện ích ngay",
        experienceHeading: "Trạm tiện ích cục bộ & nhúng ứng dụng thật theo yêu cầu",
        experienceLead:
          "Trải nghiệm trực tiếp 2 tiện ích cốt lõi (JSON Formatter/Validator và CSS Gradient + Hex→RGB) ngay trong trang mà không gửi dữ liệu ra ngoài, hoặc chủ động khởi chạy ứng dụng thật đã triển khai trên Vercel ở khung bên dưới.",
        context: {
          problem:
            "Lập trình viên thường xuyên cần định dạng JSON, kiểm tra JWT, nén SVG hoặc tạo CSS Gradient nhanh khi đang code, nhưng nhiều trang web tiện ích trực tuyến lại đầy quảng cáo, tải chậm hoặc gửi dữ liệu nhạy cảm lên máy chủ bên thứ ba.",
          audience:
            "Lập trình viên Frontend/Full-stack cần bộ công cụ gọn nhẹ, phản hồi tức thì và giữ dữ liệu hoàn toàn trên máy cá nhân.",
          scope:
            "Dự án cá nhân hoàn chỉnh trên React 19, Vite 8 và Tailwind CSS v4, đã triển khai công khai tại nguyenanh-devtools.vercel.app.",
        },
        contribution: {
          intro:
            "Tôi tự thiết kế giao diện và phát triển toàn bộ 8 tiện ích trong devtools-suite: json-formatter, gradient, svg-tool, badge-maker, jwt-inspector, markdown-previewer, pomodoro và shadow-generator, hoàn toàn không sử dụng backend.",
          items: [
            {
              title: "Kiến trúc thuần client-side ưu tiên tốc độ & quyền riêng tư",
              detail:
                "Mọi phép phân tích JSON, chuyển đổi mã màu, tối ưu SVG và giải mã payload JWT đều thực thi trực tiếp bằng Web API trong trình duyệt, không có request gửi dữ liệu người dùng ra ngoài.",
            },
            {
              title: "8 mô-đun độc lập theo từng tiện ích",
              detail:
                "Tổ chức rõ từng công cụ trong src/features/ giúp dễ bổ sung tiện ích mới mà không làm phình bộ khung điều hướng chung.",
            },
            {
              title: "Tích hợp nhúng chạy thử theo yêu cầu (On-demand Iframe)",
              detail:
                "Trong portfolio này, ứng dụng thật chỉ được nạp khi bạn chủ động nhấn 'Khởi chạy bản chạy thử' (0 iframe lúc mở trang) và hỗ trợ phóng toàn màn hình có cô lập focus.",
            },
          ],
        },
        experience: {
          localBanner: "XỬ LÝ 100% CỤC BỘ · KHÔNG GỬI DỮ LIỆU RA NGOÀI",
          toolSwitchAria: "Chọn tiện ích cục bộ để dùng thử",
          jsonTabLabel: "JSON Formatter",
          gradientTabLabel: "CSS Gradient",
          inputLabel: "DỮ LIỆU JSON ĐẦU VÀO",
          outputLabel: "KẾT QUẢ KIỂM ĐỊNH",
          validLabel: "HỢP LỆ",
          invalidLabel: "LỖI CÚ PHÁP",
          invalidTitle: "JSON không hợp lệ",
          emptyError: "Nhập chuỗi JSON để định dạng hoặc kiểm tra cú pháp.",
          invalidError: "Không thể phân tích cú pháp JSON.",
          formatBtn: "Định dạng đẹp",
          minifyBtn: "Thu gọn (Minify)",
          invalidBtn: "Thử JSON lỗi",
          copyBtn: "Sao chép",
          copiedBtn: "Đã sao chép",
          resetBtn: "Khôi phục mẫu",
          colorStartLabel: "MÀU BẮT ĐẦU",
          colorEndLabel: "MÀU KẾT THÚC",
          angleLabel: "GÓC GRADIENT",
          copyCssBtn: "Sao chép CSS",
          liveEmbedNote:
            "Khung bên dưới không tự tải khi mở trang (0 iframe ban đầu). Nhấn khởi chạy để trải nghiệm toàn bộ 8 tiện ích thật từ nguyenanh-devtools.vercel.app.",
        },
        architecture: {
          heading: "Kiến trúc thuần trình duyệt không phụ thuộc máy chủ",
          lead: "Toàn bộ vòng đời dữ liệu — từ nhập liệu, kiểm định cú pháp đến sao chép kết quả — khép kín hoàn toàn trong phiên trình duyệt.",
          ariaLabel: "Sơ đồ kiến trúc thuần client-side của DevTools Suite",
          supportsOwnershipFilter: false,
          flowOrder: ["shell", "feature-modules", "browser-apis", "live-preview"],
          nodes: [
            {
              id: "shell",
              x: 128,
              y: 176,
              tag: "APP SHELL",
              label: "Workspace & Tool Switcher",
              owner: "mine",
              description:
                "Khung điều hướng gọn nhẹ cho phép chuyển đổi nhanh giữa 8 tiện ích lập trình mà không tải lại trang.",
              tech: "React 19 · Vite 8 · Tailwind CSS v4",
            },
            {
              id: "feature-modules",
              x: 410,
              y: 98,
              tag: "8 MODULES",
              label: "JSON · Gradient · SVG · JWT…",
              owner: "mine",
              description:
                "Mỗi tiện ích nằm trong thư mục feature riêng (json-formatter, gradient, svg-tool, badge-maker, jwt-inspector, markdown-previewer, pomodoro, shadow-generator).",
              tech: "Pure JS Transforms · Zero Backend",
            },
            {
              id: "browser-apis",
              x: 410,
              y: 256,
              tag: "WEB PLATFORM",
              label: "Clipboard · Web Audio · JSON",
              owner: "mine",
              description:
                "Tận dụng tối đa API gốc của trình duyệt như JSON.parse, Clipboard API và Web Audio API (âm báo Pomodoro) để giữ dung lượng tải cực nhỏ.",
              tech: "Native Browser APIs",
            },
            {
              id: "live-preview",
              x: 692,
              y: 176,
              tag: "OUTPUT",
              label: "Instant Preview & Copy",
              owner: "mine",
              description:
                "Phản hồi tức thì ngay khi gõ, báo lỗi cú pháp rõ ràng và sao chép kết quả chỉ với một chạm.",
              tech: "Client-Side Only · Vercel Static Hosting",
            },
          ],
          edges: [
            { from: "shell", to: "feature-modules", label: "SELECT TOOL" },
            { from: "feature-modules", to: "browser-apis", label: "LOCAL EXEC" },
            { from: "feature-modules", to: "live-preview", label: "SYNC UI" },
            { from: "browser-apis", to: "live-preview", label: "COPY/AUDIO", dashed: true },
          ],
        },
        decisions: [
          {
            title: "Giữ 100% xử lý cục bộ, không dùng eval hay server trung gian",
            choice: "Sử dụng trực tiếp JSON.parse / JSON.stringify, hàm thuần và Web API thay vì gọi API bên ngoài.",
            rationale:
              "Đảm bảo lập trình viên có thể dán cấu hình JSON hay chuỗi JWT thử nghiệm mà không lo dữ liệu rời khỏi trình duyệt, đồng thời đạt phản hồi tức thì.",
            tradeoff:
              "Không lưu lịch sử đồng bộ đa thiết bị giữa các máy khác nhau nếu người dùng không dùng bộ nhớ cục bộ.",
          },
          {
            title: "Nhúng bản chạy thử theo cơ chế On-demand Iframe trong portfolio",
            choice: "Chỉ tạo 1 thẻ <iframe> duy nhất sau khi người dùng chủ động nhấn mở và hủy hoàn toàn khi đóng.",
            rationale:
              "Tránh kéo tài nguyên bên ngoài khi người xem chỉ đọc mô tả dự án, giữ trang case study nhẹ và bảo toàn hiệu năng.",
            tradeoff:
              "Cần thêm một thao tác nhấn để mở bản chạy thử đầy đủ thay vì hiển thị ngay lập tức.",
          },
        ],
        techItems: [
          {
            name: "React 19 & Vite 8",
            group: "Frontend Core",
            purpose: "Cung cấp trải nghiệm chuyển công cụ tức thì và tốc độ đóng gói nhanh cho bộ tiện ích.",
          },
          {
            name: "Tailwind CSS v4",
            group: "UI System",
            purpose: "Thiết kế giao diện công cụ sắc nét, gọn gàng, tối ưu không gian soạn thảo và xem trước.",
          },
          {
            name: "Native Web APIs (Clipboard, Web Audio)",
            group: "Platform Capabilities",
            purpose: "Hỗ trợ sao chép 1 chạm và âm báo đồng hồ Pomodoro hoàn toàn không cần thư viện nặng hay backend.",
          },
          {
            name: "Lucide React",
            group: "Iconography",
            purpose: "Cung cấp hệ thống biểu tượng kỹ thuật thống nhất, nhẹ và dễ nhận diện nhanh từng thao tác.",
          },
        ],
        reflection: {
          outcomes: [
            "Đã triển khai thực tế tại nguyenanh-devtools.vercel.app với 8 tiện ích lập trình hoạt động hoàn toàn phía client.",
            "Trở thành dự án duy nhất trong portfolio tích hợp bản nhúng chạy thử thật theo yêu cầu kèm chế độ toàn màn hình.",
          ],
          limitations: [
            "Các tiện ích xử lý trên luồng chính (main thread) nên chỉ tối ưu cho payload JSON/SVG kích thước vừa và nhỏ.",
            "Chưa có chế độ lưu preset cá nhân đồng bộ qua nhiều trình duyệt.",
          ],
          nextSteps: [
            "Đưa tác vụ phân tích JSON cỡ lớn sang Web Worker để không làm khựng khung hình.",
            "Thêm phím tắt chuyển công cụ nhanh dạng command palette.",
          ],
        },
      },

      /* ==================================================================
       * 05. HMS — Hotel Management System Frontend (Archive Level 2)
       * ================================================================== */
      hms: {
        eyebrow: "ARCHIVE CASE STUDY · ANGULAR 17 FRONTEND",
        displayTitle: "HMS Frontend",
        plateBadge: "HOTEL MANAGEMENT · 3 PHÂN HỆ ANGULAR 17",
        primaryActionLabel: "Khám phá 3 phân hệ",
        experienceHeading: "Cấu trúc 3 phân hệ trên Angular 17 (Hotel Management System)",
        experienceLead:
          "Dự án giao diện quản lý và đặt phòng khách sạn (HMS-hotel-FE) phân tách rõ luồng Khách hàng, Nhân viên và Quản trị viên qua Angular Router và RxJS.",
        context: {
          problem:
            "Một hệ thống đặt phòng khách sạn trên web phải phục vụ song song khách đặt phòng (lọc phòng, áp mã giảm giá, giỏ đặt) lẫn đội ngũ lễ tân/quản trị mà không trộn lẫn quyền điều hướng.",
          audience: "Khách đặt phòng (Guest), nhân viên vận hành (Staff) và quản trị viên khách sạn (Admin).",
          scope: "Dự án lưu trữ chuyên về Frontend xây dựng trên Angular 17, TypeScript và RxJS (lưu ý: HMS là Hotel Management System, không phải hệ thống bệnh viện).",
        },
        contribution: {
          intro:
            "Phát triển tầng giao diện người dùng trong HMS-FE: bộ lọc phòng đa tiêu chí, giỏ đặt phòng, luồng mã giảm giá, màn hình điều hành cho Staff/Admin và phân quyền route bằng Angular Router.",
          items: [
            {
              title: "Phân hệ đặt phòng khách hàng (Guest)",
              detail: "Tìm kiếm phòng theo tiêu chí, xem chi tiết hạng phòng, quản lý giỏ đặt và áp dụng mã khuyến mãi.",
            },
            {
              title: "Phân hệ vận hành & quản trị (Staff / Admin)",
              detail: "Tách tuyến đường được bảo vệ theo vai trò để theo dõi trạng thái phòng và danh mục quản trị.",
            },
          ],
        },
        experience: {
          simBanner: "KIẾN TRÚC PHÂN HỆ ĐÃ XÁC MINH TỪ REPO HMS",
          verifiedTag: "ANGULAR 17 · TYPESCRIPT · RXJS",
          selectorAria: "Chọn phân hệ trong Hotel Management System Frontend",
          modules: [
            {
              id: "guest",
              tag: "GUEST PORTAL",
              label: "Khách đặt phòng",
              routeOrLayer: "Guest Routes · Reactive Forms & RxJS",
              heading: "Tìm kiếm đa tiêu chí, giỏ đặt phòng & mã giảm giá",
              summary: "Tập trung vào luồng chuyển đổi tự nhiên từ lọc hạng phòng tới xác nhận đặt phòng.",
              points: [
                "Lọc phòng theo ngày, số lượng khách và loại phòng với trạng thái đồng bộ bằng RxJS.",
                "Giỏ đặt phòng tính tổng chi phí và kiểm tra mã giảm giá trước khi gửi đơn.",
              ],
            },
            {
              id: "staff",
              tag: "STAFF PORTAL",
              label: "Nhân viên lễ tân",
              routeOrLayer: "Role-Guarded Routes · Operations UI",
              heading: "Theo dõi đơn đặt & trạng thái phòng hằng ngày",
              summary: "Cung cấp góc nhìn gọn để nhân viên kiểm tra lịch nhận/trả phòng và xử lý đơn khách.",
              points: [
                "Tách khỏi trang khách hàng bằng route guard theo vai trò đăng nhập.",
                "Cập nhật trạng thái phòng nhanh giúp tránh nhầm lẫn giữa các ca trực.",
              ],
            },
            {
              id: "admin",
              tag: "ADMIN PORTAL",
              label: "Quản trị viên",
              routeOrLayer: "Admin Module · Angular Router",
              heading: "Quản trị hạng phòng, giá bán & tài khoản",
              summary: "Tập trung cấu hình danh mục khách sạn, chính sách giá và kiểm soát quyền truy cập.",
              points: [
                "Quản lý danh sách hạng phòng, tiện nghi và chương trình khuyến mãi.",
                "Kiểm soát phân quyền truy cập giữa nhóm tài khoản Staff và Admin.",
              ],
            },
          ],
        },
        techItems: [
          {
            name: "Angular 17 & TypeScript",
            group: "Framework",
            purpose: "Cấu trúc ứng dụng doanh nghiệp chặt chẽ về kiểu dữ liệu và tổ chức thành phần rõ ràng.",
          },
          {
            name: "RxJS & Angular Router",
            group: "State & Routing",
            purpose: "Điều phối luồng dữ liệu bất đồng bộ cho bộ lọc/giỏ đặt phòng và bảo vệ tuyến đường theo vai trò.",
          },
        ],
        reflection: {
          outcomes: [
            "Củng cố kinh nghiệm xây dựng giao diện đa vai trò trong hệ sinh thái Angular bên cạnh React.",
          ],
          limitations: [
            "Kho lưu trữ công khai tập trung vào mã nguồn Frontend; cần API backend tương ứng khi chạy trọn luồng dữ liệu thật.",
          ],
          nextSteps: [
            "Chuyển đổi thêm các luồng trạng thái sang Angular Signals để tối giản code đăng ký Observable.",
          ],
        },
      },

      /* ==================================================================
       * 06. BSMS — Book Store Management System API (Archive Level 2)
       * ================================================================== */
      bsms: {
        eyebrow: "ARCHIVE CASE STUDY · .NET 9 WEB API",
        displayTitle: "BSMS API",
        plateBadge: "ASP.NET CORE 9 · REST + JWT + SWAGGER",
        primaryActionLabel: "Xem các REST Controller",
        experienceHeading: "Bản đồ REST Controller & luồng xác thực JWT (.NET 9)",
        experienceLead:
          "Khám phá các nhóm controller thực tế đã xây dựng trong repo BSMS cùng cách JWT Bearer, BCrypt và EF Core kết nối vào SQL Server.",
        context: {
          problem:
            "Một backend thương mại điện tử nhà sách cần tách rõ luồng duyệt sản phẩm công khai với các tác vụ giỏ hàng, đặt hàng, xuất hóa đơn và đánh giá có yêu cầu xác thực.",
          audience: "Ứng dụng client web/mobile cần bộ REST API có tài liệu Swagger rõ ràng.",
          scope: "Dự án lưu trữ Backend Web API xây dựng trên ASP.NET Core (.NET 9), Entity Framework Core và SQL Server.",
        },
        contribution: {
          intro:
            "Xây dựng toàn bộ các REST controller nghiệp vụ, lớp mô hình dữ liệu SQL Server qua EF Core, xác thực JWT Bearer kết hợp băm mật khẩu BCrypt và tài liệu Swagger/OpenAPI.",
          items: [
            {
              title: "Bộ REST Controller đầy đủ chu trình mua sách",
              detail:
                "Gồm BookController, ShoppingCartController, CartItemController, OrderController, OrderItemController, ReceiptController, RatingController, UploadController, UserController và LoginController.",
            },
            {
              title: "Xác thực JWT Bearer & tài liệu Swagger",
              detail: "Bảo vệ các endpoint cần đăng nhập bằng JWT không trạng thái và tự động sinh tài liệu thử nghiệm API qua Swashbuckle.",
            },
          ],
        },
        experience: {
          simBanner: "DANH MỤC CONTROLLER ĐÃ XÁC MINH TỪ REPO BSMS",
          verifiedTag: ".NET 9 · JWT BEARER · EF CORE",
          selectorAria: "Chọn nhóm REST controller trong BSMS API",
          modules: [
            {
              id: "auth",
              tag: "AUTH / JWT",
              label: "Login & User",
              routeOrLayer: "LoginController · UserController",
              heading: "Xác thực JWT Bearer & băm mật khẩu BCrypt",
              summary: "Kiểm tra thông tin đăng nhập, đối chiếu hash BCrypt và cấp phát token cho các request tiếp theo.",
              points: [
                "Dùng BCrypt.Net-Next bảo vệ mật khẩu lưu trong SQL Server.",
                "Cấu hình middleware JwtBearer bảo vệ các endpoint giỏ hàng và đơn hàng.",
              ],
            },
            {
              id: "catalog",
              tag: "CATALOG",
              label: "Book, Rating & Upload",
              routeOrLayer: "BookController · RatingController · UploadController",
              heading: "Danh mục đầu sách, ảnh bìa & đánh giá",
              summary: "Cung cấp dữ liệu sách, quản lý tải ảnh sản phẩm và lưu nhận xét người đọc.",
              points: [
                "Truy vấn và cập nhật thông tin đầu sách qua Entity Framework Core.",
                "Hỗ trợ tách riêng controller đánh giá (RatingController) và tải tệp (UploadController).",
              ],
            },
            {
              id: "commerce",
              tag: "COMMERCE",
              label: "Cart, Order & Receipt",
              routeOrLayer: "ShoppingCart · Order · Receipt Controllers",
              heading: "Chu trình giỏ hàng → đơn hàng → hóa đơn",
              summary: "Liên kết chặt các thực thể CartItem, OrderItem và Receipt trong cơ sở dữ liệu quan hệ.",
              points: [
                "Tách ShoppingCartController và CartItemController để thao tác linh hoạt từng đầu sách trong giỏ.",
                "Lưu vết đơn hàng và xuất hóa đơn qua OrderController và ReceiptController.",
              ],
            },
          ],
        },
        techItems: [
          {
            name: "ASP.NET Core (.NET 9)",
            group: "Web API",
            purpose: "Xây dựng các REST endpoint gọn, hiệu năng cao và cấu trúc controller tường minh.",
          },
          {
            name: "EF Core & SQL Server",
            group: "Persistence",
            purpose: "Mô hình hóa quan hệ giỏ hàng, chi tiết đơn hàng, hóa đơn và đánh giá sách.",
          },
          {
            name: "JWT Bearer, BCrypt & Swagger",
            group: "Auth & Docs",
            purpose: "Cấp phát token xác thực không trạng thái, băm mật khẩu an toàn và kiểm thử endpoint trực quan.",
          },
        ],
        reflection: {
          outcomes: [
            "Hoàn thiện trọn bộ API thương mại cơ bản cho nhà sách với tài liệu Swagger dễ kiểm thử.",
          ],
          limitations: [
            "Dự án lưu trữ tập trung vào REST API thuần, chưa tích hợp thanh toán trực tuyến hay rate limiting nâng cao.",
          ],
          nextSteps: [
            "Bổ sung bộ kiểm thử tích hợp tự động cho các luồng tạo đơn hàng và xác thực JWT.",
          ],
        },
      },

      /* ==================================================================
       * 07. SIMS — Student Information Management System (Archive Level 2)
       * ================================================================== */
      sims: {
        eyebrow: "ARCHIVE CASE STUDY · ASP.NET CORE MVC",
        displayTitle: "SIMS",
        plateBadge: ".NET 8 MVC · ASP.NET IDENTITY",
        primaryActionLabel: "Khám phá lớp MVC",
        experienceHeading: "Kiến trúc phân lớp ASP.NET Core MVC & Identity",
        experienceLead:
          "Xem cách các bộ điều khiển Auth, Admin, HomeController, ViewModels và ASP.NET Core Identity phối hợp trong ứng dụng quản lý thông tin sinh viên.",
        context: {
          problem:
            "Quản lý hồ sơ sinh viên và nghiệp vụ học vụ đòi hỏi phân tách rõ khu vực xác thực tài khoản với khu vực quản trị, đảm bảo dữ liệu hiển thị đúng quyền.",
          audience: "Quản trị viên đào tạo và người dùng có tài khoản đăng nhập vào hệ thống học vụ.",
          scope: "Dự án lưu trữ Full-stack xây dựng trên ASP.NET Core MVC (.NET 8), ASP.NET Core Identity và SQL Server.",
        },
        contribution: {
          intro:
            "Xây dựng kiến trúc ứng dụng MVC gồm các khu vực Auth và Admin, cấu hình Microsoft.AspNetCore.Identity.EntityFrameworkCore, ViewModels và Razor Views kết nối SQL Server.",
          items: [
            {
              title: "Tích hợp ASP.NET Core Identity",
              detail: "Quản lý đăng nhập, tài khoản và phân quyền truy cập bằng bộ thư viện Identity chuẩn của .NET 8.",
            },
            {
              title: "Tổ chức rõ Admin / Auth / ViewModels",
              detail: "Tách biệt controller quản trị với màn hình công khai để dễ kiểm soát quyền và bảo trì giao diện Razor.",
            },
          ],
        },
        experience: {
          simBanner: "CẤU TRÚC LỚP MVC ĐÃ XÁC MINH TỪ REPO SIMS",
          verifiedTag: ".NET 8 · ASP.NET IDENTITY · EF CORE",
          selectorAria: "Chọn thành phần trong kiến trúc SIMS",
          modules: [
            {
              id: "identity",
              tag: "AUTH & IDENTITY",
              label: "Auth & ASP.NET Identity",
              routeOrLayer: "Auth Controller · IdentityDbContext",
              heading: "Xác thực tài khoản & kiểm soát phiên chuẩn .NET",
              summary: "Tận dụng hạ tầng ASP.NET Core Identity để quản lý đăng nhập, mật khẩu và quyền người dùng.",
              points: [
                "Giảm rủi ro tự cài đặt xác thực thủ công nhờ chuẩn Identity trên EF Core.",
                "Chặn truy cập trái phép vào các action quản trị thông qua phân quyền controller.",
              ],
            },
            {
              id: "admin",
              tag: "ADMIN FLOW",
              label: "Admin Controller & Views",
              routeOrLayer: "Admin Controller · ViewModels · Razor Views",
              heading: "Quản trị thông tin sinh viên và tác vụ học vụ",
              summary: "Gom nghiệp vụ thêm/sửa/xem danh sách học vụ qua ViewModel tách biệt khỏi bảng dữ liệu gốc.",
              points: [
                "Dùng ViewModels kiểm soát chặt dữ liệu biểu mẫu gửi lên từ Razor Views.",
                "Kết nối trực tiếp SQL Server qua Entity Framework Core 8.",
              ],
            },
          ],
        },
        techItems: [
          {
            name: "ASP.NET Core MVC (.NET 8)",
            group: "Full-Stack MVC",
            purpose: "Cấu trúc server-rendered gọn nhẹ cho hệ thống quản lý học vụ nội bộ.",
          },
          {
            name: "ASP.NET Core Identity & EF Core",
            group: "Auth & Data",
            purpose: "Quản lý tài khoản/phân quyền an toàn và đồng bộ mô hình dữ liệu với SQL Server.",
          },
        ],
        reflection: {
          outcomes: [
            "Nắm chắc quy trình tích hợp ASP.NET Core Identity vào mô hình MVC truyền thống với SQL Server.",
          ],
          limitations: [
            "Giao diện server-rendered truyền thống, tập trung vào nghiệp vụ cốt lõi hơn là tương tác SPA phức tạp.",
          ],
          nextSteps: [
            "Bổ sung xuất báo cáo CSV/PDF và lọc phân trang phía cơ sở dữ liệu cho danh sách lớn.",
          ],
        },
      },

      /* ==================================================================
       * 08. JENKINS CI/CD PIPELINE (.NET 8) (Archive Level 2)
       * ================================================================== */
      "jenkins-dotnet": {
        eyebrow: "ARCHIVE CASE STUDY · CI/CD PRACTICE",
        displayTitle: "Jenkins .NET CI/CD",
        plateBadge: "DECLARATIVE JENKINSFILE · IIS + DOCKER",
        primaryActionLabel: "Chạy mô phỏng pipeline",
        experienceHeading: "Mô phỏng chuỗi giai đoạn trong Jenkinsfile (.NET 8)",
        experienceLead:
          "Nhấn 'Chạy mô phỏng pipeline' để theo dõi thứ tự thực thi các stage có thật trong file Jenkinsfile và Dockerfile.runtime của repo thực hành jenkin.net.",
        context: {
          problem:
            "Việc build, chạy test, publish rồi sao chép gói triển khai vào IIS hoặc đóng gói Docker thủ công rất dễ thiếu bước và sai lệch giữa các lần phát hành.",
          audience: "Lập trình viên .NET tìm hiểu tự động hóa quy trình tích hợp và triển khai liên tục (CI/CD).",
          scope: "Kho lưu trữ thực hành & học tập CI/CD (jenkin.net) với Declarative Jenkinsfile và Docker runtime .NET 8, không phải hạ tầng production doanh nghiệp.",
        },
        contribution: {
          intro:
            "Viết pipeline khai báo Jenkinsfile tự động nối liền từ bước lấy mã nguồn đến triển khai IIS và đóng gói Docker, kèm Dockerfile.runtime dựa trên mcr.microsoft.com/dotnet/aspnet:8.0.",
          items: [
            {
              title: "Declarative Jenkinsfile đầy đủ chu trình .NET",
              detail: "Khai báo rõ từng stage: Clone, Restore Packages, Build, Run Tests, Publish, chuỗi triển khai IIS và đóng gói container Docker.",
            },
            {
              title: "Đóng gói môi trường chạy gọn nhẹ với Docker",
              detail: "Tạo Dockerfile.runtime từ image aspnet:8.0 giúp chạy gói publish độc lập với môi trường máy cục bộ.",
            },
          ],
        },
        experience: {
          simBanner: "MÔ PHỎNG CỤC BỘ · REPO THỰC HÀNH JENKINSFILE",
          runBtn: "Chạy mô phỏng pipeline",
          replayBtn: "Chạy lại pipeline",
          resetBtn: "Đặt lại",
          pipelineAria: "Các giai đoạn tuần tự trong Jenkinsfile của dự án .NET 8",
          statusIdle: "CHỜ CHẠY",
          statusRunning: "ĐANG THỰC THI",
          statusDone: "HOÀN TẤT MÔ PHỎNG",
          stages: [
            {
              id: "clone",
              label: "Clone",
              tool: "GIT",
              stageRef: "STAGE 01 // Clone",
              detail: "Kéo mã nguồn nhánh mới nhất từ repository vào workspace của Jenkins agent.",
              command: "git checkout / SCM pull → workspace",
            },
            {
              id: "restore-build",
              label: "Restore & Build",
              tool: "DOTNET CLI",
              stageRef: "STAGE 02–03 // Restore Packages → Build",
              detail: "Khôi phục gói NuGet và biên dịch solution .NET 8 ở cấu hình Release để sớm phát hiện lỗi biên dịch.",
              command: "dotnet restore && dotnet build --configuration Release",
            },
            {
              id: "test",
              label: "Run Tests",
              tool: "XUNIT/NUNIT",
              stageRef: "STAGE 04 // Run Tests",
              detail: "Thực thi kiểm thử tự động trước khi cho phép đóng gói và triển khai; thất bại ở bước này sẽ dừng pipeline.",
              command: "dotnet test --no-build --configuration Release",
            },
            {
              id: "publish",
              label: "Publish",
              tool: "ARTIFACTS",
              stageRef: "STAGE 05 // Publish",
              detail: "Xuất bản gói nhị phân đã biên dịch sẵn sàng cho cả máy chủ IIS lẫn container Docker.",
              command: "dotnet publish -c Release -o ./publish",
            },
            {
              id: "iis",
              label: "IIS Deploy",
              tool: "WINDOWS IIS",
              stageRef: "STAGE 06–09 // Stop IIS → Copy → Start → Ensure Site",
              detail: "Dừng IIS App Pool để tránh khóa file DLL, làm sạch & sao chép thư mục triển khai rồi khởi động lại site.",
              command: "Stop IIS → Clean & Copy Deploy Folder → Start IIS → Ensure Site",
            },
            {
              id: "docker",
              label: "Docker Runtime",
              tool: "DOCKER",
              stageRef: "STAGE 11–12 // Build Image → Run Container",
              detail: "Đóng gói thư mục publish vào image dựa trên mcr.microsoft.com/dotnet/aspnet:8.0 và khởi chạy container kiểm chứng.",
              command: "docker build -f Dockerfile.runtime . && docker run -d ...",
            },
          ],
        },
        techItems: [
          {
            name: "Jenkins (Declarative Pipeline)",
            group: "CI/CD Automation",
            purpose: "Khai báo rõ từng bước build, test và triển khai dưới dạng mã nguồn kiểm soát phiên bản (Jenkinsfile).",
          },
          {
            name: "Docker & .NET 8 Runtime",
            group: "Containerization",
            purpose: "Đóng gói gói publish bằng image aspnet:8.0 gọn nhẹ, nhất quán môi trường chạy.",
          },
        ],
        reflection: {
          outcomes: [
            "Hiểu thực tế vòng đời triển khai ứng dụng .NET từ bước dừng IIS App Pool tránh khóa tệp tới đóng gói Docker runtime.",
          ],
          limitations: [
            "Đây là dự án thực hành quy trình CI/CD trên môi trường học tập, chưa bao gồm triển khai zero-downtime hay quản lý secret cấp doanh nghiệp.",
          ],
          nextSteps: [
            "Tách cấu hình biến môi trường qua Jenkins Credentials và bổ sung bước health-check sau khi container khởi chạy.",
          ],
        },
      },

      /* ==================================================================
       * 09. PERSONAL PORTFOLIO (Archive Level 2 — Meta Engineering Study)
       * ================================================================== */
      portfolio: {
        eyebrow: "BEHIND THE PORTFOLIO · REACT 19 + DESIGN SYSTEM",
        displayTitle: "Personal Portfolio",
        plateBadge: "FEATURE-BASED · NA DESIGN SYSTEM · VI/EN",
        primaryActionLabel: "Khám phá kiến trúc web này",
        experienceHeading: "Khám phá kiến trúc chính website bạn đang xem",
        experienceLead:
          "Thay vì nhúng iframe lặp vô hạn, bản đồ kiến trúc dưới đây cho phép bạn chạm vào từng thư mục thật trong mã nguồn V2 và xem các biến màu NA Design System đang phản hồi trực tiếp theo giao diện Sáng/Tối.",
        context: {
          problem:
            "Làm thế nào để một website portfolio vừa đại diện trung thực cho 5 lĩnh vực (Lập trình, Robotics, Nhúng, Giảng dạy, Nghệ thuật), vừa có các trải nghiệm tương tác giàu chiều sâu mà vẫn nhẹ, dễ bảo trì và đạt chuẩn truy cập WCAG AA?",
          audience:
            "Nhà tuyển dụng Frontend/Full-stack, đối tác kỹ thuật, học viên/phụ huynh và cộng đồng sáng tạo.",
          scope:
            "Dự án cá nhân tự thiết kế và kỹ thuật hóa toàn diện qua các đợt nâng cấp có kiểm định tự động (V2 trên nhánh redesign/v2).",
        },
        contribution: {
          intro:
            "Tự kiến trúc mã nguồn theo mô hình Feature-based + Page-based, xây dựng NA Design System hai giao diện Sáng/Tối, hệ thống nội dung song ngữ VI/EN có script kiểm tra tự động và các mô-đun mô phỏng WebGL2/Canvas tự tạm dừng khi ra khỏi khung nhìn.",
          items: [
            {
              title: "Kiến trúc tách rạch ròi theo tính năng & code-splitting theo route",
              detail:
                "Tách src/app, src/pages, src/features, src/shared, src/content, src/styles; mọi trang con và trải nghiệm nặng đều tải lười (React.lazy) để giữ gói khởi động gọn.",
            },
            {
              title: "Kiểm định chất lượng tự động trước khi phát hành",
              detail:
                "Tự viết các script validate:content, validate:design (kiểm tra 100% tương phản WCAG AA & biến CSS) và validate:seo chạy trong một lệnh check:release.",
            },
          ],
        },
        experience: {
          simBanner: "KIẾN TRÚC THỰC TẾ CỦA REPO HIỆN TẠI · KHÔNG NHÚNG IFRAME LẶP",
          metricsNote: "149 PRIMITIVES · 89/89 DARK/LIGHT TOKENS · WCAG AA",
          layersAria: "Chọn thư mục kiến trúc trong mã nguồn portfolio",
          liveTokensLabel: "LIVE NA DESIGN SYSTEM TOKENS (ĐỔI THEO THEME SÁNG/TỐI)",
          layers: [
            {
              id: "app",
              path: "src/app/",
              shortRole: "Router, Layouts & Providers",
              title: "Hạ tầng ứng dụng, định tuyến & ngữ cảnh toàn cục",
              description:
                "Quản lý React Router 8 với lazy route chunks, khung trang MainLayout / ProjectLayout và các Provider cho Theme, Ngôn ngữ VI/EN và Motion.",
              examples: ["src/app/router.jsx", "src/app/layouts/MainLayout.jsx", "src/app/providers/ThemeProvider.jsx"],
            },
            {
              id: "pages",
              path: "src/pages/",
              shortRole: "Thin Route Orchestrators",
              title: "Các trang cấp tuyến đường gọn nhẹ",
              description:
                "Mỗi tuyến đường (/, /development, /projects/:slug, /robotics, /embedded, /teaching, /creative, /about, /contact) chỉ giữ vai trò lắp ghép dữ liệu và feature.",
              examples: ["src/pages/home/HomePage.jsx", "src/pages/development/DevelopmentPage.jsx", "src/pages/project-detail/ProjectDetailPage.jsx"],
            },
            {
              id: "features",
              path: "src/features/",
              shortRole: "Interactive Engineering Modules",
              title: "Các mô-đun tương tác chuyên biệt theo lĩnh vực",
              description:
                "Đóng gói hoàn chỉnh từng trải nghiệm: Five Worlds, Động cơ 3D WebGL2, Phòng lab cảm biến Robotics, Máy vẽ XY Plotter và Hệ thống Case Studies tương tác.",
              examples: ["src/features/hero/", "src/features/motor-3d/", "src/features/case-studies/"],
            },
            {
              id: "shared",
              path: "src/shared/",
              shortRole: "Hooks, Motion & UI Primitives",
              title: "Tiện ích tái sử dụng & kiểm soát vòng đời hiệu năng",
              description:
                "Chứa useAnimationVisibility (tự ngắt animation khi khuất màn hình hoặc đổi tab), MotionLinks (View Transitions API) và bộ component dùng chung.",
              examples: ["src/shared/hooks/useAnimationVisibility.js", "src/shared/motion/MotionLinks.jsx"],
            },
            {
              id: "content",
              path: "src/content/",
              shortRole: "Bilingual VI/EN Registry",
              title: "Hệ thống nội dung song ngữ có kiểm định tự động",
              description:
                "Tách biệt hoàn toàn dữ liệu dự án, hồ sơ và bản dịch VI/EN khỏi JSX; kiểm tra đối xứng khóa và lọc thông tin nhạy cảm qua npm run validate:content.",
              examples: ["src/content/projects/", "src/content/locales/caseStudies.js", "scripts/validate-content.mjs"],
            },
            {
              id: "styles",
              path: "src/styles/",
              shortRole: "NA Design System Tokens",
              title: "Hệ thống token 3 tầng hiệu chỉnh tương phản WCAG AA",
              description:
                "Gồm 149 primitive tokens, 89/89 semantic tokens đồng bộ tuyệt đối giữa Dark & Light và 6 bộ màu nhấn theo lĩnh vực, được kiểm định bằng validate:design.",
              examples: ["src/styles/tokens/primitives.css", "src/styles/themes/dark.css", "src/styles/themes/light.css"],
            },
          ],
        },
        techItems: [
          {
            name: "React 19, Vite 8 & React Router 8",
            group: "Core Platform",
            purpose: "Định tuyến đa trang kết hợp code-splitting theo từng route và từng mô-đun tương tác nặng.",
          },
          {
            name: "Custom CSS Design Tokens & Tailwind 3.4",
            group: "Design System",
            purpose: "Đồng bộ tuyệt đối giao diện Sáng/Tối đạt chuẩn tương phản WCAG AA và hỗ trợ chuyển đổi mượt không chớp trắng.",
          },
          {
            name: "WebGL2, Canvas, SVG & View Transitions",
            group: "Creative Tech",
            purpose: "Tạo bản sắc kỹ thuật giàu tương tác đồng thời tự tạm dừng vòng lặp khi ngoài khung nhìn hoặc bật giảm chuyển động.",
          },
        ],
        reflection: {
          outcomes: [
            "Xây dựng được một nền tảng portfolio mô-đun có thể mở rộng từng lĩnh vực mà không làm vỡ hệ thống chung.",
            "Thiết lập quy trình kiểm thử tự động (lint, content parity, design tokens, SEO, preview smoke test) chạy trước mỗi commit.",
          ],
          limitations: [
            "Phiên bản V2 vẫn đang hoàn thiện dần từng trang chuyên sâu (Robotics, Embedded, Teaching, Creative) theo lộ trình từng đợt.",
          ],
          nextSteps: [
            "Hoàn thiện đồng bộ các trang chuyên ngành tiếp theo (V2.24+) và triển khai kiểm thử Lighthouse định kỳ sau khi gom toàn bộ V2.",
          ],
        },
      },
    },
  },

  /* ========================================================================
   * ENGLISH CONTENT (100% Structural & Factual Parity with Vietnamese)
   * ======================================================================== */
  en: {
    ui: UI_EN,
    projects: {
      /* ==================================================================
       * 01. EMS-CAD (Featured Level 1)
       * ================================================================== */
      "ems-cad": {
        eyebrow: "CASE STUDY 01 · WEB FRONTEND",
        displayTitle: "EMS-CAD",
        plateBadge: "3 ROLES · REAL-TIME DISPATCH MAP",
        primaryActionLabel: "Try dispatch console",
        experienceHeading: "Multi-Role Dispatch Command Center (Interface Simulation)",
        experienceLead:
          "Switch seamlessly across the three web portals I built in React — Admin, Dispatcher and Provider — while running a fictional dispatch scenario whose live progress stays synchronized across roles.",
        context: {
          problem:
            "Emergency dispatch workflows require administrators, dispatchers and medical providers to read the same evolving incident from very different operational angles. Cluttered screens or out-of-sync maps slow down coordination immediately.",
          audience:
            "Three web-based operational roles: Administrators (Admin), Shift Dispatchers (Dispatcher) and Medical Service Providers / Hospitals (Provider).",
          scope:
            "A 4-member university graduation project. This is an academic prototype demonstrating healthcare management and real-time dispatch workflows — not deployed in live emergency services.",
        },
        contribution: {
          intro:
            "I developed the entire Web Frontend application (datn-website) — feature-based folder structure, role-specific layouts, Zustand state stores, React Leaflet maps, WebSocket/STOMP live subscriptions — and participated in team system deployment.",
          items: [
            {
              title: "Three role-scoped web portals",
              detail:
                "Structured features/admin, features/dispatcher, features/provider, features/hospital with dedicated layouts (AdminLayout, DispatcherLayout) and protected routing via React Router 7.",
            },
            {
              title: "Interactive operational maps & ambulance route visualization",
              detail:
                "Integrated Leaflet / React Leaflet to render operation zones (operationZoneService), medical facilities (medicalHospitalService), calculated routes and live mission unit markers.",
            },
            {
              title: "Real-time WebSocket/STOMP sync & service layer",
              detail:
                "Built the @stomp/stompjs transport (websocketService.js), modular Axios API services (dispatchRequestService, dispatchMissionService, dispatchResourceService) and lightweight Zustand stores.",
            },
          ],
          disclaimer:
            "Transparent attribution: I served as Frontend Developer in a 4-person team (not team leader). The Spring Boot backend services, React Native mobile app, AI-assisted processing and PostgreSQL/PostGIS/OSRM database architecture were developed by teammates.",
        },
        experience: {
          simBanner: "INTERFACE SIMULATION · FICTIONAL DATA",
          roleSwitchAria: "Select an EMS-CAD web role perspective",
          scenarioStatusLabel: "SCENARIO STATUS",
          pausedLabel: "PAUSED",
          mapAria: "Fictional dispatch grid map tracing simulated ambulance AMB-04 from HUB-A to CASE-04",
          startBtn: "Start dispatch",
          replayBtn: "Replay scenario",
          pauseBtn: "Pause",
          continueBtn: "Resume",
          resetBtn: "Reset",
          fictionalNote: "Strictly fictional coordinates & units · Not connected to live emergency services",
          phaseLabels: {
            idle: "STANDBY",
            alert: "INCIDENT RECEIVED",
            routing: "ROUTING FROM HUB-A",
            enroute: "AMB-04 EN ROUTE",
            arrived: "ARRIVED ON SCENE",
          },
          phaseDescriptions: {
            idle: "Press 'Start dispatch' to watch map progress and role consoles update together across all three perspectives.",
            alert: "Fictional incident CASE-04 received. A live event notifies the Dispatcher console over the STOMP channel.",
            routing: "Unit AMB-04 is assigned from HUB-A and receives a calculated street polyline rendered on React Leaflet.",
            enroute: "Simulated coordinates for AMB-04 stream along the route; switch to Admin or Provider mid-mission without losing progress.",
            arrived: "AMB-04 reached CASE-04. Mission state synchronizes cleanly across the Dispatcher and Provider portals.",
          },
          roles: {
            admin: {
              label: "Admin",
              moduleTag: "ADMIN LAYOUT · NETWORK GOVERNANCE",
              heading: "Operation zones, facilities & analytics",
              summary:
                "Oversees geographic coverage zones (operationZoneService), medical hubs, user access and Recharts operational summaries.",
              items: [
                {
                  tag: "ZONES",
                  title: "Coverage boundary supervision",
                  detail: "The dashed boundary highlights the operational sector configured and monitored from the Admin portal.",
                },
                {
                  tag: "PROVIDERS",
                  title: "Hospital & provider registry",
                  detail: "Manages readiness metadata for HUB-A, HUB-B and role permissions across teams.",
                },
              ],
            },
            dispatcher: {
              label: "Dispatcher",
              moduleTag: "DISPATCHER LAYOUT · LIVE OPERATIONS",
              heading: "Incident intake & live map dispatch",
              summary:
                "Primary command view during active alerts: triage incoming requests (dispatchRequestService), assign available units and monitor live movement.",
              items: [
                {
                  tag: "QUEUE",
                  title: "Priority incident feed (CASE-04)",
                  detail: "Keeps incoming alerts and unit assignment visible beside the map without disruptive page reloads.",
                },
                {
                  tag: "MISSION",
                  title: "Real-time mission tracking",
                  detail: "Consumes WebSocket/STOMP updates to animate active unit markers on React Leaflet.",
                },
              ],
            },
            provider: {
              label: "Provider",
              moduleTag: "PROVIDER PORTAL · MEDICAL UNIT",
              heading: "Fleet status & receiving handoff",
              summary:
                "Enables medical providers to monitor assigned ambulances (dispatchResourceService) and prepare hospital intake upon arrival.",
              items: [
                {
                  tag: "FLEET",
                  title: "Unit telemetry overview (AMB-04)",
                  detail: "Displays fleet availability and live route completion percentage for dispatched vehicles.",
                },
                {
                  tag: "HANDOFF",
                  title: "Synchronized arrival notice",
                  detail: "Receives live status transitions so clinical teams know when the unit reaches the scene.",
                },
              ],
            },
          },
        },
        architecture: {
          heading: "Web Frontend architecture & team ownership boundary",
          lead: "Toggle 'My Contribution' vs 'Full System' to inspect the exact boundary between the Web Frontend I built and teammate-owned backend services.",
          ariaLabel: "EMS-CAD system architecture diagram highlighting frontend ownership vs teammate services",
          supportsOwnershipFilter: true,
          flowOrder: ["web-roles", "state-map", "api-ws", "backend-core", "geo-routing", "mobile-ai"],
          nodes: [
            {
              id: "web-roles",
              x: 128,
              y: 84,
              tag: "REACT 19 UI",
              label: "Admin / Dispatcher / Provider",
              owner: "mine",
              description:
                "Three role-oriented UI modules with dedicated layouts and protected navigation via React Router 7 to keep each workflow focused.",
              tech: "React 19 · React Router 7 · Tailwind CSS · Recharts",
            },
            {
              id: "state-map",
              x: 410,
              y: 84,
              tag: "CLIENT CORE",
              label: "Zustand + React Leaflet",
              owner: "mine",
              description:
                "Manages auth/topbar stores (useAuthStore, useHospitalAuthStore, useTopbarStore) alongside interactive Leaflet map layers for zones, hubs and units.",
              tech: "Zustand 5 · Leaflet · React Leaflet 5",
            },
            {
              id: "api-ws",
              x: 692,
              y: 84,
              tag: "TRANSPORT",
              label: "Axios + STOMP/WS",
              owner: "mine",
              description:
                "Encapsulates REST endpoints for requests, missions, resources and zones while maintaining STOMP subscriptions for live event updates.",
              tech: "Axios · @stomp/stompjs 7 · WebSocket",
            },
            {
              id: "backend-core",
              x: 692,
              y: 230,
              tag: "TEAM BACKEND",
              label: "Spring Boot Services",
              owner: "team",
              description:
                "Core domain APIs and STOMP message broker built by backend teammates; I collaborated on API contract integration and end-to-end verification.",
              tech: "Spring Boot · REST · STOMP Broker",
            },
            {
              id: "geo-routing",
              x: 410,
              y: 230,
              tag: "TEAM DATA/GEO",
              label: "PostgreSQL + PostGIS + OSRM",
              owner: "team",
              description:
                "Spatial data persistence and OSRM route calculation maintained by teammates and packaged with Docker for the graduation demo.",
              tech: "PostgreSQL · PostGIS · OSRM · Docker",
            },
            {
              id: "mobile-ai",
              x: 128,
              y: 230,
              tag: "TEAM EXTENSIONS",
              label: "React Native + AI Assist",
              owner: "shared",
              description:
                "Mobile responder client and AI-assisted components developed by teammates; I participated in deployment coordination and web event rendering.",
              tech: "React Native · AI-assisted processing · Deployment",
            },
          ],
          edges: [
            { from: "web-roles", to: "state-map", label: "STATE / VIEW" },
            { from: "state-map", to: "api-ws", label: "REST / SUB" },
            { from: "api-ws", to: "backend-core", label: "HTTP / WS" },
            { from: "backend-core", to: "geo-routing", label: "SQL / OSRM" },
            { from: "mobile-ai", to: "backend-core", label: "EVENTS", dashed: true, curveY: 318 },
          ],
        },
        decisions: [
          {
            title: "Organizing features by role and isolating domain services",
            choice: "Split src/features/ into admin, dispatcher, provider, hospital, auth and placed all HTTP/WS integration inside src/services/.",
            rationale:
              "Each role evolves at a different pace and handles distinct actions; feature isolation kept dispatch updates from destabilizing admin views.",
            tradeoff:
              "Shared tables and status badges required explicit discipline to avoid duplicating markup between provider and hospital.",
          },
          {
            title: "Choosing Zustand for lightweight client state",
            choice: "Used focused Zustand stores (useAuthStore, useHospitalAuthStore, useTopbarStore) while keeping map-transient state local.",
            rationale:
              "Minimized boilerplate for multi-role session state and prevented unnecessary full-tree re-renders during live map events.",
            tradeoff:
              "Requires clear conventions separating global auth/navigation state from per-mission screen state.",
          },
          {
            title: "Combining Axios REST requests with STOMP WebSocket push",
            choice: "Handled authoritative CRUD mutations over Axios REST while subscribing to live status updates via @stomp/stompjs.",
            rationale:
              "Keeps command acknowledgments explicit while allowing the Leaflet map to react immediately when mission state changes.",
            tradeoff:
              "Demands strict topic cleanup and reconnect handling across route transitions and logout flows.",
          },
        ],
        techItems: [
          {
            name: "React 19 & Vite",
            group: "Frontend Core",
            purpose: "Delivers a responsive SPA across three operational portals with fast iteration during team integration.",
          },
          {
            name: "React Leaflet & Leaflet",
            group: "Geospatial UI",
            purpose: "Renders interactive maps for incidents, medical hubs, coverage zones and moving ambulance units.",
          },
          {
            name: "WebSocket & @stomp/stompjs",
            group: "Real-Time",
            purpose: "Receives live incident and mission updates from the Spring Boot backend without heavy polling.",
          },
          {
            name: "Zustand & React Router 7",
            group: "State & Routing",
            purpose: "Separates multi-role session stores and guards routes independently for Admin, Dispatcher and Provider.",
          },
          {
            name: "Axios & Recharts",
            group: "Data & Analytics",
            purpose: "Structures domain API services cleanly and renders operational summaries inside the Admin dashboard.",
          },
          {
            name: "Tailwind CSS",
            group: "Styling",
            purpose: "Maintains dense, scannable UI consistency across dispatch tables, status badges and modal dialogs.",
          },
        ],
        reflection: {
          outcomes: [
            "Delivered all three web portals (Admin, Dispatcher, Provider) integrated end-to-end with the team's backend.",
            "Successfully wired React Leaflet operational maps with WebSocket/STOMP live updates in a graduation prototype.",
            "Strengthened cross-functional collaboration across Frontend, Backend, Mobile and deployment workflows.",
          ],
          limitations: [
            "Academic prototype only — not audited for production high-availability load or real medical-safety compliance.",
            "Tested with simulated incident scenarios rather than live municipal emergency infrastructure.",
          ],
          nextSteps: [
            "Add an explicit connection-health banner and offline action queue for intermittent dispatcher connectivity.",
            "Introduce marker clustering if concurrent fleet and incident volumes scale into the hundreds.",
          ],
        },
      },

      /* ==================================================================
       * 02. CINEMA MANAGEMENT SYSTEM (Featured Level 1)
       * ================================================================== */
      "cinema-management": {
        eyebrow: "CASE STUDY 02 · FULL-STACK .NET 8",
        displayTitle: "Cinema Booking",
        plateBadge: ".NET 8 MVC · SEAT CONFLICT PREVENTION",
        primaryActionLabel: "Try seat conflict lab",
        experienceHeading: "Interactive Auditorium & Two-User Conflict Lab",
        experienceLead:
          "Switch between the Two-User Conflict simulator — demonstrating how a contested seat is confirmed only once — and Single-User Booking with full arrow-key auditorium navigation.",
        context: {
          problem:
            "Online cinema ticketing faces a classic concurrency hazard: two customers both see seat C4 available and submit booking requests almost simultaneously. Without re-verifying seat availability before confirming, double-booked tickets break customer trust.",
          audience:
            "Moviegoers browsing showtimes and picking seats online, plus cinema staff and admins managing venues, films and screening schedules.",
          scope:
            "An independently built full-stack web application using ASP.NET Core MVC (.NET 8), Entity Framework Core and SQL Server.",
        },
        contribution: {
          intro:
            "I independently designed and implemented the full CMS codebase: relational SQL Server models in CinemaDbContext, role-separated MVC controllers, BCrypt password hashing, Razor Views and seat availability verification during booking confirmation.",
          items: [
            {
              title: "Complete relational cinema domain model",
              detail:
                "Modeled Cinema, Theatre, Movie, Genre, ShowingTime, Seat, SeatType, Booking, BookingSeat, User and Role via EF Core.",
            },
            {
              title: "Role-separated MVC controllers & ViewModels",
              detail:
                "Built MovieC, ShowMovie, book, Customer, staff, admin and LoginController with dedicated confirmation ViewModels (BookingConfirmViewModel, BookingSuccessViewModel).",
            },
            {
              title: "Interactive seat map & duplicate-booking prevention",
              detail:
                "Connected seat selection per screening to database availability checks before persisting bookings so competing requests cannot both claim the same seat.",
            },
          ],
        },
        experience: {
          simBanner: "FRONTEND DEMONSTRATION · NO LIVE SERVER",
          modeSwitchAria: "Select cinema interaction mode",
          conflictModeLabel: "Two-user conflict",
          singleModeLabel: "Single booking",
          screenLabel: "AUDITORIUM 01 SCREEN",
          auditoriumAria: "5 by 8 cinema seating map; use arrow keys to navigate seats",
          seatPrefix: "Seat",
          legendAria: "Seat status legend",
          legend: {
            available: "Available",
            selected: "Selected",
            reserved: "Reserved",
            conflict: "Conflict",
          },
          sharedStateHeading: "SHARED SEAT STATE MONITOR",
          userALabel: "USER A",
          userBLabel: "USER B",
          targetSeatLabel: "Target seat",
          userASuccess: "Confirmed seat {seat} — first request accepted.",
          userBUnavailable: "Seat {seat} is no longer available — duplicate booking prevented; prompt to pick another seat.",
          requestingText: "Submitting booking check…",
          readyText: "Pick any open seat on the map, then run the simulation.",
          timelineStep1: "Both User A and User B select open seat {seat}.",
          timelineStep2: "Competing confirmation requests hit the availability check.",
          timelineStep3: "Seat {seat} is granted only to User A; User B receives an unavailable notice.",
          runConflictBtn: "Simulate simultaneous booking",
          resetBtn: "Reset auditorium",
          singlePanelHeading: "SINGLE-USER BOOKING (UP TO 4 SEATS)",
          selectedSeatsTemplate: "Selected seats: {seats}",
          pickSeatHint: "Choose one or more open seats (up to 4) and confirm.",
          confirmSeatBtn: "Confirm seats",
          ticketBadge: "FICTIONAL DEMO TICKET",
          ticketShowTitle: "Demo Screening · Auditorium 01",
          ticketSeatsLabel: "Seats",
          ticketDisclaimer: "Illustrative booking flow artifact only",
          keyboardNote: "Keyboard support: Tab into the grid, move with ↑ ↓ ← →, press Space/Enter to toggle.",
        },
        architecture: {
          heading: "ASP.NET Core MVC architecture & booking verification flow",
          lead: "Every request from seat selection to booking persistence flows through typed MVC controllers and Entity Framework Core into SQL Server.",
          ariaLabel: "Cinema Management System ASP.NET Core MVC architecture diagram",
          supportsOwnershipFilter: false,
          flowOrder: ["razor-ui", "mvc-controllers", "booking-check", "ef-core", "sql-server"],
          nodes: [
            {
              id: "razor-ui",
              x: 124,
              y: 176,
              tag: "PRESENTATION",
              label: "Razor Views + Seat UI",
              owner: "mine",
              description:
                "Renders movie listings, screening timetables and interactive seat selection backed by dedicated confirmation ViewModels.",
              tech: "Razor Views · HTML/CSS · JavaScript",
            },
            {
              id: "mvc-controllers",
              x: 382,
              y: 90,
              tag: "ASP.NET CORE",
              label: "MVC Controllers",
              owner: "mine",
              description:
                "Separates concerns across MovieC, ShowMovie, book, Customer, staff, admin and LoginController (with BCrypt authentication).",
              tech: "C# · .NET 8 · BCrypt.Net-Next",
            },
            {
              id: "booking-check",
              x: 668,
              y: 90,
              tag: "BOOKING FLOW",
              label: "Seat Availability Check",
              owner: "mine",
              description:
                "Validates BookingRequest seats against existing BookingSeat records for the chosen screening before creating confirmed bookings.",
              tech: "BookingRequest · BookingConfirmViewModel",
            },
            {
              id: "ef-core",
              x: 668,
              y: 262,
              tag: "ORM LAYER",
              label: "CinemaDbContext (EF Core)",
              owner: "mine",
              description:
                "Maps relational entities (Cinema, Theatre, ShowingTime, Seat, Booking, BookingSeat) cleanly through EF Core.",
              tech: "Entity Framework Core 8",
            },
            {
              id: "sql-server",
              x: 382,
              y: 262,
              tag: "DATABASE",
              label: "SQL Server",
              owner: "mine",
              description:
                "Acts as the single source of truth for venues, schedules, seat maps and confirmed ticket reservations.",
              tech: "Microsoft SQL Server",
            },
          ],
          edges: [
            { from: "razor-ui", to: "mvc-controllers", label: "HTTP POST" },
            { from: "mvc-controllers", to: "booking-check", label: "VALIDATE" },
            { from: "booking-check", to: "ef-core", label: "QUERY/SAVE" },
            { from: "ef-core", to: "sql-server", label: "SQL" },
            { from: "sql-server", to: "razor-ui", label: "SEAT STATE", dashed: true },
          ],
        },
        decisions: [
          {
            title: "Separating physical Seat records from per-showtime BookingSeat",
            choice: "Modeled room seats once per theatre and tracked reservations per screening through the BookingSeat join entity.",
            rationale:
              "A single auditorium hosts many screenings daily; decoupling physical seats from per-screening bookings keeps schemas normalized and prevents schedule duplication.",
            tradeoff:
              "Rendering open seats requires joining room layout seats with reserved records filtered by ShowingTime.",
          },
          {
            title: "Dedicated ViewModels for booking confirmation steps",
            choice: "Introduced BookingRequest, BookingConfirmViewModel and BookingSuccessViewModel instead of binding raw EF entities to views.",
            rationale:
              "Prevents over-posting vulnerabilities and keeps each step of the ticket checkout focused on only the fields the screen needs.",
            tradeoff:
              "Adds light mapping boilerplate inside the booking controller.",
          },
          {
            title: "Server-rendered ASP.NET Core MVC for solo full-stack focus",
            choice: "Kept controllers, Razor Views and EF Core inside a single .NET 8 solution.",
            rationale:
              "Maximized focus on relational schema correctness, role permissions and booking integrity without splitting deployment pipelines.",
            tradeoff:
              "Competing browsers do not receive live push seat updates before submit without adding a real-time hub like SignalR.",
          },
        ],
        techItems: [
          {
            name: "C# & .NET 8 (ASP.NET Core MVC)",
            group: "Full-Stack Runtime",
            purpose: "Provides a cohesive MVC architecture for catalog management, showtimes, roles and ticket booking.",
          },
          {
            name: "Entity Framework Core",
            group: "Data Access",
            purpose: "Maps cinema venues, theatres, screenings, seat types and booking records cleanly via CinemaDbContext.",
          },
          {
            name: "SQL Server",
            group: "Relational DB",
            purpose: "Preserves relational integrity across showtimes, seats and customer bookings.",
          },
          {
            name: "BCrypt.Net-Next",
            group: "Security",
            purpose: "Hashes user credentials safely inside LoginController instead of storing plaintext passwords.",
          },
        ],
        reflection: {
          outcomes: [
            "Built a complete solo full-stack cinema web app covering admin scheduling, staff tools and customer seat selection.",
            "Practiced relational modeling for real-world reservation constraints and duplicate-booking edge cases.",
            "Established clear separation between Customer, Staff and Admin workflows.",
          ],
          limitations: [
            "Does not yet integrate a live payment gateway or timed temporary seat holds with automatic expiration.",
            "No real-time push channel (such as SignalR) to grey out seats in other open tabs prior to submission.",
          ],
          nextSteps: [
            "Enforce a database-level composite unique constraint on (ShowingTimeId, SeatId) paired with TTL seat locks.",
            "Add SignalR broadcasting so active viewers see seat state transitions live.",
          ],
        },
      },

      /* ==================================================================
       * 03. SMARTHOME ULTRA (Featured Level 1)
       * ================================================================== */
      "smart-home": {
        eyebrow: "CASE STUDY 03 · WEB + ESP32 IOT PROTOTYPE",
        displayTitle: "SmartHome Ultra",
        plateBadge: "PROTOTYPE · PHYSICAL HARDWARE UNTESTED",
        primaryActionLabel: "Try smart house simulator",
        experienceHeading: "Interactive House Floor Plan & 4-Layer Conceptual Signal Trace",
        experienceLead:
          "Toggle lights, dimmer brightness, ceiling fan, target temperature and a local Day/Night house preview (never changing the global site theme) to trace how each command maps conceptually from Web UI to ESP32.",
        context: {
          problem:
            "Basic IoT dashboard demos often scatter unrelated switches across cards, obscuring both the physical room context and how browser commands translate into microcontroller messages.",
          audience:
            "Learners and engineers exploring browser-based IoT control interfaces paired with ESP32 WebSocket firmware.",
          scope:
            "An ongoing personal software and firmware project (smart_house). Web UI and experimental ESP32 firmware exist in code; physical hardware testing has not yet been completed.",
        },
        contribution: {
          intro:
            "Independently built the React/Vite dashboard (dashboard, floorplan, lighting, climate, devices, analytics, automation, security, settings) alongside experimental ESP32 C++ WebSocket/JSON firmware (firmware/esp32_smarthome_node).",
          items: [
            {
              title: "Interactive floor-plan & room control dashboard",
              detail:
                "Created multi-view smart home controls in React 18 and Vite 5 visualizing lighting, climate and device states on an interactive floor plan.",
            },
            {
              title: "Browser voice command exploration",
              detail:
                "Integrated the native Web Speech API to experiment with spoken home control triggers directly inside the browser.",
            },
            {
              title: "Experimental ESP32 C++ / ArduinoJson firmware",
              detail:
                "Structured a Wi-Fi WebSocket/JSON message schema and GPIO pin assignments targeting DHT22 sensor reads, relays, status LED and buzzer outputs.",
            },
          ],
          disclaimer:
            "Honest status: This is an ongoing software and firmware prototype. Physical hardware testing on an ESP32 board has NOT yet been completed, and it is not deployed in a real household. All live telemetry shown here is simulated.",
        },
        experience: {
          defaultCommand: "Toggle any control to trace the 4-layer conceptual signal path",
          simBanner: "FLOOR-PLAN SIMULATION · PHYSICAL HARDWARE UNTESTED",
          embeddedLabLink: "Visit Embedded Lab",
          floorplanAria: "Simulated smart house floor plan with Living Room, Bedroom, Kitchen and Entrance connected to an ESP32 node",
          rooms: {
            living: "LIVING ROOM",
            bedroom: "BEDROOM",
            kitchen: "KITCHEN / SENSOR",
            entrance: "ENTRANCE",
          },
          sceneNight: "Night",
          sceneDay: "Day",
          controlsAria: "Simulated house device controls",
          controls: {
            livingLight: "Living light",
            bedroomLight: "Bedroom light",
            fan: "Ceiling fan",
            brightness: "Living brightness",
            tempAria: "Adjust simulated target temperature",
            tempDown: "Decrease target temperature",
            tempUp: "Increase target temperature",
          },
          cmdLivingOn: "CMD → living_lamp: ON (JSON payload)",
          cmdLivingOff: "CMD → living_lamp: OFF (JSON payload)",
          cmdBedroomOn: "CMD → bedroom_lamp: ON (JSON payload)",
          cmdBedroomOff: "CMD → bedroom_lamp: OFF (JSON payload)",
          cmdFanOn: "CMD → ceiling_fan: ON (relay pulse)",
          cmdFanOff: "CMD → ceiling_fan: OFF (relay cut)",
          cmdSceneDay: "SCENE → local_view: DAY",
          cmdSceneNight: "SCENE → local_view: NIGHT",
          flowHeading: "CONCEPTUAL 4-LAYER SIGNAL FLOW",
          flowLayers: {
            ui: {
              title: "1. Web Interface (React)",
              status: "IMPLEMENTED",
              detail: "User interacts via floor plan, controls or voice; UI serializes a compact JSON command.",
            },
            api: {
              title: "2. WebSocket / API Transport",
              status: "PROTOTYPE",
              detail: "Bi-directional JSON channel intended to link the browser dashboard and local controller over Wi-Fi.",
            },
            controller: {
              title: "3. ESP32 Controller (C++)",
              status: "FIRMWARE DRAFT",
              detail: "Parses incoming messages via ArduinoJson and maps commands to configured GPIO outputs.",
            },
            device: {
              title: "4. Physical I/O (Relay · DHT22)",
              status: "UNTESTED HARDWARE",
              detail: "Actuates relays and reads environmental telemetry — scheduled for bench validation on physical hardware.",
            },
          },
        },
        architecture: {
          heading: "Planned architecture linking Web UI and ESP32 firmware",
          lead: "Clearly distinguishes implemented browser dashboard modules from draft firmware and untested target hardware.",
          ariaLabel: "SmartHome Ultra 4-layer architecture from React dashboard to ESP32 GPIO",
          supportsOwnershipFilter: false,
          flowOrder: ["react-ui", "voice-assistant", "ws-protocol", "esp32-fw", "gpio-io"],
          nodes: [
            {
              id: "react-ui",
              x: 128,
              y: 98,
              tag: "FRONTEND",
              label: "React Dashboard & Floorplan",
              owner: "mine",
              description:
                "Encompasses dashboard, floorplan, lighting, climate, devices, analytics, automation, security and settings running safely in simulated mode when no board is connected.",
              tech: "React 18 · Vite 5 · React Router 6",
            },
            {
              id: "voice-assistant",
              x: 128,
              y: 256,
              tag: "BROWSER API",
              label: "Web Speech & Assistant",
              owner: "mine",
              description:
                "Experimental browser speech recognition paired with an assistant endpoint (api/assistant.js).",
              tech: "Web Speech API · JSON commands",
            },
            {
              id: "ws-protocol",
              x: 410,
              y: 176,
              tag: "PROTOCOL",
              label: "Wi-Fi WebSocket / JSON",
              owner: "mine",
              description:
                "Lightweight JSON message envelope carrying device commands and simulated telemetry updates.",
              tech: "WebSocket · Structured JSON",
            },
            {
              id: "esp32-fw",
              x: 692,
              y: 98,
              tag: "FIRMWARE DRAFT",
              label: "ESP32 Node (C++)",
              owner: "mine",
              description:
                "Draft C++/ArduinoJson sketch (firmware/esp32_smarthome_node) ready for bench flashing; physical hardware verification is still pending.",
              tech: "C++ · ESP32 · ArduinoJson",
            },
            {
              id: "gpio-io",
              x: 692,
              y: 256,
              tag: "TARGET HARDWARE",
              label: "DHT22 · Relay · LED · Buzzer",
              owner: "mine",
              description:
                "Target peripherals mapped in firmware pin definitions, awaiting physical breadboard validation with low-voltage test loads.",
              tech: "GPIO · DHT22 · Relay Module (Untested)",
            },
          ],
          edges: [
            { from: "react-ui", to: "ws-protocol", label: "CMD JSON" },
            { from: "voice-assistant", to: "react-ui", label: "INTENT", dashed: true },
            { from: "ws-protocol", to: "esp32-fw", label: "WS/WIFI" },
            { from: "esp32-fw", to: "gpio-io", label: "GPIO I/O" },
          ],
        },
        decisions: [
          {
            title: "Decoupling simulated UI state from physical hardware availability",
            choice: "Allowed the dashboard and floor plan to operate locally with explicit simulated states when no ESP32 is attached.",
            rationale:
              "Enables rapid iteration on spatial UX and voice interaction before physical wiring is ready, while staying transparent about prototype status.",
            tradeoff:
              "Real hardware integration will require explicit hardware acknowledgment (ACK) reconciliation so UI never drifts from actual relay state.",
          },
          {
            title: "Choosing WebSocket + JSON over HTTP polling",
            choice: "Standardized compact JSON envelopes shared between the React client and ArduinoJson on ESP32.",
            rationale:
              "Human-readable JSON simplifies cross-stack debugging while WebSocket keeps toggle latency low.",
            tradeoff:
              "Requires strict JSON buffer sizing on constrained microcontrollers to prevent heap fragmentation.",
          },
        ],
        techItems: [
          {
            name: "React 18 & Vite 5",
            group: "Web Control UI",
            purpose: "Powers the multi-room dashboard, interactive floor plan, climate controls and device views.",
          },
          {
            name: "WebSocket & JSON",
            group: "Messaging",
            purpose: "Defines a clean bi-directional command and telemetry protocol between browser and microcontroller.",
          },
          {
            name: "ESP32 Firmware (C++ / ArduinoJson)",
            group: "Embedded Draft",
            purpose: "Implements Wi-Fi/WebSocket parsing and GPIO pin mappings for DHT22, relays, LED and buzzer.",
          },
          {
            name: "Web Speech API",
            group: "Voice Prototype",
            purpose: "Explores hands-free browser voice commands without external paid speech APIs.",
          },
        ],
        reflection: {
          outcomes: [
            "Built a cohesive smart home control interface with an interactive floor plan and multi-room simulation.",
            "Authored the JSON communication contract and initial ESP32 firmware skeleton ready for hardware bench testing.",
          ],
          limitations: [
            "Physical hardware verification on an actual ESP32 board, DHT22 sensor and relay module is not yet complete.",
            "Not hardened with TLS or device authentication for real-world residential networks.",
          ],
          nextSteps: [
            "Flash and bench-test the ESP32 firmware with a real DHT22 sensor and safe low-voltage indicator loads.",
            "Add connection heartbeats, offline state indicators and power-recovery state sync.",
          ],
        },
      },

      /* ==================================================================
       * 04. DEVTOOLS SUITE (Featured Level 1)
       * ================================================================== */
      "devtools-suite": {
        eyebrow: "CASE STUDY 04 · 100% CLIENT-SIDE TOOLING",
        displayTitle: "DevTools Suite",
        plateBadge: "ZERO BACKEND · INSTANT BROWSER EXECUTION",
        primaryActionLabel: "Try utilities now",
        experienceHeading: "Local Developer Utilities & On-Demand Live Application",
        experienceLead:
          "Use two verified utilities right here (JSON Formatter/Validator and CSS Gradient + Hex→RGB) with zero network requests, or launch the full deployed app on demand below.",
        context: {
          problem:
            "Developers constantly format JSON, inspect JWTs, minify SVGs or generate CSS gradients during daily work, yet many online tool sites are cluttered with ads, slow to load or send sensitive payloads to third-party servers.",
          audience:
            "Frontend and Full-stack developers looking for a fast, privacy-respecting browser toolkit.",
          scope:
            "A completed solo project built with React 19, Vite 8 and Tailwind CSS v4, deployed live at nguyenanh-devtools.vercel.app.",
        },
        contribution: {
          intro:
            "Independently designed and implemented all 8 browser utilities inside devtools-suite: json-formatter, gradient, svg-tool, badge-maker, jwt-inspector, markdown-previewer, pomodoro and shadow-generator with zero backend dependencies.",
          items: [
            {
              title: "100% client-side execution for speed & privacy",
              detail:
                "All JSON parsing, color conversion, SVG processing and JWT decoding execute natively inside the browser without transmitting user data to external servers.",
            },
            {
              title: "Eight self-contained utility modules",
              detail:
                "Each utility lives under its own folder in src/features/, making new tools straightforward to add without bloating the shared shell.",
            },
            {
              title: "On-demand embedded preview inside this portfolio",
              detail:
                "The live app loads strictly on user intent (0 iframes on initial page load) and promotes cleanly to a focus-isolated fullscreen dialog.",
            },
          ],
        },
        experience: {
          localBanner: "100% LOCAL EXECUTION · ZERO EXTERNAL REQUESTS",
          toolSwitchAria: "Select a local utility to test",
          jsonTabLabel: "JSON Formatter",
          gradientTabLabel: "CSS Gradient",
          inputLabel: "JSON INPUT",
          outputLabel: "VALIDATION OUTPUT",
          validLabel: "VALID",
          invalidLabel: "SYNTAX ERROR",
          invalidTitle: "Invalid JSON syntax",
          emptyError: "Enter JSON text to format or validate.",
          invalidError: "Unable to parse JSON input.",
          formatBtn: "Format",
          minifyBtn: "Minify",
          invalidBtn: "Try invalid JSON",
          copyBtn: "Copy",
          copiedBtn: "Copied",
          resetBtn: "Reset sample",
          colorStartLabel: "START COLOR",
          colorEndLabel: "END COLOR",
          angleLabel: "GRADIENT ANGLE",
          copyCssBtn: "Copy CSS",
          liveEmbedNote:
            "Zero iframes are mounted on page load. Launch on demand below to interact with all 8 live utilities hosted at nguyenanh-devtools.vercel.app.",
        },
        architecture: {
          heading: "Pure client-side architecture with zero backend",
          lead: "Every step — input editing, syntax validation, preview rendering and clipboard export — stays strictly inside the browser session.",
          ariaLabel: "DevTools Suite 100% client-side architecture diagram",
          supportsOwnershipFilter: false,
          flowOrder: ["shell", "feature-modules", "browser-apis", "live-preview"],
          nodes: [
            {
              id: "shell",
              x: 128,
              y: 176,
              tag: "APP SHELL",
              label: "Workspace & Tool Switcher",
              owner: "mine",
              description:
                "Lightweight workspace navigation allowing instant switching across all 8 utilities without full-page reloads.",
              tech: "React 19 · Vite 8 · Tailwind CSS v4",
            },
            {
              id: "feature-modules",
              x: 410,
              y: 98,
              tag: "8 MODULES",
              label: "JSON · Gradient · SVG · JWT…",
              owner: "mine",
              description:
                "Independent feature folders (json-formatter, gradient, svg-tool, badge-maker, jwt-inspector, markdown-previewer, pomodoro, shadow-generator).",
              tech: "Pure JS Transforms · Zero Backend",
            },
            {
              id: "browser-apis",
              x: 410,
              y: 256,
              tag: "WEB PLATFORM",
              label: "Clipboard · Web Audio · JSON",
              owner: "mine",
              description:
                "Relies on native browser capabilities (JSON.parse, Clipboard API, Web Audio API for Pomodoro tones) to keep bundle weight minimal.",
              tech: "Native Browser APIs",
            },
            {
              id: "live-preview",
              x: 692,
              y: 176,
              tag: "OUTPUT",
              label: "Instant Preview & Copy",
              owner: "mine",
              description:
                "Immediate validation feedback, clear error reporting and one-click copy output.",
              tech: "Client-Side Only · Vercel Static Hosting",
            },
          ],
          edges: [
            { from: "shell", to: "feature-modules", label: "SELECT TOOL" },
            { from: "feature-modules", to: "browser-apis", label: "LOCAL EXEC" },
            { from: "feature-modules", to: "live-preview", label: "SYNC UI" },
            { from: "browser-apis", to: "live-preview", label: "COPY/AUDIO", dashed: true },
          ],
        },
        decisions: [
          {
            title: "Strict client-side processing with zero eval or external APIs",
            choice: "Used native JSON.parse/JSON.stringify, pure transforms and standard Web APIs.",
            rationale:
              "Developers can safely inspect sample configs or JWTs knowing nothing leaves the browser, while enjoying instantaneous feedback.",
            tradeoff:
              "No cross-device cloud sync for saved snippets without adding optional local export/import.",
          },
          {
            title: "Opt-in on-demand iframe embed inside the portfolio",
            choice: "Mount a single <iframe> only after explicit click and unmount it completely on close.",
            rationale:
              "Prevents third-party network cost for visitors who simply read the case study, keeping page performance clean.",
            tradeoff:
              "Requires one extra click to open the full external application.",
          },
        ],
        techItems: [
          {
            name: "React 19 & Vite 8",
            group: "Frontend Core",
            purpose: "Delivers snappy tool switching and rapid production bundling for the multi-utility suite.",
          },
          {
            name: "Tailwind CSS v4",
            group: "UI System",
            purpose: "Styles crisp editor panes, compact controls and high-contrast previews consistently.",
          },
          {
            name: "Native Web APIs (Clipboard, Web Audio)",
            group: "Platform Capabilities",
            purpose: "Powers one-click copying and Pomodoro chime synthesis without heavy libraries or servers.",
          },
          {
            name: "Lucide React",
            group: "Iconography",
            purpose: "Provides clean, scannable technical icons across toolbars and actions.",
          },
        ],
        reflection: {
          outcomes: [
            "Shipped publicly at nguyenanh-devtools.vercel.app with 8 client-side developer utilities.",
            "Integrated cleanly into this portfolio as an opt-in embedded demo with focus-isolated fullscreen mode.",
          ],
          limitations: [
            "Runs parsing on the main thread, so it is best suited for small-to-medium payloads rather than multi-megabyte dumps.",
            "Does not yet persist user presets across separate browsers.",
          ],
          nextSteps: [
            "Offload very large JSON formatting jobs to a Web Worker to keep typing completely non-blocking.",
            "Add keyboard command-palette switching across all 8 tools.",
          ],
        },
      },

      /* ==================================================================
       * 05. HMS — Hotel Management System Frontend (Archive Level 2)
       * ================================================================== */
      hms: {
        eyebrow: "ARCHIVE CASE STUDY · ANGULAR 17 FRONTEND",
        displayTitle: "HMS Frontend",
        plateBadge: "HOTEL MANAGEMENT · 3 ANGULAR 17 PORTALS",
        primaryActionLabel: "Explore 3 portals",
        experienceHeading: "Three-Portal Structure in Angular 17 (Hotel Management System)",
        experienceLead:
          "Verified frontend structure from HMS-hotel-FE, separating Guest booking, Staff operations and Admin management with Angular Router and RxJS.",
        context: {
          problem:
            "A hotel web application must serve guests browsing rooms and coupons alongside reception staff and admins without blurring navigation boundaries or role permissions.",
          audience: "Hotel Guests, Staff operators and Hotel Administrators.",
          scope: "Archive frontend project built with Angular 17, TypeScript and RxJS (verified from repository: Hotel Management System, not Hospital).",
        },
        contribution: {
          intro:
            "Built the HMS-FE client interface covering multi-criteria room filtering, booking cart & coupon flows, Staff/Admin dashboards and role-guarded Angular routing.",
          items: [
            {
              title: "Guest discovery & booking flow",
              detail: "Implemented room filtering, room-type detail screens, booking cart management and discount code validation.",
            },
            {
              title: "Staff & Admin operational views",
              detail: "Isolated internal management routes via role guards so staff and admin tools stay cleanly separated from guest pages.",
            },
          ],
        },
        experience: {
          simBanner: "PORTAL STRUCTURE VERIFIED FROM HMS REPOSITORY",
          verifiedTag: "ANGULAR 17 · TYPESCRIPT · RXJS",
          selectorAria: "Select a portal in Hotel Management System Frontend",
          modules: [
            {
              id: "guest",
              tag: "GUEST PORTAL",
              label: "Guest Booking",
              routeOrLayer: "Guest Routes · Reactive Forms & RxJS",
              heading: "Multi-criteria search, booking cart & coupons",
              summary: "Guides travelers cleanly from room filtering to booking confirmation.",
              points: [
                "Filters available rooms by dates, capacity and category using reactive RxJS streams.",
                "Maintains cart totals and coupon discounts before submitting reservations.",
              ],
            },
            {
              id: "staff",
              tag: "STAFF PORTAL",
              label: "Staff Operations",
              routeOrLayer: "Role-Guarded Routes · Operations UI",
              heading: "Daily reservations & room readiness tracking",
              summary: "Focused workspace for reception staff handling check-ins, check-outs and room statuses.",
              points: [
                "Protected behind role-based route guards separate from public guest routes.",
                "Simplifies daily room status checks across shift handoffs.",
              ],
            },
            {
              id: "admin",
              tag: "ADMIN PORTAL",
              label: "Admin Dashboard",
              routeOrLayer: "Admin Module · Angular Router",
              heading: "Room categories, pricing & user governance",
              summary: "Centralizes hotel inventory configuration, promotions and access roles.",
              points: [
                "Manages room categories, amenities and promotional rules.",
                "Separates administrative permissions cleanly from front-desk staff views.",
              ],
            },
          ],
        },
        techItems: [
          {
            name: "Angular 17 & TypeScript",
            group: "Framework",
            purpose: "Provides strict typing and structured module organization across multi-role hotel views.",
          },
          {
            name: "RxJS & Angular Router",
            group: "State & Routing",
            purpose: "Coordinates asynchronous room filters, booking cart streams and role-guarded route navigation.",
          },
        ],
        reflection: {
          outcomes: [
            "Expanded multi-role frontend experience into the Angular + TypeScript + RxJS ecosystem alongside React.",
          ],
          limitations: [
            "Public repository contains the Angular frontend layer and requires a matching backend API for live persistence.",
          ],
          nextSteps: [
            "Adopt Angular Signals progressively to simplify local UI state subscriptions.",
          ],
        },
      },

      /* ==================================================================
       * 06. BSMS — Book Store Management System API (Archive Level 2)
       * ================================================================== */
      bsms: {
        eyebrow: "ARCHIVE CASE STUDY · .NET 9 WEB API",
        displayTitle: "BSMS API",
        plateBadge: "ASP.NET CORE 9 · REST + JWT + SWAGGER",
        primaryActionLabel: "Inspect REST controllers",
        experienceHeading: "REST Controller Map & JWT Auth Flow (.NET 9)",
        experienceLead:
          "Inspect the verified controller groups from the BSMS repository along with JWT Bearer authentication, BCrypt password hashing and EF Core persistence.",
        context: {
          problem:
            "A bookstore commerce backend must separate public catalog browsing from authenticated cart, checkout, receipt and rating workflows.",
          audience: "Web or mobile client applications consuming documented REST endpoints.",
          scope: "Archive backend Web API project built with ASP.NET Core (.NET 9), Entity Framework Core and SQL Server.",
        },
        contribution: {
          intro:
            "Implemented domain REST controllers, EF Core relational models for SQL Server, stateless JWT Bearer authentication with BCrypt hashing and Swagger/OpenAPI docs.",
          items: [
            {
              title: "Complete bookstore REST surface",
              detail:
                "Implemented BookController, ShoppingCartController, CartItemController, OrderController, OrderItemController, ReceiptController, RatingController, UploadController, UserController and LoginController.",
            },
            {
              title: "JWT Bearer security & Swagger documentation",
              detail: "Secured authenticated routes with stateless JWT tokens and exposed interactive API documentation via Swashbuckle.",
            },
          ],
        },
        experience: {
          simBanner: "CONTROLLER INVENTORY VERIFIED FROM BSMS REPOSITORY",
          verifiedTag: ".NET 9 · JWT BEARER · EF CORE",
          selectorAria: "Select a REST controller group in BSMS API",
          modules: [
            {
              id: "auth",
              tag: "AUTH / JWT",
              label: "Login & User",
              routeOrLayer: "LoginController · UserController",
              heading: "JWT Bearer authentication & BCrypt hashing",
              summary: "Verifies user credentials against BCrypt hashes and issues signed tokens for protected routes.",
              points: [
                "Hashes user passwords safely with BCrypt.Net-Next before storing in SQL Server.",
                "Protects cart, order and account endpoints via ASP.NET Core JwtBearer middleware.",
              ],
            },
            {
              id: "catalog",
              tag: "CATALOG",
              label: "Book, Rating & Upload",
              routeOrLayer: "BookController · RatingController · UploadController",
              heading: "Book catalog, media uploads & customer ratings",
              summary: "Serves catalog records, cover upload endpoints and reader reviews.",
              points: [
                "Queries and updates book records through Entity Framework Core.",
                "Keeps upload handling (UploadController) and reviews (RatingController) modular.",
              ],
            },
            {
              id: "commerce",
              tag: "COMMERCE",
              label: "Cart, Order & Receipt",
              routeOrLayer: "ShoppingCart · Order · Receipt Controllers",
              heading: "Cart → Order → Receipt lifecycle",
              summary: "Connects CartItem, OrderItem and Receipt entities reliably in SQL Server.",
              points: [
                "Separates ShoppingCartController and CartItemController for granular cart edits.",
                "Tracks completed purchases and billing records through OrderController and ReceiptController.",
              ],
            },
          ],
        },
        techItems: [
          {
            name: "ASP.NET Core (.NET 9)",
            group: "Web API",
            purpose: "Delivers clean, strongly typed REST endpoints with structured middleware pipelines.",
          },
          {
            name: "EF Core & SQL Server",
            group: "Persistence",
            purpose: "Models relational bookstore entities across carts, orders, receipts and ratings.",
          },
          {
            name: "JWT Bearer, BCrypt & Swagger",
            group: "Auth & Docs",
            purpose: "Handles stateless authentication, secure password hashing and interactive API testing.",
          },
        ],
        reflection: {
          outcomes: [
            "Shipped a well-structured bookstore Web API covering the full commerce entity graph and Swagger docs.",
          ],
          limitations: [
            "Archive REST backend without external payment processor integration or distributed rate limiting.",
          ],
          nextSteps: [
            "Add automated integration tests covering JWT flows and checkout order creation.",
          ],
        },
      },

      /* ==================================================================
       * 07. SIMS — Student Information Management System (Archive Level 2)
       * ================================================================== */
      sims: {
        eyebrow: "ARCHIVE CASE STUDY · ASP.NET CORE MVC",
        displayTitle: "SIMS",
        plateBadge: ".NET 8 MVC · ASP.NET IDENTITY",
        primaryActionLabel: "Explore MVC layers",
        experienceHeading: "ASP.NET Core MVC & Identity Layer Breakdown",
        experienceLead:
          "Inspect how Auth, Admin, HomeController, ViewModels and ASP.NET Core Identity fit together inside the Student Information Management System.",
        context: {
          problem:
            "Academic record systems require strict separation between account authentication and administrative student workflows so protected views stay properly gated.",
          audience: "Academic administrators and authenticated portal users.",
          scope: "Archive full-stack project built with ASP.NET Core MVC (.NET 8), ASP.NET Core Identity and SQL Server.",
        },
        contribution: {
          intro:
            "Built the MVC application structure covering Auth and Admin controllers, Microsoft.AspNetCore.Identity.EntityFrameworkCore, ViewModels and Razor Views backed by SQL Server.",
          items: [
            {
              title: "Standard ASP.NET Core Identity integration",
              detail: "Leveraged .NET 8 Identity with EF Core to manage sign-in, credentials and role authorization reliably.",
            },
            {
              title: "Clean Admin / Auth / ViewModel separation",
              detail: "Isolated administrative routes from public pages and validated form inputs via typed ViewModels.",
            },
          ],
        },
        experience: {
          simBanner: "MVC LAYER STRUCTURE VERIFIED FROM SIMS REPOSITORY",
          verifiedTag: ".NET 8 · ASP.NET IDENTITY · EF CORE",
          selectorAria: "Select an architectural layer in SIMS",
          modules: [
            {
              id: "identity",
              tag: "AUTH & IDENTITY",
              label: "Auth & ASP.NET Identity",
              routeOrLayer: "Auth Controller · IdentityDbContext",
              heading: "Standard .NET authentication & role checks",
              summary: "Delegates credential management and session security to ASP.NET Core Identity.",
              points: [
                "Avoids fragile custom auth code by adopting EF Core Identity stores.",
                "Restricts administrative actions behind controller-level authorization.",
              ],
            },
            {
              id: "admin",
              tag: "ADMIN FLOW",
              label: "Admin Controller & Views",
              routeOrLayer: "Admin Controller · ViewModels · Razor Views",
              heading: "Student record & academic administration",
              summary: "Organizes CRUD workflows cleanly through dedicated ViewModels and Razor Views.",
              points: [
                "Uses typed ViewModels to validate Razor form submissions cleanly.",
                "Persists structured academic records in SQL Server via EF Core 8.",
              ],
            },
          ],
        },
        techItems: [
          {
            name: "ASP.NET Core MVC (.NET 8)",
            group: "Full-Stack MVC",
            purpose: "Provides a direct server-rendered architecture for internal academic workflows.",
          },
          {
            name: "ASP.NET Core Identity & EF Core",
            group: "Auth & Data",
            purpose: "Secures user accounts and persists student administration data in SQL Server.",
          },
        ],
        reflection: {
          outcomes: [
            "Gained practical fluency integrating ASP.NET Core Identity into server-rendered MVC apps with SQL Server.",
          ],
          limitations: [
            "Traditional server-rendered UI prioritizing core CRUD reliability over SPA-style client interactivity.",
          ],
          nextSteps: [
            "Add server-side pagination, filtering and CSV/PDF academic roster exports.",
          ],
        },
      },

      /* ==================================================================
       * 08. JENKINS CI/CD PIPELINE (.NET 8) (Archive Level 2)
       * ================================================================== */
      "jenkins-dotnet": {
        eyebrow: "ARCHIVE CASE STUDY · CI/CD PRACTICE",
        displayTitle: "Jenkins .NET CI/CD",
        plateBadge: "DECLARATIVE JENKINSFILE · IIS + DOCKER",
        primaryActionLabel: "Simulate pipeline",
        experienceHeading: "Declarative Jenkinsfile Stage Simulator (.NET 8)",
        experienceLead:
          "Run the local simulator to step through the verified stages authored in Jenkinsfile and Dockerfile.runtime inside the jenkin.net practice repository.",
        context: {
          problem:
            "Manually restoring, building, testing, publishing, copying files to IIS and building Docker images introduces repeatable human errors across releases.",
          audience: ".NET developers learning automated CI/CD pipeline design with Jenkins and Docker.",
          scope: "A hands-on CI/CD learning/practice repository (jenkin.net) combining a declarative Jenkinsfile and .NET 8 runtime Dockerfile — not claimed as an enterprise production setup.",
        },
        contribution: {
          intro:
            "Authored the declarative Jenkinsfile chaining source checkout through build verification, IIS deployment and Docker containerization, plus Dockerfile.runtime based on mcr.microsoft.com/dotnet/aspnet:8.0.",
          items: [
            {
              title: "Declarative Jenkinsfile end-to-end .NET stages",
              detail: "Defined Clone, Restore Packages, Build, Run Tests, Publish, IIS deployment lifecycle steps and Docker build/run stages.",
            },
            {
              title: "Lean .NET 8 runtime container packaging",
              detail: "Created Dockerfile.runtime on aspnet:8.0 to package published outputs cleanly without SDK bloat.",
            },
          ],
        },
        experience: {
          simBanner: "LOCAL SIMULATION · CI/CD PRACTICE REPOSITORY",
          runBtn: "Simulate pipeline",
          replayBtn: "Replay pipeline",
          resetBtn: "Reset",
          pipelineAria: "Sequential stages from the verified .NET 8 Jenkinsfile",
          statusIdle: "READY",
          statusRunning: "RUNNING",
          statusDone: "SIMULATION COMPLETE",
          stages: [
            {
              id: "clone",
              label: "Clone",
              tool: "GIT",
              stageRef: "STAGE 01 // Clone",
              detail: "Checks out the latest source commit into the Jenkins agent workspace.",
              command: "git checkout / SCM pull → workspace",
            },
            {
              id: "restore-build",
              label: "Restore & Build",
              tool: "DOTNET CLI",
              stageRef: "STAGE 02–03 // Restore Packages → Build",
              detail: "Restores NuGet dependencies and compiles the .NET 8 solution in Release configuration.",
              command: "dotnet restore && dotnet build --configuration Release",
            },
            {
              id: "test",
              label: "Run Tests",
              tool: "XUNIT/NUNIT",
              stageRef: "STAGE 04 // Run Tests",
              detail: "Executes automated tests before packaging; any failure halts downstream deploy stages.",
              command: "dotnet test --no-build --configuration Release",
            },
            {
              id: "publish",
              label: "Publish",
              tool: "ARTIFACTS",
              stageRef: "STAGE 05 // Publish",
              detail: "Publishes compiled deployment artifacts consumed by both IIS and Docker stages.",
              command: "dotnet publish -c Release -o ./publish",
            },
            {
              id: "iis",
              label: "IIS Deploy",
              tool: "WINDOWS IIS",
              stageRef: "STAGE 06–09 // Stop IIS → Copy → Start → Ensure Site",
              detail: "Stops the IIS App Pool to release locked DLLs, refreshes the deploy folder, restarts IIS and verifies the site binding.",
              command: "Stop IIS → Clean & Copy Deploy Folder → Start IIS → Ensure Site",
            },
            {
              id: "docker",
              label: "Docker Runtime",
              tool: "DOCKER",
              stageRef: "STAGE 11–12 // Build Image → Run Container",
              detail: "Packages published output into a mcr.microsoft.com/dotnet/aspnet:8.0 image and starts a test container.",
              command: "docker build -f Dockerfile.runtime . && docker run -d ...",
            },
          ],
        },
        techItems: [
          {
            name: "Jenkins (Declarative Pipeline)",
            group: "CI/CD Automation",
            purpose: "Captures repeatable build, test and deployment stages as version-controlled pipeline code.",
          },
          {
            name: "Docker & .NET 8 Runtime",
            group: "Containerization",
            purpose: "Packages published artifacts cleanly into a lightweight aspnet:8.0 runtime container.",
          },
        ],
        reflection: {
          outcomes: [
            "Built hands-on familiarity with practical .NET deployment mechanics — including IIS DLL file-lock prevention and Docker runtime packaging.",
          ],
          limitations: [
            "Learning/practice pipeline rather than a hardened zero-downtime enterprise release system.",
          ],
          nextSteps: [
            "Externalize secrets via Jenkins Credentials and add post-start HTTP health probes after container launch.",
          ],
        },
      },

      /* ==================================================================
       * 09. PERSONAL PORTFOLIO (Archive Level 2 — Meta Engineering Study)
       * ================================================================== */
      portfolio: {
        eyebrow: "BEHIND THE PORTFOLIO · REACT 19 + DESIGN SYSTEM",
        displayTitle: "Personal Portfolio",
        plateBadge: "FEATURE-BASED · NA DESIGN SYSTEM · VI/EN",
        primaryActionLabel: "Explore this architecture",
        experienceHeading: "Explore the live architecture powering this website",
        experienceLead:
          "Instead of embedding a recursive iframe, inspect the actual V2 repository layers below and watch live NA Design System tokens respond whenever you switch between Dark and Light themes.",
        context: {
          problem:
            "How can one personal portfolio honestly represent five disciplines (Software, Robotics, Embedded, Teaching, Creative Arts) with bespoke interactive visualizations while staying fast, maintainable and WCAG AA accessible?",
          audience:
            "Frontend/Full-stack recruiters, engineering collaborators, learners and creative peers.",
          scope:
            "Self-architected personal website evolving incrementally on redesign/v2 with automated release quality gates.",
        },
        contribution: {
          intro:
            "Architected the feature-based & page-based React codebase, built the dual-theme NA Design System, authored the bilingual VI/EN content registry with automated validators and implemented offscreen-suspending WebGL2/Canvas modules.",
          items: [
            {
              title: "Feature-based architecture & route-level code splitting",
              detail:
                "Organized into src/app, src/pages, src/features, src/shared, src/content and src/styles, lazy-loading secondary routes and heavy interactive demos.",
            },
            {
              title: "Automated pre-release quality gates",
              detail:
                "Built validate:content, validate:design (verifying WCAG AA contrast & undefined CSS vars) and validate:seo wired into npm run check:release.",
            },
          ],
        },
        experience: {
          simBanner: "REAL REPOSITORY ARCHITECTURE · ZERO RECURSIVE IFRAME",
          metricsNote: "149 PRIMITIVES · 89/89 DARK/LIGHT TOKENS · WCAG AA",
          layersAria: "Select a codebase layer in this portfolio",
          liveTokensLabel: "LIVE NA DESIGN SYSTEM TOKENS (ADAPT TO DARK/LIGHT THEME)",
          layers: [
            {
              id: "app",
              path: "src/app/",
              shortRole: "Router, Layouts & Providers",
              title: "Application infrastructure, routing & global context",
              description:
                "Configures React Router 8 with lazy route chunks, shared MainLayout / ProjectLayout frames and Theme, VI/EN Language and Motion providers.",
              examples: ["src/app/router.jsx", "src/app/layouts/MainLayout.jsx", "src/app/providers/ThemeProvider.jsx"],
            },
            {
              id: "pages",
              path: "src/pages/",
              shortRole: "Thin Route Orchestrators",
              title: "Focused route-level page orchestrators",
              description:
                "Each route (/, /development, /projects/:slug, /robotics, /embedded, /teaching, /creative, /about, /contact) composes content and features cleanly.",
              examples: ["src/pages/home/HomePage.jsx", "src/pages/development/DevelopmentPage.jsx", "src/pages/project-detail/ProjectDetailPage.jsx"],
            },
            {
              id: "features",
              path: "src/features/",
              shortRole: "Interactive Engineering Modules",
              title: "Domain-specific interactive experiences",
              description:
                "Encapsulates Five Worlds, the WebGL2 3D Motor, Robotics Sensor Lab, XY Cable Plotter and the interactive Project Case Study system.",
              examples: ["src/features/hero/", "src/features/motor-3d/", "src/features/case-studies/"],
            },
            {
              id: "shared",
              path: "src/shared/",
              shortRole: "Hooks, Motion & UI Primitives",
              title: "Reusable hooks & lifecycle performance guards",
              description:
                "Contains useAnimationVisibility (suspends offscreen/hidden-tab animations), MotionLinks (View Transitions API) and shared UI components.",
              examples: ["src/shared/hooks/useAnimationVisibility.js", "src/shared/motion/MotionLinks.jsx"],
            },
            {
              id: "content",
              path: "src/content/",
              shortRole: "Bilingual VI/EN Registry",
              title: "Validated bilingual content layer",
              description:
                "Separates project data, profile facts and VI/EN copy from JSX and enforces key parity and privacy checks via npm run validate:content.",
              examples: ["src/content/projects/", "src/content/locales/caseStudies.js", "scripts/validate-content.mjs"],
            },
            {
              id: "styles",
              path: "src/styles/",
              shortRole: "NA Design System Tokens",
              title: "Three-tier WCAG AA token architecture",
              description:
                "Maintains 149 primitives, 89/89 Dark & Light semantic tokens and 6 discipline palettes continuously verified by validate:design.",
              examples: ["src/styles/tokens/primitives.css", "src/styles/themes/dark.css", "src/styles/themes/light.css"],
            },
          ],
        },
        techItems: [
          {
            name: "React 19, Vite 8 & React Router 8",
            group: "Core Platform",
            purpose: "Powers multi-route composition with granular code splitting per page and per heavy interactive experience.",
          },
          {
            name: "Custom CSS Design Tokens & Tailwind 3.4",
            group: "Design System",
            purpose: "Guarantees WCAG AA Dark/Light contrast parity with anti-FOUC theme bootstrap.",
          },
          {
            name: "WebGL2, Canvas, SVG & View Transitions",
            group: "Creative Tech",
            purpose: "Delivers original engineering visuals while honoring offscreen suspension and reduced motion.",
          },
        ],
        reflection: {
          outcomes: [
            "Established a scalable modular portfolio architecture ready to grow across five distinct disciplines.",
            "Automated pre-ship verification (lint, content parity, design tokens, SEO, preview smoke checks) before every push.",
          ],
          limitations: [
            "V2 is rolling out iteratively; dedicated deep redesigns for remaining discipline pages are scheduled in upcoming batches.",
          ],
          nextSteps: [
            "Complete the remaining discipline showcase pages (V2.24+) and run full Lighthouse performance audits across all routes.",
          ],
        },
      },
    },
  },
};

export function getCaseStudyData(projectId, lang = "vi") {
  const bucket = CASE_STUDIES_CONTENT[lang] ?? CASE_STUDIES_CONTENT.vi;
  return {
    ui: bucket.ui,
    story: bucket.projects[projectId] ?? null,
  };
}
