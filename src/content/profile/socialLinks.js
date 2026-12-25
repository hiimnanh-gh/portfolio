import { CONTACT } from "./contact.js";

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: { vi: "GitHub", en: "GitHub" },
    displayValue: CONTACT.githubHandle,
    href: CONTACT.githubUrl,
    external: true,
  },
  {
    id: "zalo",
    label: { vi: "Zalo", en: "Zalo" },
    displayValue: CONTACT.phoneDisplay,
    href: CONTACT.zaloUrl,
    external: true,
  },
  {
    id: "facebook",
    label: { vi: "Facebook", en: "Facebook" },
    displayValue: "Facebook",
    href: CONTACT.facebookUrl,
    external: true,
  },
  {
    id: "phone",
    label: { vi: "Điện thoại", en: "Phone" },
    displayValue: CONTACT.phoneDisplay,
    href: CONTACT.phoneHref,
    external: false,
  },
];
