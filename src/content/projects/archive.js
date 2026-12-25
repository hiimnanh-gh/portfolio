export const ARCHIVE_PROJECTS = [
  {
    id: "bsms",
    slug: "bsms",
    year: 2025,
    categoryIds: ["backend"],
    featured: false,
    featuredOrder: null,
    status: "completed",
    type: "archive-project",
    role: "backend-developer",
    teamSize: null,
    embeddable: false,
    visualVariant: "archive-api",
    caption: {
      code: "BSMS",
      tag: "ASP.NET CORE API",
    },
    technologies: [
      "C#",
      ".NET 9",
      "Entity Framework Core",
      "SQL Server",
      "JWT Bearer",
      "Swagger",
    ],
    systemTechnologies: [],
    links: {
      github: "https://github.com/hiimnanh-gh/BSMS",
      demo: null,
    },
    content: {
      vi: {
        title: "Book Store Management System (API)",
        shortTitle: "BSMS API",
        roleLabel: "Backend Developer",
        typeLabel: "Dự án lưu trữ",
        statusLabel: "Lưu trữ",
        summary:
          "Web API quản lý nhà sách xây dựng trên ASP.NET Core (.NET 9), hỗ trợ danh mục sách, giỏ hàng, đơn hàng, đánh giá, hóa đơn và xác thực JWT.",
        contribution:
          "Phát triển các REST controller và mô hình dữ liệu bằng C#, Entity Framework Core, SQL Server, BCrypt và Swagger/OpenAPI.",
        challenge:
          "Tổ chức các thực thể nghiệp vụ thương mại cơ bản (sách, giỏ hàng, đơn hàng, biên lai) cùng luồng xác thực người dùng qua JWT Bearer.",
        attributionNote: null,
        highlights: [
          "Cung cấp các endpoint quản lý sách, người dùng, giỏ hàng, đơn hàng, hóa đơn và đánh giá.",
          "Tích hợp xác thực JWT Bearer, mã hóa mật khẩu bằng BCrypt và tài liệu API Swagger.",
        ],
      },
      en: {
        title: "Book Store Management System (API)",
        shortTitle: "BSMS API",
        roleLabel: "Backend Developer",
        typeLabel: "Archive Project",
        statusLabel: "Archive",
        summary:
          "An ASP.NET Core (.NET 9) Web API for bookstore operations covering books, shopping carts, orders, receipts, ratings and JWT authentication.",
        contribution:
          "Implemented REST controllers and relational data models with C#, Entity Framework Core, SQL Server, BCrypt and Swagger.",
        challenge:
          "Structuring bookstore commerce entities (books, carts, orders, receipts) alongside stateless JWT Bearer authentication.",
        attributionNote: null,
        highlights: [
          "Exposes controllers for books, users, shopping carts, orders, receipts, uploads and ratings.",
          "Uses Entity Framework Core with SQL Server, BCrypt password hashing and Swagger documentation.",
        ],
      },
    },
  },
  {
    id: "sims",
    slug: "sims",
    year: 2025,
    categoryIds: ["fullstack", "backend"],
    featured: false,
    featuredOrder: null,
    status: "completed",
    type: "archive-project",
    role: "full-stack-developer",
    teamSize: null,
    embeddable: false,
    visualVariant: "archive-mvc",
    caption: {
      code: "SIMS",
      tag: "ASP.NET CORE MVC",
    },
    technologies: [
      "C#",
      ".NET 8",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "ASP.NET Identity",
      "SQL Server",
    ],
    systemTechnologies: [],
    links: {
      github: "https://github.com/hiimnanh-gh/SIMS",
      demo: null,
    },
    content: {
      vi: {
        title: "Student Information Management System",
        shortTitle: "SIMS",
        roleLabel: "Full-stack Developer",
        typeLabel: "Dự án lưu trữ",
        statusLabel: "Lưu trữ",
        summary:
          "Ứng dụng quản lý thông tin sinh viên theo mô hình ASP.NET Core MVC (.NET 8) với phân hệ quản trị, xác thực ASP.NET Identity và SQL Server.",
        contribution:
          "Xây dựng cấu trúc MVC với các khu vực Auth/Admin, ViewModels, Razor Views và tầng truy cập dữ liệu Entity Framework Core.",
        challenge:
          "Tổ chức luồng phân quyền quản trị và hiển thị dữ liệu học vụ rõ ràng trong ứng dụng server-rendered MVC.",
        attributionNote: null,
        highlights: [
          "Xây dựng trên .NET 8 với ASP.NET Core Identity, Entity Framework Core và SQL Server.",
          "Tách rõ mô-đun điều khiển Admin, Auth, ViewModels và giao diện Razor Views.",
        ],
      },
      en: {
        title: "Student Information Management System",
        shortTitle: "SIMS",
        roleLabel: "Full-stack Developer",
        typeLabel: "Archive Project",
        statusLabel: "Archive",
        summary:
          "An ASP.NET Core MVC (.NET 8) web application for student information management featuring Admin and Auth controllers, ASP.NET Identity and SQL Server.",
        contribution:
          "Built the MVC architecture including Admin/Auth workflows, ViewModels, Razor Views and Entity Framework Core data access.",
        challenge:
          "Organizing administrative workflows and authenticated views cleanly inside a server-rendered MVC application.",
        attributionNote: null,
        highlights: [
          "Implemented with C#, .NET 8, ASP.NET Core Identity, Entity Framework Core and SQL Server.",
          "Separates Admin and Auth controllers with dedicated ViewModels and Razor Views.",
        ],
      },
    },
  },
  {
    id: "hms",
    slug: "hms",
    year: 2026,
    categoryIds: ["frontend", "web"],
    featured: false,
    featuredOrder: null,
    status: "completed",
    type: "archive-project",
    role: "frontend-developer",
    teamSize: null,
    embeddable: false,
    visualVariant: "archive-web",
    caption: {
      code: "HMS",
      tag: "ANGULAR 17 FRONTEND",
    },
    technologies: ["Angular 17", "TypeScript", "RxJS", "Angular Router"],
    systemTechnologies: [],
    links: {
      github: "https://github.com/hiimnanh-gh/HMS",
      demo: null,
    },
    content: {
      vi: {
        title: "Hotel Management System (HMS) — Frontend",
        shortTitle: "HMS Frontend",
        roleLabel: "Frontend Developer",
        typeLabel: "Dự án lưu trữ",
        statusLabel: "Lưu trữ",
        summary:
          "Ứng dụng giao diện quản lý và đặt phòng khách sạn xây dựng bằng Angular 17 và TypeScript, gồm các phân hệ Khách hàng, Nhân viên và Quản trị viên.",
        contribution:
          "Phát triển giao diện tra cứu phòng, lọc đa tiêu chí, giỏ đặt phòng, bảng điều khiển quản trị và phân quyền điều hướng bằng Angular Router & RxJS.",
        challenge:
          "Tổ chức luồng đặt phòng, mã giảm giá và phân tách giao diện theo nhiều vai trò người dùng trong cùng một ứng dụng Angular.",
        attributionNote: null,
        highlights: [
          "Gồm 3 phân hệ: Khách hàng (tra cứu/đặt phòng), Quản trị viên và Nhân viên.",
          "Sử dụng Angular 17, TypeScript, RxJS và bảo vệ tuyến đường theo vai trò.",
        ],
      },
      en: {
        title: "Hotel Management System (HMS) — Frontend",
        shortTitle: "HMS Frontend",
        roleLabel: "Frontend Developer",
        typeLabel: "Archive Project",
        statusLabel: "Archive",
        summary:
          "An Angular 17 and TypeScript frontend for hotel search, booking and operations management across Guest, Staff and Admin portals.",
        contribution:
          "Built multi-criteria room filtering, booking cart flows, operational views and role-based routing using Angular 17, TypeScript and RxJS.",
        challenge:
          "Coordinating booking state, coupon flows and multi-role navigation cleanly within a single Angular frontend.",
        attributionNote: null,
        highlights: [
          "Covers three portals: Guest booking, Admin dashboard and Staff operations.",
          "Built with Angular 17, TypeScript, RxJS and route-based access controls.",
        ],
      },
    },
  },
  {
    id: "jenkins-dotnet",
    slug: "jenkins-dotnet",
    year: 2025,
    categoryIds: ["devops", "backend"],
    featured: false,
    featuredOrder: null,
    status: "completed",
    type: "archive-project",
    role: "developer",
    teamSize: null,
    embeddable: false,
    visualVariant: "archive-devops",
    caption: {
      code: "CI/CD",
      tag: "JENKINS / .NET 8",
    },
    technologies: ["Jenkins", "Docker", "C#", ".NET 8"],
    systemTechnologies: [],
    links: {
      github: "https://github.com/hiimnanh-gh/jenkin.net",
      demo: null,
    },
    content: {
      vi: {
        title: "Jenkins CI/CD Pipeline (.NET)",
        shortTitle: "Jenkins .NET CI/CD",
        roleLabel: "Developer",
        typeLabel: "Dự án lưu trữ",
        statusLabel: "Lưu trữ",
        summary:
          "Thực hành cấu hình quy trình CI/CD với Jenkinsfile và Docker runtime cho ứng dụng .NET 8, tự động hóa bước restore, build, test, publish và triển khai IIS.",
        contribution:
          "Viết pipeline khai báo bằng Jenkinsfile và cấu hình image Docker runtime .NET 8 cho quá trình đóng gói ứng dụng.",
        challenge:
          "Kết nối tuần tự các bước kiểm thử, xuất bản gói build và khởi động lại IIS App Pool tự động trong pipeline.",
        attributionNote: null,
        highlights: [
          "Tự động hóa các giai đoạn Clone, Restore, Build, Test, Publish và triển khai trong Jenkinsfile.",
          "Đóng gói môi trường chạy thử với Dockerfile dựa trên mcr.microsoft.com/dotnet/aspnet:8.0.",
        ],
      },
      en: {
        title: "Jenkins CI/CD Pipeline (.NET)",
        shortTitle: "Jenkins .NET CI/CD",
        roleLabel: "Developer",
        typeLabel: "Archive Project",
        statusLabel: "Archive",
        summary:
          "A CI/CD pipeline practice repository using a declarative Jenkinsfile and .NET 8 Docker runtime to automate restore, build, test, publish and IIS deployment stages.",
        contribution:
          "Authored the declarative Jenkinsfile pipeline and .NET 8 runtime Dockerfile for automated build and deployment steps.",
        challenge:
          "Chaining build verification, artifact publishing and IIS App Pool lifecycle commands reliably in an automated pipeline.",
        attributionNote: null,
        highlights: [
          "Automates Clone, Restore, Build, Test, Publish and IIS deployment stages via Jenkinsfile.",
          "Includes a .NET 8 runtime Dockerfile based on mcr.microsoft.com/dotnet/aspnet:8.0.",
        ],
      },
    },
  },
  {
    id: "portfolio",
    slug: "portfolio",
    year: 2026,
    categoryIds: ["frontend", "web"],
    featured: false,
    featuredOrder: null,
    status: "in-development",
    type: "personal-project",
    role: "frontend-developer",
    teamSize: 1,
    embeddable: false,
    visualVariant: "archive-web",
    caption: {
      code: "PORTFOLIO",
      tag: "REACT 19 / WEBGL2",
    },
    technologies: ["React 19", "Vite 8", "Tailwind CSS", "JavaScript", "WebGL2", "Canvas"],
    systemTechnologies: [],
    links: {
      github: "https://github.com/hiimnanh-gh/portfolio",
      demo: "https://nguyenanh-dev.vercel.app/",
    },
    content: {
      vi: {
        title: "Personal Portfolio",
        shortTitle: "Personal Portfolio",
        roleLabel: "Frontend Developer",
        typeLabel: "Dự án cá nhân",
        statusLabel: "Đang phát triển (V2)",
        summary:
          "Website portfolio cá nhân song ngữ Việt–Anh kết hợp kiến trúc theo feature, mô phỏng tương tác WebGL2/Canvas và hệ thống nội dung có kiểm định tự động.",
        contribution:
          "Thiết kế kiến trúc mã nguồn, xây dựng các trải nghiệm tương tác 3D/Canvas tối ưu hiệu năng và tổ chức hệ thống nội dung song ngữ.",
        challenge:
          "Cân bằng giữa chuyển động kỹ thuật giàu tương tác, hiệu năng tải trang nhanh và khả năng truy cập bàn phím/giảm chuyển động.",
        attributionNote: null,
        highlights: [
          "Tổ chức theo kiến trúc feature-based & page-based với React 19, Vite 8 và Tailwind CSS.",
          "Tích hợp mô phỏng động cơ WebGL2, điêu khắc hạt 3D, phòng thí nghiệm cảm biến và máy vẽ dây XY tự ngắt khi ngoài khung nhìn.",
        ],
      },
      en: {
        title: "Personal Portfolio",
        shortTitle: "Personal Portfolio",
        roleLabel: "Frontend Developer",
        typeLabel: "Personal Project",
        statusLabel: "In Development (V2)",
        summary:
          "My bilingual Vietnamese–English personal portfolio combining a feature-based React architecture, WebGL2/Canvas interactive visualizations and an automated content validation system.",
        contribution:
          "Architected the frontend codebase, implemented custom WebGL2/Canvas interactive modules and built the modular bilingual content system.",
        challenge:
          "Balancing rich technical motion and interactive graphics with fast initial loads, keyboard accessibility and reduced-motion support.",
        attributionNote: null,
        highlights: [
          "Structured with a feature-based and page-based architecture using React 19, Vite 8 and Tailwind CSS.",
          "Includes WebGL2 motor & particle visualizations, a generic sensor simulation and an XY cable plotter with offscreen suspension.",
        ],
      },
    },
  },
];
