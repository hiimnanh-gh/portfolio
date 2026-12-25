export const emsCadProject = {
  id: "ems-cad",
  slug: "ems-cad",
  year: 2026,
  categoryIds: ["frontend", "web"],
  featured: true,
  featuredOrder: 1,
  status: "completed",
  type: "graduation-project",
  role: "frontend-developer",
  teamSize: 4,
  embeddable: false,
  visualVariant: "ems-cad",
  caption: {
    code: "EMS-CAD",
    tag: "WEB FRONTEND / REAL-TIME MAP",
  },
  technologies: [
    "React",
    "JavaScript",
    "Vite",
    "Tailwind CSS",
    "Zustand",
    "React Router",
    "Axios",
    "React Leaflet",
    "WebSocket",
    "STOMP",
  ],
  systemTechnologies: [
    "Spring Boot",
    "React Native",
    "PostgreSQL",
    "PostGIS",
    "OSRM",
    "Docker",
    "AI-assisted processing",
  ],
  links: {
    github: "https://github.com/hiimnanh-gh/datn-website",
    demo: null,
  },
  content: {
    vi: {
      title: "Hệ thống quản lý y tế và điều phối cấp cứu thời gian thực",
      shortTitle: "EMS-CAD",
      roleLabel: "Frontend Developer",
      typeLabel: "Đồ án tốt nghiệp · Nhóm 4 người",
      statusLabel: "Hoàn thành (Nguyên mẫu học thuật)",
      summary:
        "Nguyên mẫu học thuật hỗ trợ quản lý y tế và điều phối cấp cứu theo thời gian thực. Tôi trực tiếp phát triển toàn bộ giao diện web cho ba vai trò Admin, Dispatcher và Provider.",
      contribution:
        "Phát triển toàn bộ ứng dụng web frontend cho 3 phân hệ Admin, Dispatcher và Provider; tích hợp bản đồ tương tác React Leaflet, cập nhật trạng thái thời gian thực qua WebSocket/STOMP và tham gia triển khai hệ thống.",
      challenge:
        "Tổ chức giao diện vận hành rõ ràng cho nhiều vai trò khác nhau và đồng bộ trạng thái bản đồ thời gian thực trong môi trường nhiều tín hiệu cập nhật cùng lúc.",
      attributionNote:
        "Phạm vi đóng góp cá nhân tập trung vào Web Frontend và tham gia triển khai (không phải trưởng nhóm; các phần Backend Spring Boot, ứng dụng di động React Native, xử lý AI và thiết kế cơ sở dữ liệu do thành viên khác trong nhóm phụ trách). Đây là nguyên mẫu đồ án tốt nghiệp, chưa triển khai trong dịch vụ cấp cứu thực tế.",
      highlights: [
        "Xây dựng toàn bộ giao diện web cho 3 vai trò: Admin, Dispatcher và Provider.",
        "Tích hợp bản đồ tương tác với React Leaflet và cập nhật dữ liệu thời gian thực qua WebSocket/STOMP.",
        "Quản lý trạng thái ứng dụng bằng Zustand, điều hướng bằng React Router và kết nối API qua Axios.",
        "Tham gia phối hợp tích hợp và triển khai hệ thống cùng nhóm 4 thành viên.",
      ],
    },
    en: {
      title: "Real-Time Healthcare Management & Emergency Dispatch System",
      shortTitle: "EMS-CAD",
      roleLabel: "Frontend Developer",
      typeLabel: "Graduation Project · Team of 4",
      statusLabel: "Completed (Academic Prototype)",
      summary:
        "An academic prototype for healthcare operations and real-time emergency dispatch. I built the entire web frontend for three operational roles: Admin, Dispatcher and Provider.",
      contribution:
        "Developed the complete web frontend for Admin, Dispatcher and Provider workflows, built interactive React Leaflet maps with WebSocket/STOMP real-time updates, and participated in system deployment.",
      challenge:
        "Designing clear operational interfaces across distinct user roles while keeping map states synchronized with live event updates.",
      attributionNote:
        "Individual contribution focused strictly on the Web Frontend and deployment participation (not team leader; Spring Boot backend services, React Native mobile app, AI-assisted processing and database design were developed by other teammates). This is an academic graduation prototype and is not deployed in live emergency services.",
      highlights: [
        "Built the complete web interface across three roles: Admin, Dispatcher and Provider.",
        "Implemented interactive operational maps with React Leaflet and real-time updates via WebSocket/STOMP.",
        "Managed client state with Zustand, routing with React Router and API communication with Axios.",
        "Participated in system integration and deployment within a four-member graduation team.",
      ],
    },
  },
};
