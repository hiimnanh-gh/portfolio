import { useCallback, useEffect, useState } from "react";
import { CONTACT_TOPIC_ORDER } from "@/content/contact/templates";
import {
  CONTACT_DRAFT_STORAGE_KEY,
  applyTopicEdit,
  createInitialDraftStore,
  getTopicTemplate,
  restoreTopicToTemplate,
  syncDraftsForLanguage,
  undoTopicRestore,
} from "../utils/draftState";

function readSessionStore(lang) {
  try {
    const raw = globalThis.sessionStorage?.getItem(CONTACT_DRAFT_STORAGE_KEY);
    if (!raw) return createInitialDraftStore(lang);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.drafts) {
      return createInitialDraftStore(lang);
    }
    const base = createInitialDraftStore(lang);
    const mergedDrafts = { ...base.drafts };
    for (const id of CONTACT_TOPIC_ORDER) {
      const saved = parsed.drafts[id];
      if (saved && typeof saved.body === "string" && typeof saved.subject === "string") {
        mergedDrafts[id] = {
          topic: id,
          subject: saved.subject,
          body: saved.body,
          isEdited: Boolean(saved.isEdited),
          templateLocale: saved.templateLocale === "en" ? "en" : "vi",
        };
      }
    }
    const hydrated = {
      activeTopic: CONTACT_TOPIC_ORDER.includes(parsed.activeTopic) ? parsed.activeTopic : "job",
      drafts: mergedDrafts,
      undoSnapshot: null,
    };
    return syncDraftsForLanguage(hydrated, lang);
  } catch {
    return createInitialDraftStore(lang);
  }
}

function writeSessionStore(store) {
  try {
    const hasAnyEdit = Object.values(store.drafts).some((d) => d.isEdited);
    if (!hasAnyEdit && store.activeTopic === "job") {
      globalThis.sessionStorage?.removeItem(CONTACT_DRAFT_STORAGE_KEY);
      return;
    }
    globalThis.sessionStorage?.setItem(
      CONTACT_DRAFT_STORAGE_KEY,
      JSON.stringify({
        activeTopic: store.activeTopic,
        drafts: store.drafts,
      })
    );
  } catch {
    // Gracefully ignore restricted private-browsing storage
  }
}

export function useContactDraft(lang = "vi") {
  const [store, setStore] = useState(() => readSessionStore(lang));

  // Derive language-synced view cleanly without synchronous setState in useEffect
  const syncedStore = syncDraftsForLanguage(store, lang);

  // Persist only temporary in-session edits (never localStorage, never console logs)
  useEffect(() => {
    writeSessionStore(syncedStore);
  }, [syncedStore]);

  const selectTopic = useCallback(
    (topicId) => {
      if (!CONTACT_TOPIC_ORDER.includes(topicId)) return;
      setStore((prev) => ({
        ...syncDraftsForLanguage(prev, lang),
        activeTopic: topicId,
      }));
    },
    [lang]
  );

  const updateSubject = useCallback(
    (subject) => {
      setStore((prev) => {
        const synced = syncDraftsForLanguage(prev, lang);
        return applyTopicEdit(synced, synced.activeTopic, { subject });
      });
    },
    [lang]
  );

  const updateBody = useCallback(
    (body) => {
      setStore((prev) => {
        const synced = syncDraftsForLanguage(prev, lang);
        return applyTopicEdit(synced, synced.activeTopic, { body });
      });
    },
    [lang]
  );

  const restoreCurrent = useCallback(() => {
    setStore((prev) => {
      const synced = syncDraftsForLanguage(prev, lang);
      return restoreTopicToTemplate(synced, synced.activeTopic, lang);
    });
  }, [lang]);

  const undoRestore = useCallback(() => {
    setStore((prev) => undoTopicRestore(prev));
  }, []);

  const clearSession = useCallback(() => {
    try {
      globalThis.sessionStorage?.removeItem(CONTACT_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore unavailable storage
    }
    setStore(createInitialDraftStore(lang));
  }, [lang]);

  const activeDraft =
    syncedStore.drafts[syncedStore.activeTopic] ??
    getTopicTemplate(syncedStore.activeTopic, lang);
  const canUndo = syncedStore.undoSnapshot?.topicId === syncedStore.activeTopic;
  const hasAnyEditedDraft = Object.values(syncedStore.drafts).some((d) => d.isEdited);

  return {
    activeTopic: syncedStore.activeTopic,
    activeDraft,
    drafts: syncedStore.drafts,
    canUndo,
    hasAnyEditedDraft,
    selectTopic,
    updateSubject,
    updateBody,
    restoreCurrent,
    undoRestore,
    clearSession,
  };
}
