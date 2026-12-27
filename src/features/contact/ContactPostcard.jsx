import { useId, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  Mail,
  RotateCcw,
  Trash2,
  Undo2,
} from "lucide-react";
import { CONTACT_TOPIC_ORDER } from "@/content/contact/templates";
import { useAdaptiveMotion } from "@/shared/motion/useAdaptiveMotion";
import { buildMailtoUri } from "./utils/buildMailto";
import PostcardStamp from "./PostcardStamp";

/**
 * Interactive Postcard 2.0 — Tactile warm-paper local email composer.
 * - 5 collaboration topics with independent draft preservation.
 * - Editable Subject + unlimited-length ruled Message textarea.
 * - Restrained fine-pointer tilt strictly disabled while editing/selecting, on touch, or reduced motion.
 * - Browser-native mailto handoff with truthful post-click guidance (never claims email delivered!).
 */
export default function ContactPostcard({
  copy,
  profile,
  draftState,
  clipboard,
  copyFailedLabel,
}) {
  const uid = useId();
  const cardRef = useRef(null);
  const bodyRef = useRef(null);
  const { reducedMotion, simplified } = useAdaptiveMotion();
  const [editingFocus, setEditingFocus] = useState(false);
  const [handoffTriggered, setHandoffTriggered] = useState(false);

  const {
    activeTopic,
    activeDraft,
    drafts,
    canUndo,
    hasAnyEditedDraft,
    selectTopic,
    updateSubject,
    updateBody,
    restoreCurrent,
    undoRestore,
    clearSession,
  } = draftState;

  const activeMeta = copy.topics[activeTopic] ?? copy.topics.job;
  const mailto = useMemo(
    () => buildMailtoUri({ subject: activeDraft.subject, body: activeDraft.body }),
    [activeDraft.subject, activeDraft.body]
  );

  function handlePointerMove(e) {
    if (reducedMotion || simplified || editingFocus || e.pointerType === "touch") return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -3.5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    node.style.setProperty("--pc-rx", `${rx.toFixed(2)}deg`);
    node.style.setProperty("--pc-ry", `${ry.toFixed(2)}deg`);
  }

  function resetTilt() {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty("--pc-rx", "0deg");
    node.style.setProperty("--pc-ry", "0deg");
  }

  function handleCopyDraft() {
    const combined = activeDraft.subject
      ? `${activeDraft.subject}\n\n${activeDraft.body}`
      : activeDraft.body;
    clipboard.copyText({
      key: "draft",
      text: combined,
      successMessage: copy.copiedDraft,
      failureMessage: copyFailedLabel,
      onManualFallback: () => {
        bodyRef.current?.focus();
        bodyRef.current?.select();
      },
    });
  }

  const copiedDraft = clipboard.copiedKey === "draft";

  return (
    <section
      id="contact-postcard"
      ref={cardRef}
      tabIndex={-1}
      className="pc-card"
      aria-labelledby="postcard-heading"
      data-editing={editingFocus ? "true" : "false"}
      style={{ "--pc-rx": "0deg", "--pc-ry": "0deg" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="pc-airmail-edge" aria-hidden="true" />

      <div className="pc-head">
        <div>
          <h2 id="postcard-heading" className="pc-title">
            {copy.heading}
          </h2>
          <p className="pc-to">
            {copy.toPrefix} <strong>{profile.fullName}</strong> ·{" "}
            <span className="tabular-nums-mono">{profile.contact.email}</span>
          </p>
        </div>

        <PostcardStamp
          topicId={activeTopic}
          cityLabel={copy.stampCity}
          studioLabel={copy.stampMark}
        />
      </div>

      {/* 5 Collaboration Topics */}
      <div className="pc-topics" role="group" aria-label={copy.topicsAria}>
        {CONTACT_TOPIC_ORDER.map((id) => {
          const item = copy.topics[id];
          const selected = id === activeTopic;
          const isEdited = Boolean(drafts[id]?.isEdited);
          return (
            <button
              key={id}
              type="button"
              className="pc-topic-btn"
              data-topic={id}
              aria-pressed={selected}
              onClick={() => {
                setHandoffTriggered(false);
                selectTopic(id);
              }}
            >
              <span className="tabular-nums-mono pc-topic-code">{item.code}</span>
              <span>{item.label}</span>
              {isEdited && <span className="pc-topic-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <p className="pc-topic-hint">{activeMeta.hint}</p>

      {/* Editable Subject Field */}
      <div className="pc-field">
        <div className="pc-field-bar">
          <label htmlFor={`${uid}-subject`} className="pc-label tabular-nums-mono">
            {copy.subjectLabel}
          </label>
          <span className="pc-state-pill tabular-nums-mono" data-edited={activeDraft.isEdited ? "true" : "false"}>
            {activeDraft.isEdited ? copy.editedBadge : copy.templateBadge}
          </span>
        </div>
        <input
          id={`${uid}-subject`}
          type="text"
          value={activeDraft.subject}
          autoComplete="off"
          className="pc-subject-input"
          onFocus={() => {
            setEditingFocus(true);
            resetTilt();
          }}
          onBlur={() => setEditingFocus(false)}
          onChange={(e) => updateSubject(e.target.value)}
        />
      </div>

      {/* Editable Ruled Message Textarea (unlimited length — no artificial truncation) */}
      <div className="pc-field">
        <div className="pc-field-bar">
          <label htmlFor={`${uid}-body`} className="pc-label tabular-nums-mono">
            {copy.messageLabel}
          </label>
          <span className="pc-char-count tabular-nums-mono">
            {activeDraft.body.length} {copy.charsUnit}
          </span>
        </div>
        <textarea
          ref={bodyRef}
          id={`${uid}-body`}
          value={activeDraft.body}
          rows={7}
          autoComplete="off"
          className="pc-body-textarea"
          onFocus={() => {
            setEditingFocus(true);
            resetTilt();
          }}
          onBlur={() => setEditingFocus(false)}
          onChange={(e) => updateBody(e.target.value)}
        />
      </div>

      {/* Long mailto advisory (without truncating visitor message) */}
      {mailto.isLong && (
        <p className="pc-long-warn" role="status">
          <AlertTriangle size={15} aria-hidden="true" />
          <span>{copy.longWarning}</span>
        </p>
      )}

      {/* Primary Action Bar */}
      <div className="pc-actions">
        <a
          href={mailto.uri}
          className="pc-btn pc-btn--primary"
          onClick={() => setHandoffTriggered(true)}
        >
          <Mail size={16} aria-hidden="true" />
          <span>{copy.openEmailApp}</span>
        </a>

        <button
          type="button"
          className="pc-btn pc-btn--secondary"
          disabled={!activeDraft.body.trim() && !activeDraft.subject.trim()}
          aria-label={copiedDraft ? copy.copiedDraft : copy.copyDraft}
          onClick={handleCopyDraft}
        >
          {copiedDraft ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          <span>{copiedDraft ? copy.copiedDraft : copy.copyDraft}</span>
        </button>
      </div>

      {/* Compact Draft Utilities Row (only when edits or undo are available) */}
      {(activeDraft.isEdited || canUndo || hasAnyEditedDraft) && (
        <div className="pc-draft-tools">
          {activeDraft.isEdited && (
            <button
              type="button"
              className="pc-btn pc-btn--ghost"
              onClick={restoreCurrent}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>{copy.restoreTemplate}</span>
            </button>
          )}

          {canUndo && (
            <button
              type="button"
              className="pc-btn pc-btn--ghost"
              onClick={undoRestore}
            >
              <Undo2 size={14} aria-hidden="true" />
              <span>{copy.undoRestore}</span>
            </button>
          )}

          {hasAnyEditedDraft && (
            <button
              type="button"
              className="pc-btn pc-btn--ghost"
              onClick={clearSession}
            >
              <Trash2 size={14} aria-hidden="true" />
              <span>{copy.clearDraft}</span>
            </button>
          )}
        </div>
      )}

      <p className="pc-help" role="status">
        {handoffTriggered ? copy.handoffOpened : copy.handoffNote}
      </p>
      <p className="pc-session-note tabular-nums-mono">{copy.sessionNote}</p>
    </section>
  );
}
