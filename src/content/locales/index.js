import { common as viCommon } from "./vi/common.js";
import { navigation as viNavigation } from "./vi/navigation.js";
import { home as viHome } from "./vi/home.js";
import { development as viDevelopment } from "./vi/development.js";
import { robotics as viRobotics } from "./vi/robotics.js";
import { teaching as viTeaching } from "./vi/teaching.js";
import { capabilities as viCapabilities } from "./vi/capabilities.js";
import { contact as viContact } from "./vi/contact.js";
import { pages as viPages } from "./vi/pages.js";

import { common as enCommon } from "./en/common.js";
import { navigation as enNavigation } from "./en/navigation.js";
import { home as enHome } from "./en/home.js";
import { development as enDevelopment } from "./en/development.js";
import { robotics as enRobotics } from "./en/robotics.js";
import { teaching as enTeaching } from "./en/teaching.js";
import { capabilities as enCapabilities } from "./en/capabilities.js";
import { contact as enContact } from "./en/contact.js";
import { pages as enPages } from "./en/pages.js";

export const LOCALES = {
  vi: {
    common: viCommon,
    navigation: viNavigation,
    home: viHome,
    development: viDevelopment,
    robotics: viRobotics,
    teaching: viTeaching,
    capabilities: viCapabilities,
    contact: viContact,
    pages: viPages,
  },
  en: {
    common: enCommon,
    navigation: enNavigation,
    home: enHome,
    development: enDevelopment,
    robotics: enRobotics,
    teaching: enTeaching,
    capabilities: enCapabilities,
    contact: enContact,
    pages: enPages,
  },
};

export function normalizeLang(lang) {
  return lang === "en" ? "en" : "vi";
}

export function getLocale(lang) {
  return LOCALES[normalizeLang(lang)];
}

/**
 * Plain-text template interpolation (no HTML injection).
 * Replaces `{key}` tokens with stringified values.
 */
export function formatTemplate(template, values = {}) {
  return String(template ?? "").replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
  );
}

const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Formats machine-readable "YYYY" or "YYYY-MM" dates for Vietnamese or English UI display.
 */
export function formatYearMonth(dateStr, lang = "vi") {
  if (!dateStr) return "";
  const code = normalizeLang(lang);
  const ymMatch = String(dateStr).match(/^(\d{4})-(\d{2})$/);
  if (ymMatch) {
    const year = ymMatch[1];
    const monthIndex = Number(ymMatch[2]) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      return code === "vi"
        ? `${ymMatch[2]}/${year}`
        : `${EN_MONTHS[monthIndex]} ${year}`;
    }
  }
  return String(dateStr);
}

export function formatDateRange(startDate, endDate, lang = "vi") {
  const code = normalizeLang(lang);
  const startLabel = formatYearMonth(startDate, code);
  const endLabel = endDate ? formatYearMonth(endDate, code) : LOCALES[code].common.present;
  return `${startLabel} — ${endLabel}`;
}
