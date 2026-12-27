import { ROUTES, isDevelopmentPath } from "@/shared/routes/routePaths";

/**
 * Resolves the footer's discipline-aware accent token from the active route.
 */
export function resolveFooterAccent(pathname = "/") {
  if (isDevelopmentPath(pathname)) return "development";
  if (pathname === ROUTES.robotics || pathname.startsWith(`${ROUTES.robotics}/`)) return "robotics";
  if (pathname === ROUTES.embedded || pathname.startsWith(`${ROUTES.embedded}/`)) return "embedded";
  if (pathname === ROUTES.teaching || pathname.startsWith(`${ROUTES.teaching}/`)) return "teaching";
  if (pathname === ROUTES.creative || pathname.startsWith(`${ROUTES.creative}/`)) return "creative";
  return "brand";
}

export const FOOTER_COPY = {
  vi: {
    closingKicker: "KẾT NỐI & HỢP TÁC",
    closingTitle: "Cùng làm việc nhé.",
    closingLead:
      "Sẵn sàng trao đổi về cơ hội Frontend / Full-stack, xây dựng sản phẩm web hoặc hợp tác giáo dục công nghệ.",
    closingCta: "Liên hệ với tôi",
    contactClosingKicker: "CẢM ƠN ĐÃ GHÉ THĂM",
    contactClosingTitle: "Cảm ơn bạn đã ghé thăm.",
    contactClosingLead:
      "Hy vọng sớm có dịp trò chuyện hoặc cùng nhau xây dựng một sản phẩm hữu ích.",
    contactAltCta: "Xem dự án kỹ thuật",
    designedBy: "Thiết kế và phát triển bởi Nguyên Anh.",
    backToTop: "Lên đầu trang",
    prefsAria: "Tùy chỉnh ngôn ngữ, âm thanh và giao diện",
    wordmarkHint: "HÀ NỘI · FULL-STACK & TECHNOLOGY EDUCATOR",
  },
  en: {
    closingKicker: "COLLABORATION",
    closingTitle: "Let’s build something together.",
    closingLead:
      "Open to Frontend and Full-stack roles, web product builds and technology education collaboration.",
    closingCta: "Get in touch",
    contactClosingKicker: "THANK YOU",
    contactClosingTitle: "Thanks for stopping by.",
    contactClosingLead:
      "Looking forward to connecting or building something thoughtful together.",
    contactAltCta: "Explore projects",
    designedBy: "Designed & developed by Nguyên Anh.",
    backToTop: "Back to top",
    prefsAria: "Language, sound and theme preferences",
    wordmarkHint: "HANOI · FULL-STACK & TECHNOLOGY EDUCATOR",
  },
};

export function getFooterCopy(lang = "vi") {
  return lang === "en" ? FOOTER_COPY.en : FOOTER_COPY.vi;
}
