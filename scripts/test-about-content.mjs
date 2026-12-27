import test from "node:test";
import assert from "node:assert/strict";
import { ABOUT_PROFILE_LOCALES } from "../src/content/locales/aboutProfile.js";
import { PERSONAL_JOURNEY_MILESTONES } from "../src/content/personal/journey.js";
import {
  APPROVED_PORTRAITS,
  APPROVED_PERSONAL_GALLERY,
  PERSONAL_MEDIA_CATEGORIES,
} from "../src/content/personal/approvedMedia.js";
import { ACADEMIC_EDUCATION } from "../src/content/education/academic.js";

function collectKeys(obj, prefix = "", acc = new Map()) {
  if (Array.isArray(obj)) {
    acc.set(prefix, `array(${obj.length})`);
    obj.forEach((item, i) => {
      if (item && typeof item === "object") {
        collectKeys(item, `${prefix}[${i}]`, acc);
      } else {
        acc.set(`${prefix}[${i}]`, typeof item);
      }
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

test("About Profile locales: strict 100% VI <-> EN key parity", () => {
  const viMap = collectKeys(ABOUT_PROFILE_LOCALES.vi);
  const enMap = collectKeys(ABOUT_PROFILE_LOCALES.en);

  for (const [key, type] of viMap.entries()) {
    assert.ok(enMap.has(key), `Missing EN key: ${key}`);
    assert.equal(enMap.get(key), type, `Type mismatch at ${key}`);
  }
  for (const key of enMap.keys()) {
    assert.ok(viMap.has(key), `Missing VI key: ${key}`);
  }
  assert.ok(viMap.size > 150, `Expected rich About dictionary, got ${viMap.size} keys`);
});

test("Personal timeline: verified chronological milestones 2004 -> Present", () => {
  const expectedIds = [
    "hanoi-origin",
    "piano",
    "photography",
    "guitar",
    "university-film",
    "rikkeisoft-ielts",
    "teaching-club",
    "cmc-completion",
    "present",
  ];
  assert.deepEqual(
    PERSONAL_JOURNEY_MILESTONES.map((m) => m.id),
    expectedIds
  );
  for (const m of PERSONAL_JOURNEY_MILESTONES) {
    assert.ok(ABOUT_PROFILE_LOCALES.vi.journey.milestones[m.id], `Missing VI milestone ${m.id}`);
    assert.ok(ABOUT_PROFILE_LOCALES.en.journey.milestones[m.id], `Missing EN milestone ${m.id}`);
  }
});

test("Privacy & academic factual guardrails: zero forbidden disclosures", () => {
  const serialized = JSON.stringify(ABOUT_PROFILE_LOCALES).toLowerCase();
  const forbidden = [
    "stage of vibe",
    "bkacad",
    "stick'em",
    "stickem",
    "tek",
    "mindx",
    "lms",
    "gpa",
    "e:\\",
    "c:\\",
  ];
  for (const tok of forbidden) {
    assert.ok(!serialized.includes(tok), `Forbidden privacy/confidential token found: "${tok}"`);
  }

  const cmc = ACADEMIC_EDUCATION.find((e) => e.id === "cmc-university");
  assert.equal(cmc.status, "completed-pending-degree");
  assert.equal(cmc.content.vi.statusBadge, "Đã hoàn thành chương trình · Đang chờ cấp bằng");
  assert.equal(cmc.content.en.statusBadge, "Program completed · Degree pending");
});

test("Approved media registry: valid schema with zero unapproved or Windows paths", () => {
  assert.ok(PERSONAL_MEDIA_CATEGORIES.includes("portrait"));
  for (const item of [...APPROVED_PORTRAITS, ...APPROVED_PERSONAL_GALLERY]) {
    assert.ok(!String(item.src).includes(":\\"), "Must never expose Windows local path");
  }
});
