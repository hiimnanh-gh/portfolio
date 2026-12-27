import test from "node:test";
import assert from "node:assert/strict";
import {
  APPROVED_CONTACT_EMAIL,
  MAILTO_ADVISORY_LENGTH,
  buildMailtoUri,
  sanitizeMailSubject,
} from "../src/features/contact/utils/buildMailto.js";
import {
  formatHanoiClockLine,
  formatHanoiTime,
} from "../src/shared/utils/hanoiTime.js";
import {
  CONTACT_STUDIO_LOCALES,
  CONTACT_TOPIC_ORDER,
} from "../src/content/contact/templates.js";
import {
  applyTopicEdit,
  createInitialDraftStore,
  restoreTopicToTemplate,
  syncDraftsForLanguage,
  undoTopicRestore,
} from "../src/features/contact/utils/draftState.js";

function collectKeys(obj, prefix = "", acc = new Map()) {
  if (Array.isArray(obj)) {
    acc.set(prefix, `array(${obj.length})`);
    obj.forEach((item, i) => {
      if (item && typeof item === "object") collectKeys(item, `${prefix}[${i}]`, acc);
      else acc.set(`${prefix}[${i}]`, typeof item);
    });
    return acc;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === "object") collectKeys(v, next, acc);
      else acc.set(next, typeof v);
    }
  }
  return acc;
}

test("Mailto generation: fixed recipient, Unicode, special chars, header sanitization & long messages", () => {
  const res = buildMailtoUri({
    subject: "Hợp tác & hỏi đáp?\r\nBcc:evil@example.com",
    body: "Chào Nguyên Anh!\n\nMình có câu hỏi: 100% + React & IoT? 🚀\nDòng thứ 3.",
  });

  assert.ok(res.uri.startsWith(`mailto:${APPROVED_CONTACT_EMAIL}?`));
  assert.ok(!res.subject.includes("\n") && !res.subject.includes("\r"));
  assert.equal(sanitizeMailSubject("Line1\r\nLine2"), "Line1 Line2");
  // Decoded values must round-trip cleanly without breaking & ? % + or Vietnamese
  const qs = res.uri.split("?")[1];
  const params = new URLSearchParams(qs);
  assert.equal(params.get("subject"), "Hợp tác & hỏi đáp? Bcc:evil@example.com");
  assert.equal(
    params.get("body"),
    "Chào Nguyên Anh!\r\n\r\nMình có câu hỏi: 100% + React & IoT? 🚀\r\nDòng thứ 3."
  );

  // Empty optional subject
  const noSubj = buildMailtoUri({ subject: "   ", body: "Hello" });
  assert.equal(noSubj.uri, `mailto:${APPROVED_CONTACT_EMAIL}?body=Hello`);

  // Long message triggers advisory without truncating
  const longBody = "A".repeat(MAILTO_ADVISORY_LENGTH + 400);
  const longRes = buildMailtoUri({ subject: "Long", body: longBody });
  assert.equal(longRes.isLong, true);
  assert.equal(longRes.body.length, MAILTO_ADVISORY_LENGTH + 400);
});

test("Draft state machine: topic independence, VI<->EN preservation, restore & undo", () => {
  let store = createInitialDraftStore("vi");
  assert.equal(store.drafts.job.isEdited, false);

  // Edit recruitment topic
  store = applyTopicEdit(store, "job", { body: "Nội dung tự soạn riêng của tôi." });
  assert.equal(store.drafts.job.isEdited, true);
  assert.equal(store.drafts.web.isEdited, false);

  // Switch language to EN -> untouched `web` translates to EN; edited `job` stays untouched!
  store = syncDraftsForLanguage(store, "en");
  assert.equal(store.drafts.job.body, "Nội dung tự soạn riêng của tôi.");
  assert.ok(store.drafts.web.subject.toLowerCase().includes("website"));

  // Restore `job` -> resets to EN template & keeps undo snapshot
  store = restoreTopicToTemplate(store, "job", "en");
  assert.equal(store.drafts.job.isEdited, false);
  assert.ok(store.drafts.job.subject.includes("Software development"));

  // Undo restore recovers exact user text
  store = undoTopicRestore(store);
  assert.equal(store.drafts.job.isEdited, true);
  assert.equal(store.drafts.job.body, "Nội dung tự soạn riêng của tôi.");
});

test("Hanoi timezone formatting: UTC+7 deterministic rollover independent of host timezone", () => {
  // 2026-12-27T17:30:00Z -> 00:30 next day in Asia/Ho_Chi_Minh (UTC+7)
  const rollover = new Date("2026-12-27T17:30:00.000Z");
  assert.equal(formatHanoiTime(rollover, "vi"), "00:30");
  assert.equal(formatHanoiTime(rollover, "en"), "00:30");

  // 2026-12-27T13:48:00Z -> 20:48 UTC+7
  const evening = new Date("2026-12-27T13:48:00.000Z");
  assert.equal(formatHanoiClockLine(evening, "vi"), "20:48 · UTC+7");
});

test("Contact Studio locales: strict 100% VI <-> EN parity & 5 topics", () => {
  assert.deepEqual(CONTACT_TOPIC_ORDER, ["job", "web", "teaching", "lab", "creative"]);
  const viMap = collectKeys(CONTACT_STUDIO_LOCALES.vi);
  const enMap = collectKeys(CONTACT_STUDIO_LOCALES.en);

  for (const [key, type] of viMap.entries()) {
    assert.ok(enMap.has(key), `Missing EN key: ${key}`);
    assert.equal(enMap.get(key), type, `Type mismatch at ${key}`);
  }
  for (const key of enMap.keys()) {
    assert.ok(viMap.has(key), `Missing VI key: ${key}`);
  }

  // Privacy guardrails: no misleading delivery or fake response promises
  const serialized = JSON.stringify(CONTACT_STUDIO_LOCALES).toLowerCase();
  for (const forbidden of ["sent successfully", "đã gửi thành công", "online now", "24/7", "linkedin", "instagram", "tiktok"]) {
    assert.ok(!serialized.includes(forbidden), `Forbidden contact claim found: ${forbidden}`);
  }
});
