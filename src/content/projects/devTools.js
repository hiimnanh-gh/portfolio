export const devToolsProject = {
  id: "devtools-suite",
  slug: "devtools-suite",
  year: 2026,
  categoryIds: ["frontend", "tooling"],
  featured: true,
  featuredOrder: 4,
  status: "completed",
  type: "personal-project",
  role: "frontend-developer",
  teamSize: 1,
  embeddable: true,
  visualVariant: "devtools-suite",
  caption: {
    code: "DEVTOOLS",
    tag: "CLIENT-SIDE UTILITIES",
  },
  technologies: ["React 19", "Vite", "Tailwind CSS", "JavaScript", "Web Audio API"],
  systemTechnologies: [],
  links: {
    github: "https://github.com/hiimnanh-gh/devtools-suite",
    demo: "https://nguyenanh-devtools.vercel.app",
  },
  content: {
    vi: {
      title: "DevTools Suite",
      shortTitle: "DevTools Suite",
      roleLabel: "Frontend Developer",
      typeLabel: "Dự án cá nhân",
      statusLabel: "Hoàn thành",
      summary:
        "Bộ tiện ích lập trình chạy hoàn toàn phía trình duyệt, xử lý dữ liệu cục bộ không qua máy chủ trung gian để tối ưu tốc độ và quyền riêng tư.",
      contribution:
        "Thiết kế giao diện và phát triển toàn bộ các tiện ích frontend tương tác chạy 100% phía máy khách, hỗ trợ chạy thử trực tiếp ngay trong portfolio.",
      challenge:
        "Giữ phản hồi tức thì khi định dạng/kiểm tra dữ liệu và hiển thị xem trước trực tiếp hoàn toàn trên trình duyệt mà không phụ thuộc backend.",
      attributionNote: null,
      highlights: [
        "Xử lý toàn bộ dữ liệu cục bộ trong trình duyệt, không gửi dữ liệu lên máy chủ ngoài.",
        "Bao gồm các tiện ích hằng ngày cho lập trình viên như định dạng JSON, nén và xem trước SVG, tạo CSS Gradient, tạo Badge và đồng hồ Pomodoro dùng Web Audio API.",
        "Tích hợp chạy thử trực tiếp theo cơ chế tải theo yêu cầu (on-demand iframe).",
      ],
    },
    en: {
      title: "DevTools Suite",
      shortTitle: "DevTools Suite",
      roleLabel: "Frontend Developer",
      typeLabel: "Personal Project",
      statusLabel: "Completed",
      summary:
        "A browser-based collection of developer utilities running entirely client-side for instant feedback without sending input to external servers.",
      contribution:
        "Designed and built the interactive React frontend and client-side processing utilities with an on-demand embedded demo.",
      challenge:
        "Delivering responsive real-time formatting, validation and live previews purely in the browser with a lightweight footprint.",
      attributionNote: null,
      highlights: [
        "Runs 100% client-side in the browser with local processing and zero backend dependency.",
        "Provides everyday developer tools including JSON formatting/validation, SVG minification & preview, CSS gradient generation, tech badges and a Web Audio API Pomodoro timer.",
        "Supports interactive live exploration via a lazy on-demand embedded preview.",
      ],
    },
  },
};
