import { useState } from "react";
import { ArrowUp, Check } from "lucide-react";

/**
 * Interactive Collaboration Explorer.
 * Editorial index across 5 collaboration areas that lets visitors inspect clear
 * engagement scope and intentionally load the matching postcard topic without
 * losing customized text in other topics.
 */
export default function CollaborationExplorer({
  copy,
  activeTopic,
  onSelectCollaboration,
}) {
  const [selectedId, setSelectedId] = useState(copy.items[0].id);
  const current = copy.items.find((item) => item.id === selectedId) ?? copy.items[0];
  const isSyncedWithPostcard = activeTopic === current.topicId;

  return (
    <section
      id="collaboration-explorer"
      tabIndex={-1}
      className="ct-collab-section"
      aria-labelledby="collaboration-heading"
      data-reveal="editorial"
    >
      <header className="ct-collab-head">
        <div>
          <p className="ct-kicker tabular-nums-mono">{copy.kicker}</p>
          <h2 id="collaboration-heading" className="ct-section-title">
            {copy.heading}
          </h2>
          <p className="ct-section-lead">{copy.lead}</p>
        </div>

        <div className="ct-avail-box">
          <span className="ct-kicker tabular-nums-mono">{copy.availabilityKicker}</span>
          <p>{copy.availabilitySummary}</p>
        </div>
      </header>

      <div className="ct-collab-grid">
        {/* Left: Compact Interactive Index */}
        <div className="ct-collab-list" role="tablist" aria-label={copy.selectorAria}>
          {copy.items.map((item) => {
            const selected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`collab-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="collab-detail-panel"
                className="ct-collab-tab"
                data-collab={item.id}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="tabular-nums-mono ct-collab-code">{item.code}</span>
                <span className="ct-collab-tab-title">{item.title}</span>
                <span className="tabular-nums-mono ct-collab-tag">{item.tag}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Active Collaboration Detail Panel */}
        <div
          id="collab-detail-panel"
          role="tabpanel"
          aria-labelledby={`collab-tab-${current.id}`}
          className="ct-collab-detail"
        >
          <div key={current.id} className="ct-collab-detail-inner">
            <div className="ct-collab-meta tabular-nums-mono">
              <span>{current.code}</span>
              <span>{current.tag}</span>
            </div>
            <h3>{current.title}</h3>
            <p className="ct-collab-summary">{current.summary}</p>

            <ul className="ct-collab-points">
              {current.points.map((pt) => (
                <li key={pt}>
                  <Check size={15} aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="ct-collab-actions">
              <button
                type="button"
                className="ct-collab-cta"
                onClick={() => onSelectCollaboration(current.topicId)}
              >
                <ArrowUp size={16} aria-hidden="true" />
                <span>{copy.useInPostcard}</span>
              </button>
              {isSyncedWithPostcard && (
                <span className="ct-synced-badge tabular-nums-mono">
                  <Check size={13} aria-hidden="true" />
                  <span>Postcard · {current.code}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
