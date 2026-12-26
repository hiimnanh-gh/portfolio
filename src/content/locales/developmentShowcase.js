/**
 * Route-scoped bilingual localization strings exclusively for the lazy-loaded
 * `/development` interactive showcase simulations & engineering process.
 * Kept separate from the global entry locale bundle so the Homepage initial JS
 * bundle stays lean and below Vite's 500 kB chunk budget (strict VI <-> EN parity).
 */
export const DEVELOPMENT_SHOWCASE_LOCALES = {
  vi: {
    architecture: {
      layerGroupAria: "Chọn lớp kiến trúc ứng dụng",
      diagramAria:
        "Sơ đồ đẳng trục 3 lớp kiến trúc phần mềm gồm Frontend, Backend và Cơ sở dữ liệu",
      layers: {
        frontend: {
          label: "Frontend",
          story:
            "Xây dựng giao diện React/JavaScript có cấu trúc rõ ràng, phản hồi mượt 60fps và đồng bộ trạng thái thời gian thực như trên đồ án EMS-CAD.",
        },
        backend: {
          label: "Backend",
          story:
            "Phát triển REST API, xác thực JWT, phân tách controller/service và xử lý nghiệp vụ trên Java Spring Boot, C# / .NET Core và Node.js.",
        },
        data: {
          label: "Cơ sở dữ liệu",
          story:
            "Thiết kế lược đồ quan hệ trên MySQL và SQL Server, tối ưu truy vấn và xử lý tính nhất quán dữ liệu trong bài toán đặt ghế rạp chiếu phim.",
        },
      },
      flow: {
        start: "Chạy thử yêu cầu",
        replay: "Chạy lại luồng",
        reset: "Đặt lại mô phỏng",
        simBadge: "Mô phỏng cục bộ",
        idle: "Chọn từng lớp hoặc chạy thử luồng yêu cầu minh họa.",
        completed: "Hoàn tất vòng đời: dữ liệu đã hiển thị lại trên giao diện.",
        stages: {
          "ui-action": "01/05 · Frontend gửi yêu cầu GET /api/projects",
          "api-route": "02/05 · Backend định tuyến và kiểm tra tham số",
          "db-query": "03/05 · Cơ sở dữ liệu truy vấn bảng dự án",
          "api-response": "04/05 · Backend đóng gói JSON trả về client",
          "ui-render": "05/05 · Frontend cập nhật danh sách trên giao diện",
        },
      },
    },
    previews: {
      ems: {
        simBadge: "Mô phỏng giao diện",
        roleGroupAria: "Xem trước góc nhìn vai trò trong EMS-CAD",
        mapAria: "Bản đồ điều phối cấp cứu giả lập minh họa giao diện EMS-CAD",
        startBtn: "Bắt đầu điều phối",
        replayBtn: "Chạy lại điều phối",
        resetBtn: "Đặt lại",
        roles: {
          admin: {
            label: "Admin",
            note: "Góc nhìn Admin: theo dõi vùng phục vụ và trạng thái trạm trực.",
          },
          dispatcher: {
            label: "Dispatcher",
            note: "Góc nhìn Dispatcher: tiếp nhận ca mới và điều phối tuyến xe.",
          },
          provider: {
            label: "Provider",
            note: "Góc nhìn Provider: nhận lộ trình và cập nhật tiến độ di chuyển.",
          },
        },
        statuses: {
          idle: "Sẵn sàng · Nhấn để xem mô phỏng điều phối giả lập",
          alert: "Tiếp nhận sự cố giả lập CASE-04 tại khu vực trung tâm",
          routing: "Đang dựng lộ trình minh họa từ trạm HUB-A → CASE-04",
          enroute: "Xe AMB-04 đang di chuyển theo tuyến mô phỏng (WS/STOMP)",
          arrived: "Hoàn tất mô phỏng · AMB-04 đã đến vị trí CASE-04",
        },
      },
      cinema: {
        simBadge: "Mô phỏng chọn ghế",
        legendAria: "Chú thích trạng thái ghế",
        screenLabel: "MÀN CHIẾU // PHÒNG CHIẾU 01",
        auditoriumAria: "Sơ đồ chọn ghế rạp chiếu phim tương tác",
        seatPrefix: "Ghế",
        keyboardHint: "Dùng phím mũi tên để di chuyển giữa các ghế, Enter để chọn.",
        conflictBtn: "Thử đặt trùng ghế",
        resetBtn: "Đặt lại",
        statusIdle: "Chọn ghế trống trên sơ đồ hoặc chạy thử tình huống đặt trùng.",
        statusSelected: "Đang chọn ghế: {seats}",
        statusRacing: "Người dùng A & B cùng yêu cầu giữ ghế {seat}…",
        statusResolved:
          "Kết quả minh họa tại ghế {seat}: 1 yêu cầu thành công, yêu cầu còn lại báo đã có người đặt.",
        userALabel: "Người dùng A",
        userBLabel: "Người dùng B",
        requestingLabel: "Đang gửi giữ ghế {seat}…",
        userASuccess: "Giữ ghế {seat} thành công",
        userBUnavailable: "Ghế {seat} không còn trống",
        legend: {
          available: "Trống",
          selected: "Đang chọn",
          reserved: "Đã đặt",
          conflict: "Tranh chấp",
        },
      },
      smartHome: {
        simBadge: "Mô phỏng nguyên mẫu",
        chainAria: "Luồng kết nối khái niệm giữa Web UI, API, ESP32 và Thiết bị",
        floorplanAria: "Mặt bằng nhà thông minh mô phỏng với đèn, quạt và bo ESP32",
        controlsAria: "Điều khiển thiết bị nhà thông minh mô phỏng",
        sceneDay: "Ban ngày",
        sceneNight: "Ban đêm",
        rooms: {
          living: "PHÒNG KHÁCH",
          bedroom: "PHÒNG NGỦ",
          kitchen: "BẾP / CẢM BIẾN",
          entrance: "LỐI VÀO",
        },
        controls: {
          livingLight: "Đèn phòng khách",
          bedroomLight: "Đèn phòng ngủ",
          fan: "Quạt trần",
          tempAria: "Điều chỉnh nhiệt độ mục tiêu mô phỏng",
          tempDown: "Giảm nhiệt độ",
          tempUp: "Tăng nhiệt độ",
        },
      },
      devTools: {
        simBadge: "Công cụ cục bộ",
        localOnlyTag: "100% TRÌNH DUYỆT · 0 REQUEST",
        inputLabel: "JSON ĐẦU VÀO",
        outputLabel: "KẾT QUẢ ĐỊNH DẠNG",
        validLabel: "HỢP LỆ",
        invalidLabel: "LỖI CÚ PHÁP",
        invalidTitle: "JSON không hợp lệ",
        emptyError: "Nhập chuỗi JSON để kiểm tra và định dạng.",
        invalidError: "Cú pháp JSON không đúng định dạng.",
        formatBtn: "Định dạng",
        minifyBtn: "Thu gọn",
        testInvalidBtn: "Thử lỗi JSON",
        copyBtn: "Sao chép",
        copiedBtn: "Đã sao chép",
        resetBtn: "Đặt lại mẫu JSON",
      },
    },
    process: {
      kicker: "Cách tiếp cận kỹ thuật",
      heading: "Cách tôi xây dựng sản phẩm.",
      subtitle:
        "Quy trình cá nhân từ lúc đọc bài toán đến khi hoàn thiện giao diện, tích hợp dữ liệu và kiểm tra trên trình duyệt thực.",
      stepsAria: "Năm bước xây dựng phần mềm",
      steps: {
        understand: {
          title: "Phân tích",
          tag: "UNDERSTAND",
          description:
            "Làm rõ yêu cầu người dùng, luồng nghiệp vụ cốt lõi và những ràng buộc kỹ thuật trước khi viết dòng code đầu tiên.",
          focusPoints: [
            "Xác định rõ vai trò người dùng và các trạng thái biên (trống, lỗi, trùng dữ liệu).",
            "Tách phạm vi cốt lõi cần làm tốt trước thay vì ôm đồm tính năng.",
          ],
        },
        design: {
          title: "Thiết kế",
          tag: "DESIGN",
          description:
            "Phác thảo cấu trúc giao diện, luồng dữ liệu giữa các component, hợp đồng API và mô hình bảng cơ sở dữ liệu.",
          focusPoints: [
            "Tổ chức hệ thống component theo tính năng để dễ mở rộng và bảo trì.",
            "Đảm bảo thứ bậc thị giác rõ ràng cho cả Dark/Light và màn hình nhỏ.",
          ],
        },
        build: {
          title: "Phát triển",
          tag: "BUILD",
          description:
            "Triển khai giao diện React, kết nối API/WebSocket và viết logic backend/CSDL khi đảm nhiệm phần full-stack.",
          focusPoints: [
            "Giữ chuyển động mượt bằng CSS transform/opacity và tránh re-render thừa.",
            "Viết mã rõ ràng, tách dữ liệu nội dung khỏi logic hiển thị.",
          ],
        },
        test: {
          title: "Kiểm thử",
          tag: "TEST",
          description:
            "Kiểm tra chức năng, các tình huống lỗi nhập liệu, tương tác bàn phím và độ hiển thị trên nhiều kích thước màn hình.",
          focusPoints: [
            "Rà soát tràn ngang, dấu tiếng Việt, tương phản màu và chế độ giảm chuyển động.",
            "Xác minh hành vi Back/Forward, URL sạch và không rò rỉ bộ nhớ animation.",
          ],
        },
        deliver: {
          title: "Triển khai",
          tag: "DELIVER",
          description:
            "Đóng gói bản build tối ưu, triển khai trực tuyến, theo dõi phản hồi thực tế và cải thiện từng chi tiết nhỏ.",
          focusPoints: [
            "Tách bundle theo route để giữ tốc độ tải ban đầu gọn nhẹ.",
            "Kiểm tra trực tiếp bản preview sau deploy thay vì chỉ tin log build.",
          ],
        },
      },
    },
  },
  en: {
    architecture: {
      layerGroupAria: "Select application architecture layer",
      diagramAria:
        "Exploded three-layer isometric software architecture diagram showing Frontend, Backend and Database",
      layers: {
        frontend: {
          label: "Frontend",
          story:
            "Building structured React and JavaScript interfaces with responsive 60fps interaction and live state synchronization, as in the EMS-CAD capstone.",
        },
        backend: {
          label: "Backend",
          story:
            "Developing REST APIs, JWT authentication, layered controllers and business logic with Java Spring Boot, C# / .NET Core and Node.js.",
        },
        data: {
          label: "Database",
          story:
            "Modeling relational schemas in MySQL and SQL Server, structuring queries and maintaining seat booking consistency in the cinema application.",
        },
      },
      flow: {
        start: "Simulate request",
        replay: "Replay flow",
        reset: "Reset simulation",
        simBadge: "Local simulation",
        idle: "Select any layer or trigger an illustrative request lifecycle.",
        completed: "Lifecycle complete: returned payload rendered on the UI layer.",
        stages: {
          "ui-action": "01/05 · Frontend dispatches GET /api/projects",
          "api-route": "02/05 · Backend routes request & validates input",
          "db-query": "03/05 · Database queries relational project tables",
          "api-response": "04/05 · Backend serializes JSON response",
          "ui-render": "05/05 · Frontend updates rendered interface",
        },
      },
    },
    previews: {
      ems: {
        simBadge: "Interface simulation",
        roleGroupAria: "Preview EMS-CAD role perspectives",
        mapAria: "Fictional illustrative dispatch street map for EMS-CAD interface preview",
        startBtn: "Start dispatch",
        replayBtn: "Replay dispatch",
        resetBtn: "Reset",
        roles: {
          admin: {
            label: "Admin",
            note: "Admin view: monitors service coverage zones and station readiness.",
          },
          dispatcher: {
            label: "Dispatcher",
            note: "Dispatcher view: assigns available units and tracks active routes.",
          },
          provider: {
            label: "Provider",
            note: "Provider view: receives route updates and reports arrival status.",
          },
        },
        statuses: {
          idle: "Ready · Start the fictional dispatch interface simulation",
          alert: "Fictional incident CASE-04 flagged inside the central zone",
          routing: "Tracing illustrative route from HUB-A → CASE-04",
          enroute: "Simulated unit AMB-04 en route via live updates (WS/STOMP)",
          arrived: "Simulation complete · AMB-04 reached CASE-04",
        },
      },
      cinema: {
        simBadge: "Seat simulation",
        legendAria: "Seat status legend",
        screenLabel: "SCREEN // AUDITORIUM 01",
        auditoriumAria: "Interactive miniature cinema seating map",
        seatPrefix: "Seat",
        keyboardHint: "Use arrow keys to move across seats, Enter to toggle.",
        conflictBtn: "Simulate booking conflict",
        resetBtn: "Reset",
        statusIdle: "Pick open seats or run a simultaneous booking conflict demo.",
        statusSelected: "Selected seats: {seats}",
        statusRacing: "User A & User B both request seat {seat} simultaneously…",
        statusResolved:
          "Illustrative outcome on {seat}: one reservation succeeds while the second receives an unavailable state.",
        userALabel: "User A",
        userBLabel: "User B",
        requestingLabel: "Requesting seat {seat}…",
        userASuccess: "Reserved {seat} successfully",
        userBUnavailable: "Seat {seat} unavailable",
        legend: {
          available: "Open",
          selected: "Selected",
          reserved: "Booked",
          conflict: "Conflict",
        },
      },
      smartHome: {
        simBadge: "Prototype simulation",
        chainAria: "Conceptual signal chain from Web UI through API and ESP32 to Device",
        floorplanAria:
          "Simulated smart home architectural floor plan with lights, fan and ESP32 hub",
        controlsAria: "Simulated smart home device controls",
        sceneDay: "Day scene",
        sceneNight: "Night scene",
        rooms: {
          living: "LIVING ROOM",
          bedroom: "BEDROOM",
          kitchen: "KITCHEN / SENSOR",
          entrance: "ENTRANCE",
        },
        controls: {
          livingLight: "Living light",
          bedroomLight: "Bedroom light",
          fan: "Ceiling fan",
          tempAria: "Adjust simulated target temperature",
          tempDown: "Decrease temperature",
          tempUp: "Increase temperature",
        },
      },
      devTools: {
        simBadge: "Client-side tool",
        localOnlyTag: "100% LOCAL · 0 REQUESTS",
        inputLabel: "JSON INPUT",
        outputLabel: "FORMATTED OUTPUT",
        validLabel: "VALID",
        invalidLabel: "SYNTAX ERROR",
        invalidTitle: "Invalid JSON syntax",
        emptyError: "Enter JSON text to validate and format locally.",
        invalidError: "Input is not valid JSON.",
        formatBtn: "Format",
        minifyBtn: "Minify",
        testInvalidBtn: "Test invalid",
        copyBtn: "Copy",
        copiedBtn: "Copied",
        resetBtn: "Reset sample JSON",
      },
    },
    process: {
      kicker: "Engineering Approach",
      heading: "How I build software.",
      subtitle:
        "My personal workflow from framing the problem to implementing interfaces, integrating data and verifying the shipped browser experience.",
      stepsAria: "Five-step software development workflow",
      steps: {
        understand: {
          title: "Understand",
          tag: "UNDERSTAND",
          description:
            "Explore user requirements, core product flows and technical constraints before writing the first line of code.",
          focusPoints: [
            "Clarify distinct user roles and edge states (empty, error and conflict cases).",
            "Prioritize the highest-impact core scope over unnecessary complexity.",
          ],
        },
        design: {
          title: "Design",
          tag: "DESIGN",
          description:
            "Plan interface hierarchy, component boundaries, API contracts and relational data models that stay maintainable.",
          focusPoints: [
            "Structure modules around features with clean separation of content and UI.",
            "Account for Dark/Light contrast, keyboard focus and mobile layouts early.",
          ],
        },
        build: {
          title: "Build",
          tag: "BUILD",
          description:
            "Implement responsive React interfaces, integrate real-time or REST APIs and write backend/database code where needed.",
          focusPoints: [
            "Keep motion GPU-friendly with transform/opacity and avoid unnecessary re-renders.",
            "Maintain clear attribution between personal code, team systems and prototypes.",
          ],
        },
        test: {
          title: "Test",
          tag: "TEST",
          description:
            "Verify behavior across edge cases, invalid inputs, keyboard navigation, reduced motion and multiple viewport sizes.",
          focusPoints: [
            "Check horizontal overflow, diacritics, contrast ratios and focus management.",
            "Confirm history Back/Forward restoration and offscreen animation cleanup.",
          ],
        },
        deliver: {
          title: "Deliver",
          tag: "DELIVER",
          description:
            "Optimize production chunks, ship cleanly, inspect the live build in a real browser and iterate on details.",
          focusPoints: [
            "Keep route chunks split so initial loads remain fast and predictable.",
            "Verify live deployed routes and assets directly instead of trusting build logs alone.",
          ],
        },
      },
    },
  },
};

export function getDevelopmentShowcaseLocale(lang) {
  return DEVELOPMENT_SHOWCASE_LOCALES[lang] ?? DEVELOPMENT_SHOWCASE_LOCALES.vi;
}
