export const smartHomeProject = {
  id: "smart-home",
  slug: "smart-home",
  year: 2026,
  categoryIds: ["frontend", "iot"],
  featured: true,
  featuredOrder: 3,
  status: "in-development",
  type: "personal-project",
  role: "independent-developer",
  teamSize: 1,
  embeddable: false,
  visualVariant: "smart-home",
  caption: {
    code: "SMARTHOME",
    tag: "REACT / ESP32 WEBSOCKET",
  },
  technologies: [
    "React",
    "Vite",
    "ESP32 Firmware",
    "Wi-Fi",
    "WebSocket",
    "JSON",
    "C++",
    "ArduinoJson",
  ],
  systemTechnologies: [],
  links: {
    github: "https://github.com/hiimnanh-gh/smart_house",
    demo: null,
  },
  content: {
    vi: {
      title: "Hệ thống điều khiển nhà thông minh",
      shortTitle: "SmartHome Ultra",
      roleLabel: "Phát triển độc lập",
      typeLabel: "Dự án cá nhân",
      statusLabel: "Đang phát triển (Chưa kiểm thử phần cứng thực tế)",
      summary:
        "Dự án web và firmware ESP32 đang phát triển cho bảng điều khiển nhà thông minh, mặt bằng tương tác, trực quan hóa dữ liệu và tương tác giọng nói qua Web Speech API.",
      contribution:
        "Xây dựng giao diện bảng điều khiển React/Vite với sơ đồ mặt bằng tương tác, trạng thái thiết bị mô phỏng và mã nguồn firmware ESP32 giao tiếp WebSocket/JSON (cấu hình cho cảm biến DHT22, relay, LED trạng thái, còi báo và chân GPIO).",
      challenge:
        "Thiết kế giao thức bản tin WebSocket/JSON gọn rõ giữa ứng dụng web và firmware ESP32 đồng thời tách biệt rạch ròi trạng thái mô phỏng với phần cứng thật.",
      attributionNote:
        "Dự án đang trong giai đoạn phát triển phần mềm và firmware; chưa hoàn thành kiểm thử trên phần cứng vật lý và chưa triển khai thực tế tại hộ gia đình. Các trạng thái thiết bị trên giao diện hiện hoạt động ở chế độ mô phỏng khi chưa kết nối bo mạch.",
      highlights: [
        "Bảng điều khiển nhà thông minh với sơ đồ mặt bằng tương tác và biểu đồ dữ liệu.",
        "Thử nghiệm điều khiển bằng giọng nói trên trình duyệt qua Web Speech API.",
        "Mã nguồn firmware ESP32 bằng C++/ArduinoJson hỗ trợ Wi-Fi, WebSocket và danh sách chân GPIO cho cảm biến DHT22, relay, LED và buzzer.",
      ],
    },
    en: {
      title: "SmartHome Ultra",
      shortTitle: "SmartHome Ultra",
      roleLabel: "Independent Developer",
      typeLabel: "Personal Project",
      statusLabel: "In Development (Physical Hardware Untested)",
      summary:
        "An ongoing software and ESP32 firmware project combining a smart home dashboard, interactive floor plan, data visualization and Web Speech API voice controls.",
      contribution:
        "Built the React/Vite dashboard with an interactive floor plan and simulated device states alongside experimental ESP32 C++ WebSocket/JSON firmware configured for DHT22, relays, status LED, buzzer and GPIO pins.",
      challenge:
        "Designing a clean WebSocket/JSON control protocol between the browser interface and ESP32 firmware while clearly separating simulated UI states from physical hardware telemetry.",
      attributionNote:
        "Ongoing software and firmware project: physical hardware testing has not yet been completed, and this is not a deployed household IoT system. Device controls operate on simulated states until verified on physical hardware.",
      highlights: [
        "Interactive smart home dashboard featuring floor-plan controls and data visualizations.",
        "Browser-based voice interaction built with the Web Speech API.",
        "Experimental ESP32 firmware in C++ using Wi-Fi, WebSocket and ArduinoJson for DHT22 sensor reads and GPIO relay, LED and buzzer outputs.",
      ],
    },
  },
};
