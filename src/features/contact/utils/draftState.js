import {
  CONTACT_TOPIC_ORDER,
  getContactStudioLocale,
} from "../../../content/contact/templates.js";

export const CONTACT_DRAFT_STORAGE_KEY = "na_contact_draft_v1";

/**
 * Pure draft state machine — zero React/DOM dependencies, directly testable in Node.
 */
export function getTopicTemplate(topicId, lang = "vi") {
  const safeTopic = CONTACT_TOPIC_ORDER.includes(topicId) ? topicId : "job";
  const t = getContactStudioLocale(lang).postcard.topics[safeTopic];
  return {
    topic: safeTopic,
    subject: t.subject,
    body: t.body,
    isEdited: false,
    templateLocale: lang === "en" ? "en" : "vi",
  };
}

export function createInitialDraftStore(lang = "vi") {
  const drafts = {};
  for (const id of CONTACT_TOPIC_ORDER) {
    drafts[id] = getTopicTemplate(id, lang);
  }
  return {
    activeTopic: "job",
    drafts,
    undoSnapshot: null,
  };
}

export function applyTopicEdit(store, topicId, patch) {
  const current = store.drafts[topicId] ?? getTopicTemplate(topicId, "vi");
  const nextSubject = patch.subject !== undefined ? patch.subject : current.subject;
  const nextBody = patch.body !== undefined ? patch.body : current.body;
  const baseTpl = getTopicTemplate(topicId, current.templateLocale);
  const isEdited = nextSubject !== baseTpl.subject || nextBody !== baseTpl.body;

  return {
    ...store,
    undoSnapshot: null,
    drafts: {
      ...store.drafts,
      [topicId]: {
        ...current,
        subject: nextSubject,
        body: nextBody,
        isEdited,
      },
    },
  };
}

/**
 * Synchronizes untouched topic templates when switching VI <-> EN while
 * strictly preserving any topic the visitor has manually edited.
 */
export function syncDraftsForLanguage(store, nextLang) {
  const code = nextLang === "en" ? "en" : "vi";
  let changed = false;
  const nextDrafts = { ...store.drafts };

  for (const id of CONTACT_TOPIC_ORDER) {
    const entry = nextDrafts[id];
    if (!entry || (!entry.isEdited && entry.templateLocale !== code)) {
      nextDrafts[id] = getTopicTemplate(id, code);
      changed = true;
    }
  }

  return changed ? { ...store, drafts: nextDrafts } : store;
}

export function restoreTopicToTemplate(store, topicId, lang) {
  const prev = store.drafts[topicId];
  const fresh = getTopicTemplate(topicId, lang);
  return {
    ...store,
    undoSnapshot: prev?.isEdited ? { topicId, draft: { ...prev } } : null,
    drafts: {
      ...store.drafts,
      [topicId]: fresh,
    },
  };
}

export function undoTopicRestore(store) {
  if (!store.undoSnapshot) return store;
  const { topicId, draft } = store.undoSnapshot;
  return {
    ...store,
    undoSnapshot: null,
    drafts: {
      ...store.drafts,
      [topicId]: draft,
    },
  };
}
