import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";

/**
 * Reusable Interactive Technical Architecture Diagram.
 * - Supports node selection (click & keyboard), directional connections,
 *   optional personal contribution vs full-system ownership highlighting,
 *   and an optional step-through data-flow trace animation.
 * - Recomposes cleanly into a vertical accessible node grid on small screens
 *   so technical labels never shrink into unreadable text.
 */
export default function CaseStudyArchitecture({
  sectionId = "cs-architecture",
  kicker,
  heading,
  diagram,
  uiCopy,
  reducedMotion,
}) {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef(null);
  const { isActive } = useAnimationVisibility(sectionRef, {
    threshold: 0,
    rootMargin: "100px 0px",
  });

  const nodes = diagram.nodes ?? [];
  const edges = diagram.edges ?? [];
  const flowOrder = diagram.flowOrder ?? nodes.map((n) => n.id);
  const hasOwnershipFilter = Boolean(diagram.supportsOwnershipFilter);

  const [scopeMode, setScopeMode] = useState(hasOwnershipFilter ? "mine" : "full");
  const [selectedId, setSelectedId] = useState(nodes[0]?.id ?? "");
  const [flowStep, setFlowStep] = useState(-1); // -1 idle, 0..N-1 active, N done
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  // Suspend flow progression when offscreen or hidden tab
  useEffect(() => {
    if (!isActive && flowStep >= 0 && flowStep < flowOrder.length) {
      clearTimer();
    }
  }, [isActive, flowStep, flowOrder.length, clearTimer]);

  useEffect(() => {
    if (!isActive) return undefined;
    if (flowStep < 0 || flowStep >= flowOrder.length) return undefined;

    const duration = reducedMotion ? 240 : 650;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setFlowStep((prev) => (prev < 0 ? -1 : prev + 1));
    }, duration);

    return clearTimer;
  }, [flowStep, isActive, flowOrder.length, reducedMotion, clearTimer]);

  const startFlow = useCallback(() => {
    clearTimer();
    setFlowStep(0);
  }, [clearTimer]);

  const resetFlow = useCallback(() => {
    clearTimer();
    setFlowStep(-1);
  }, [clearTimer]);

  const isRunning = flowStep >= 0 && flowStep < flowOrder.length;
  const isDone = flowStep === flowOrder.length;
  const activeFlowNodeId = isRunning ? flowOrder[flowStep] : null;
  const inspectedId = activeFlowNodeId || selectedId || nodes[0]?.id;
  const inspectedNode = nodes.find((n) => n.id === inspectedId) ?? nodes[0];

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="cs-block scroll-mt-[calc(var(--header-height)+4.5rem)]"
      data-in-view={isActive ? "true" : "false"}
    >
      <div className="cs-block-head">
        <div>
          <p className="cs-block-kicker tabular-nums-mono">{kicker}</p>
          <h2 id={`${sectionId}-heading`} className="cs-block-heading">
            {heading}
          </h2>
          {diagram.lead && <p className="cs-block-lead">{diagram.lead}</p>}
        </div>

        <div className="cs-arch-controls">
          {hasOwnershipFilter && (
            <div
              className="cs-scope-group"
              role="group"
              aria-label={uiCopy.ownershipFilterAria}
            >
              <button
                type="button"
                className="cs-scope-btn tabular-nums-mono"
                aria-pressed={scopeMode === "mine"}
                onClick={() => setScopeMode("mine")}
              >
                {uiCopy.myContributionScope}
              </button>
              <button
                type="button"
                className="cs-scope-btn tabular-nums-mono"
                aria-pressed={scopeMode === "full"}
                onClick={() => setScopeMode("full")}
              >
                {uiCopy.fullSystemScope}
              </button>
            </div>
          )}

          <div className="cs-flow-actions">
            <button
              type="button"
              className="cs-flow-btn"
              aria-pressed={isRunning}
              onClick={startFlow}
            >
              <Play size={14} aria-hidden="true" />
              <span>{isDone ? uiCopy.replayFlow : uiCopy.traceFlow}</span>
            </button>
            {(isRunning || isDone) && (
              <button
                type="button"
                className="cs-flow-reset"
                aria-label={uiCopy.resetFlow}
                onClick={resetFlow}
              >
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Desktop / Tablet SVG Spatial Diagram */}
      <div className="cs-arch-canvas-wrap">
        <svg
          viewBox="0 0 820 356"
          className="cs-arch-svg"
          role="img"
          aria-label={diagram.ariaLabel}
          fill="none"
        >
          <defs>
            <marker
              id={`cs-arrow-${uid}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="currentColor" />
            </marker>
          </defs>

          {/* Subtle drafting stage backdrop */}
          <rect width="820" height="356" fill="var(--cs-diagram-bg)" />

          {/* Directional Edges */}
          {edges.map((edge) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const isEdgeHot =
              inspectedId === edge.from ||
              inspectedId === edge.to ||
              (isRunning &&
                flowStep > 0 &&
                flowOrder[flowStep - 1] === edge.from &&
                flowOrder[flowStep] === edge.to);

            const dimmed =
              hasOwnershipFilter &&
              scopeMode === "mine" &&
              from.owner === "team" &&
              to.owner === "team";

            const halfW = 90;
            const halfH = 31;
            let pathD;
            let midX;
            let midY;

            if (typeof edge.curveY === "number") {
              const startY = edge.curveY > from.y ? from.y + halfH : from.y - halfH;
              const endY = edge.curveY > to.y ? to.y + halfH : to.y - halfH;
              pathD = `M ${from.x} ${startY} L ${from.x} ${edge.curveY} L ${to.x} ${edge.curveY} L ${to.x} ${endY}`;
              midX = (from.x + to.x) / 2;
              midY = edge.curveY;
            } else {
              const dx = to.x - from.x;
              const dy = to.y - from.y;
              let sx = from.x;
              let sy = from.y;
              let ex = to.x;
              let ey = to.y;
              if (Math.abs(dx) >= Math.abs(dy)) {
                const sign = dx >= 0 ? 1 : -1;
                sx = from.x + sign * halfW;
                ex = to.x - sign * (halfW + 3);
              } else {
                const sign = dy >= 0 ? 1 : -1;
                sy = from.y + sign * halfH;
                ey = to.y - sign * (halfH + 3);
              }
              pathD = `M ${sx} ${sy} L ${ex} ${ey}`;
              midX = (sx + ex) / 2;
              midY = (sy + ey) / 2;
            }

            return (
              <g
                key={`${edge.from}-${edge.to}`}
                className="cs-edge"
                data-hot={isEdgeHot ? "true" : "false"}
                data-dimmed={dimmed ? "true" : "false"}
              >
                <path
                  d={pathD}
                  stroke="currentColor"
                  strokeWidth={isEdgeHot ? "2.1" : "1.35"}
                  strokeDasharray={edge.dashed ? "5 5" : undefined}
                  strokeLinejoin="round"
                  markerEnd={`url(#cs-arrow-${uid})`}
                />
                {edge.label && (
                  <g transform={`translate(${midX} ${midY})`}>
                    <rect
                      x="-40"
                      y="-9.5"
                      width="80"
                      height="19"
                      rx="4"
                      fill="var(--cs-diagram-bg)"
                      stroke="currentColor"
                      strokeOpacity="0.34"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill="currentColor"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, ui-monospace, monospace"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Interactive Architecture Nodes */}
          {nodes.map((node) => {
            const isSelected = node.id === inspectedId;
            const isOwned = node.owner === "mine" || node.owner === "shared";
            const dimmed = hasOwnershipFilter && scopeMode === "mine" && !isOwned;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x} ${node.y})`}
                className="cs-svg-node"
                data-selected={isSelected ? "true" : "false"}
                data-owner={node.owner || "mine"}
                data-dimmed={dimmed ? "true" : "false"}
                onClick={() => {
                  resetFlow();
                  setSelectedId(node.id);
                }}
              >
                <rect
                  x="-88"
                  y="-29"
                  width="176"
                  height="58"
                  rx="8"
                  className="cs-svg-node-box"
                />
                <text
                  x="0"
                  y="-6"
                  textAnchor="middle"
                  className="cs-svg-node-tag"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                >
                  {node.tag}
                </text>
                <text
                  x="0"
                  y="13"
                  textAnchor="middle"
                  className="cs-svg-node-title"
                  fontSize="11"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Accessible Interactive Node Selector Bar (ensures full keyboard access & mobile vertical readability) */}
        <div
          className="cs-arch-node-list"
          role="group"
          aria-label={uiCopy.selectNodeAria}
        >
          {nodes.map((node) => {
            const isSelected = node.id === inspectedId;
            const isOwned = node.owner === "mine" || node.owner === "shared";
            const dimmed = hasOwnershipFilter && scopeMode === "mine" && !isOwned;
            return (
              <button
                key={node.id}
                type="button"
                className="cs-arch-node-btn"
                aria-pressed={isSelected}
                data-owner={node.owner || "mine"}
                data-dimmed={dimmed ? "true" : "false"}
                onClick={() => {
                  resetFlow();
                  setSelectedId(node.id);
                }}
              >
                <span className="cs-arch-node-tag tabular-nums-mono">{node.tag}</span>
                <span className="cs-arch-node-name">{node.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Node Technical Explanation + Ownership Legend */}
        {inspectedNode && (
          <div
            className="cs-arch-inspector"
            role="status"
            aria-live="polite"
            data-owner={inspectedNode.owner || "mine"}
          >
            <div className="cs-arch-inspector-head tabular-nums-mono">
              <span className="cs-arch-inspector-title">
                {inspectedNode.tag} · {inspectedNode.label}
              </span>
              {hasOwnershipFilter && (
                <span className="cs-owner-pill" data-owner={inspectedNode.owner || "mine"}>
                  {inspectedNode.owner === "mine"
                    ? uiCopy.ownerMine
                    : inspectedNode.owner === "shared"
                      ? uiCopy.ownerShared
                      : uiCopy.ownerTeam}
                </span>
              )}
            </div>
            <p className="cs-arch-inspector-desc">{inspectedNode.description}</p>
            {inspectedNode.tech && (
              <p className="cs-arch-inspector-tech tabular-nums-mono">
                {inspectedNode.tech}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
