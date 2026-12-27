import { Suspense, lazy, useCallback, useId, useRef, useState } from "react";
import { Blocks, Cpu, GitCompareArrows, Radio } from "lucide-react";

const BlockWorkspace = lazy(() => import("../visual-programming/BlockWorkspace"));
const SensorWorkspace = lazy(() => import("../robot-sensors/SensorWorkspace"));
const AlgorithmLab = lazy(() => import("../algorithms/AlgorithmLab"));
const ClassificationLab = lazy(() => import("../ai/ClassificationLab"));

const LAB_MODES = [
  { id: "visual", icon: Blocks },
  { id: "sensors", icon: Radio },
  { id: "algorithms", icon: GitCompareArrows },
  { id: "ai", icon: Cpu },
];

/**
 * Chapter 02 — Unified Interactive Learning Lab.
 * Lazy-loads each lesson module on demand so all 4 laboratories never execute simultaneously.
 * Preserves per-lesson progress across mode switches without running background loops.
 */
export default function LearningLab({ activeTab, onChangeTab, localeTeaching }) {
  const uid = useId();
  const tabRefs = useRef([]);
  const [savedState, setSavedState] = useState({
    visual: null,
    sensors: null,
    algorithms: null,
    ai: null,
  });

  const labCopy = localeTeaching.learningLab;
  const activeMeta = labCopy.tabs[activeTab] ?? labCopy.tabs.visual;

  const persistVisual = useCallback((state) => {
    setSavedState((prev) => (prev.visual === state ? prev : { ...prev, visual: state }));
  }, []);
  const persistSensors = useCallback((state) => {
    setSavedState((prev) => (prev.sensors === state ? prev : { ...prev, sensors: state }));
  }, []);
  const persistAlgorithms = useCallback((state) => {
    setSavedState((prev) => (prev.algorithms === state ? prev : { ...prev, algorithms: state }));
  }, []);
  const persistAi = useCallback((state) => {
    setSavedState((prev) => (prev.ai === state ? prev : { ...prev, ai: state }));
  }, []);

  function handleTabKeyDown(event, index) {
    let next = null;
    if (event.key === "ArrowRight") next = (index + 1) % LAB_MODES.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + LAB_MODES.length) % LAB_MODES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = LAB_MODES.length - 1;
    if (next !== null) {
      event.preventDefault();
      onChangeTab(LAB_MODES[next].id);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <section
      id="learning-lab"
      tabIndex={-1}
      className="teach-section ll-section"
      aria-labelledby="learning-lab-heading"
      data-reveal="technical"
    >
      <header className="teach-section-head">
        <p className="teach-kicker tabular-nums-mono">{labCopy.kicker}</p>
        <h2 id="learning-lab-heading" className="teach-section-title">
          {labCopy.heading}
        </h2>
        <p className="teach-section-lead">{labCopy.lead}</p>
      </header>

      {/* Accessible segmented / responsive grid mode selector */}
      <div
        className="ll-tabs"
        role="tablist"
        aria-label={labCopy.selectorAria}
      >
        {LAB_MODES.map(({ id, icon: Icon }, idx) => {
          const tab = labCopy.tabs[id];
          const selected = activeTab === id;
          return (
            <button
              key={id}
              ref={(node) => {
                tabRefs.current[idx] = node;
              }}
              id={`${uid}-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${uid}-panel-${id}`}
              tabIndex={selected ? 0 : -1}
              className="ll-tab-btn"
              onClick={() => onChangeTab(id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              <span className="ll-tab-code tabular-nums-mono">{tab.code}</span>
              <Icon size={17} aria-hidden="true" className="ll-tab-icon" />
              <span className="ll-tab-label">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active lesson objective bar */}
      <div
        id={`${uid}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${activeTab}`}
        className="ll-panel"
      >
        <div className="ll-objective-bar">
          <span className="ll-objective-code tabular-nums-mono">
            {activeMeta.code} / {activeMeta.label}
          </span>
          <p className="ll-objective-text">{activeMeta.objective}</p>
        </div>

        <Suspense
          fallback={
            <div className="ll-loading tabular-nums-mono" role="status">
              {labCopy.loadingModule}
            </div>
          }
        >
          {activeTab === "visual" && (
            <BlockWorkspace
              copy={localeTeaching.visual}
              persisted={savedState.visual}
              onPersist={persistVisual}
            />
          )}
          {activeTab === "sensors" && (
            <SensorWorkspace
              copy={localeTeaching.sensors}
              persisted={savedState.sensors}
              onPersist={persistSensors}
            />
          )}
          {activeTab === "algorithms" && (
            <AlgorithmLab
              copy={localeTeaching.algorithms}
              persisted={savedState.algorithms}
              onPersist={persistAlgorithms}
            />
          )}
          {activeTab === "ai" && (
            <ClassificationLab
              copy={localeTeaching.ai}
              persisted={savedState.ai}
              onPersist={persistAi}
            />
          )}
        </Suspense>
      </div>

      <p className="ll-local-notice">{labCopy.localNotice}</p>
    </section>
  );
}
