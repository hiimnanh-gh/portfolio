export const cinemaManagementProject = {
  id: "cinema-management",
  slug: "cinema-management",
  year: 2025,
  categoryIds: ["fullstack", "backend"],
  featured: true,
  featuredOrder: 2,
  status: "completed",
  type: "personal-project",
  role: "full-stack-developer",
  teamSize: 1,
  embeddable: false,
  visualVariant: "cinema-management",
  caption: {
    code: "CMS",
    tag: ".NET 8 / SEAT BOOKING",
  },
  technologies: ["C#", ".NET 8", "Entity Framework Core", "SQL Server"],
  systemTechnologies: [],
  links: {
    github: "https://github.com/hiimnanh-gh/CMS",
    demo: null,
  },
  content: {
    vi: {
      title: "Hệ thống quản lý rạp chiếu phim",
      shortTitle: "Cinema Management System",
      roleLabel: "Full-stack Developer",
      typeLabel: "Dự án cá nhân",
      statusLabel: "Hoàn thành",
      summary:
        "Ứng dụng web full-stack tự phát triển để quản lý rạp chiếu, danh mục phim, lịch chiếu và đặt vé với luồng chọn ghế trực tuyến.",
      contribution:
        "Tự thiết kế và phát triển toàn bộ ứng dụng bằng C#, .NET 8, Entity Framework Core và SQL Server, bao gồm quản trị rạp, phim, suất chiếu và đặt vé.",
      challenge:
        "Xử lý bài toán nhiều người dùng chọn cùng một ghế trong cùng thời điểm nhằm hạn chế tình trạng đặt trùng ghế và giữ trạng thái sơ đồ ghế nhất quán.",
      attributionNote: null,
      highlights: [
        "Quản lý thông tin rạp chiếu, phòng chiếu, danh mục phim và lịch chiếu.",
        "Luồng đặt vé và chọn ghế trực tuyến đồng bộ với cơ sở dữ liệu SQL Server.",
        "Tập trung xử lý xung đột khi nhiều yêu cầu cùng chọn một vị trí ghế.",
      ],
    },
    en: {
      title: "Cinema Management System",
      shortTitle: "Cinema Management System",
      roleLabel: "Full-stack Developer",
      typeLabel: "Personal Project",
      statusLabel: "Completed",
      summary:
        "An independently developed full-stack web application for managing cinemas, movies, screening schedules and online ticket booking with live seat selection.",
      contribution:
        "Independently designed and implemented the application with C#, .NET 8, Entity Framework Core and SQL Server across cinema, movie, schedule and booking modules.",
      challenge:
        "Preventing duplicate seat reservations when competing users attempt to book the same seat at the same time.",
      attributionNote: null,
      highlights: [
        "Manages cinemas, movies, screening schedules and customer ticket bookings.",
        "Supports interactive seat selection synchronized with SQL Server via Entity Framework Core.",
        "Addresses competing booking requests to avoid duplicate reservations for the same seat.",
      ],
    },
  },
};
