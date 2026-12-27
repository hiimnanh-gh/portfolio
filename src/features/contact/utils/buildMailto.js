/**
 * Pure browser-native mailto URI builder for `/contact`.
 * - Enforces the single fixed owner-approved recipient.
 * - Sanitizes header line breaks/control characters in subject.
 * - Preserves full Unicode, Vietnamese diacritics, punctuation, emoji, and paragraphs.
 * - Flags long URIs so UI can surface a friendly clipboard fallback without silently truncating.
 */

export const APPROVED_CONTACT_EMAIL = "daonguyenanhprivate@gmail.com";
export const MAILTO_ADVISORY_LENGTH = 1800;

export function sanitizeMailSubject(rawSubject = "") {
  let out = "";
  const str = String(rawSubject);
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    if (code < 0x20 || code === 0x7f) {
      out += " ";
    } else {
      out += str[i];
    }
  }
  return out.replace(/\s{2,}/g, " ").trim();
}

export function normalizeMailBody(rawBody = "") {
  let out = "";
  const str = String(rawBody);
  for (let i = 0; i < str.length; i += 1) {
    if (str.charCodeAt(i) !== 0) {
      out += str[i];
    }
  }
  return out
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n/g, "\r\n");
}

export function buildMailtoUri({ subject = "", body = "" } = {}) {
  const cleanSubject = sanitizeMailSubject(subject);
  const cleanBody = normalizeMailBody(body);

  const queryParts = [];
  if (cleanSubject.length > 0) {
    queryParts.push(`subject=${encodeURIComponent(cleanSubject)}`);
  }
  if (cleanBody.length > 0) {
    queryParts.push(`body=${encodeURIComponent(cleanBody)}`);
  }

  const query = queryParts.join("&");
  const uri = query
    ? `mailto:${APPROVED_CONTACT_EMAIL}?${query}`
    : `mailto:${APPROVED_CONTACT_EMAIL}`;

  return {
    recipient: APPROVED_CONTACT_EMAIL,
    subject: cleanSubject,
    body: cleanBody,
    uri,
    length: uri.length,
    isLong: uri.length > MAILTO_ADVISORY_LENGTH,
  };
}
