/**
 * Pure Hanoi (Asia/Ho_Chi_Minh, UTC+7) local time formatter.
 * Uses native Intl.DateTimeFormat — zero third-party date libraries,
 * zero external API calls, zero geolocation requests.
 */

export const HANOI_TIMEZONE = "Asia/Ho_Chi_Minh";

export function formatHanoiTime(date = new Date(), lang = "vi") {
  const safeDate = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const locale = lang === "en" ? "en-GB" : "vi-VN";
  try {
    const parts = new Intl.DateTimeFormat(locale, {
      timeZone: HANOI_TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(safeDate);
    const hour = parts.find((p) => p.type === "hour")?.value ?? "00";
    const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
    const normalizedHour = hour === "24" ? "00" : hour;
    return `${normalizedHour}:${minute}`;
  } catch {
    // Fallback UTC+7 computation if Intl timeZone is unavailable
    const utcMs = safeDate.getTime() + safeDate.getTimezoneOffset() * 60000;
    const hanoi = new Date(utcMs + 7 * 3600000);
    const hh = String(hanoi.getHours()).padStart(2, "0");
    const mm = String(hanoi.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }
}

export function formatHanoiClockLine(date = new Date(), lang = "vi") {
  return `${formatHanoiTime(date, lang)} · UTC+7`;
}
