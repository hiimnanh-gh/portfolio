import rooftopImg from "@/features/creative-studio/rooftop.jpg";

/**
 * Extensible personal creative media schema ready for owner-approved photography
 * in V2.28 without restructuring page layouts.
 *
 * Rules strictly enforced:
 * - Only approved repository assets are listed here.
 * - Zero fake URLs, zero unapproved personal/club/BTS photos, zero fabricated EXIF.
 * - Every illustrative artwork is clearly distinguished from real photography.
 */

export const CREATIVE_MEDIA_CATEGORIES = [
  "portrait",
  "performance",
  "guitar",
  "piano",
  "photography",
  "cinematography",
  "creative-activities",
];

export const APPROVED_CREATIVE_MEDIA = [
  {
    id: "rooftop-hanoi-dusk",
    type: "illustration",
    src: rooftopImg,
    thumbnail: rooftopImg,
    alt: {
      vi: "Minh họa sân thượng Hà Nội lúc chạng vạng với guitar điện đỏ, amply, micro và đèn sân khấu.",
      en: "Twilight Hanoi rooftop studio illustration featuring a red electric guitar, amplifier, microphone and warm stage spotlight.",
    },
    title: {
      vi: "Sân thượng Hà Nội lúc chạng vạng",
      en: "Hanoi Rooftop at Dusk",
    },
    description: {
      vi: "Tác phẩm minh họa chủ đạo của không gian Nghệ thuật — đặt nhịp điệu guitar, micro và ánh đèn tungsten trong bầu không khí hoàng hôn Hà Nội.",
      en: "Signature editorial illustration anchoring the Creative page — pairing electric guitar, stage microphone and tungsten light against a Hanoi twilight sky.",
    },
    category: "guitar",
    year: 2026,
    aspectRatio: "16:9",
    width: 1672,
    height: 941,
    credit: {
      vi: "Minh họa biên tập cho portfolio (không phải ảnh chụp cá nhân)",
      en: "Editorial portfolio illustration (not a personal photograph)",
    },
  },
];

export function getApprovedCreativeMedia(lang = "vi") {
  const code = lang === "en" ? "en" : "vi";
  return APPROVED_CREATIVE_MEDIA.map((item) => ({
    ...item,
    alt: item.alt[code],
    title: item.title[code],
    description: item.description[code],
    credit: item.credit[code],
  }));
}
