/**
 * Extensible personal portrait & photography media registry for `/about`.
 *
 * Strict privacy & authenticity policy:
 * - Only explicitly owner-approved, EXIF/GPS-stripped, optimized publication copies
 *   may be added here (never raw camera files, never external host paths, never stock faces).
 * - External folder `E:\nguyenanh\portfolio-assets\approved` was checked during V2.28 and
 *   contained no approved personal photographs yet, so both arrays intentionally stay empty.
 * - Components consuming this registry render a polished artistic Hanoi / NA identity
 *   composition with zero empty placeholders when no approved photos are present.
 */

export const PERSONAL_MEDIA_CATEGORIES = [
  "portrait",
  "lifestyle",
  "music",
  "performance",
  "creative",
  "technology",
];

/**
 * Approved portrait sequence items (used by PortraitStage when populated).
 * Shape:
 * {
 *   id: string,
 *   src: string,
 *   sources?: Array<{ srcSet: string, type: string, sizes?: string }>,
 *   width: number,
 *   height: number,
 *   category: "portrait" | "lifestyle" | "music" | "creative" | "technology",
 *   orientation: "portrait" | "landscape" | "square",
 *   focalPoint: string, // e.g. "50% 24%"
 *   alt: { vi: string, en: string },
 *   caption: { vi: string, en: string },
 * }
 */
export const APPROVED_PORTRAITS = [];

/**
 * Approved personal photography gallery items (used by PersonalGallery & PersonalLightbox).
 */
export const APPROVED_PERSONAL_GALLERY = [];

export function getApprovedPortraits(lang = "vi") {
  const code = lang === "en" ? "en" : "vi";
  return APPROVED_PORTRAITS.map((item) => ({
    ...item,
    alt: item.alt[code],
    caption: item.caption[code],
  }));
}

export function getApprovedPersonalGallery(lang = "vi") {
  const code = lang === "en" ? "en" : "vi";
  return APPROVED_PERSONAL_GALLERY.map((item) => ({
    ...item,
    alt: item.alt[code],
    caption: item.caption[code],
  }));
}

export function hasApprovedPersonalMedia() {
  return APPROVED_PORTRAITS.length > 0 || APPROVED_PERSONAL_GALLERY.length > 0;
}
