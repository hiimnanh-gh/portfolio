import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import ActionLabel from "@/shared/ui/ActionLabel";
import ScanText from "@/shared/motion/ScanText";
import TrialLog from "./TrialLog";
import SensorGraph from "./SensorGraph";
import SensorViewport from "./SensorViewport";
import { MagneticButton, ResetRewindIcon } from "@/features/projects/ProjectInteractions";
import { useRobotSimulation } from "./useRobotSimulation";
import { formatTemplate } from "@/content";

const THRESHOLD_TICKS = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80];

function LiveCodeRule({ copy, thresholdCm, status, phase }) {
  const isForwardActive =
    status === "running" && (phase === "accelerating" || phase === "cruising");
  const isStopActive =
    status === "stopped" || (status === "running" && phase === "approaching");
  const isConditionCheck = status === "running" || status === "stopped";

  const branchStatusText =
    status === "stopped"
      ? copy.branchStatus.stopped
      : status === "paused"
        ? copy.branchStatus.paused
        : isStopActive
          ? copy.branchStatus.braking
          : isForwardActive
            ? copy.branchStatus.forward
            : copy.branchStatus.standby;

  return (
    <div className="code-rule-panel" data-status={status} data-phase={phase}>
      <div className="code-rule-header">
        <span className="code-rule-label">{copy.codeRuleHeader}</span>
        <span className="code-rule-state">{branchStatusText}</span>
      </div>

      <pre className="code-rule-body tabular-nums-mono" aria-label={copy.codeRuleAria}>
        <code>
          <span className="code-line" data-active={isConditionCheck ? "cond" : "false"}>
            <span className="code-ln" aria-hidden="true">01</span>
            <span>
              <em className="tok-kw">if</em> (distance {"<="}{" "}
              <strong className="tok-val">{thresholdCm}</strong>) {"{"}
            </span>
          </span>

          <span className="code-line" data-active={isStopActive ? "true" : "false"}>
            <span className="code-ln" aria-hidden="true">02</span>
            <span>
              {"  "}motor.<em className="tok-fn">stop</em>();
            </span>
          </span>

          <span className="code-line" data-active="false">
            <span className="code-ln" aria-hidden="true">03</span>
            <span>
              {"}"} <em className="tok-kw">else</em> {"{"}
            </span>
          </span>

          <span className="code-line" data-active={isForwardActive ? "true" : "false"}>
            <span className="code-ln" aria-hidden="true">04</span>
            <span>
              {"  "}motor.<em className="tok-fn">forward</em>();
            </span>
          </span>

          <span className="code-line" data-active="false">
            <span className="code-ln" aria-hidden="true">05</span>
            <span>{"}"}</span>
          </span>
        </code>
      </pre>
    </div>
  );
}

export default function SensorLab({ copy, practice = false }) {
  const [guess, setGuess] = useState(50);
  const [trials, setTrials] = useState([]);
  const pendingGuess = useRef(null);
  const labRef = useRef(null);
  const headingRef = useRef(null);
  const viewportRef = useRef(null);
  const graphRef = useRef(null);
  const sliderId = useId();

  const [headingRevealed, setHeadingRevealed] = useState(() => {
    if (typeof window === "undefined") return true;
    return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  });

  useEffect(() => {
    if (headingRevealed) return undefined;
    const node = headingRef.current;
    if (!node) return undefined;

    function checkNear() {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120 && rect.bottom >= -120) {
        setHeadingRevealed(true);
        return true;
      }
      return false;
    }

    if (checkNear()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHeadingRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );
    observer.observe(node);

    function onScroll() {
      if (checkNear()) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [headingRevealed]);

  const handleFrame = useCallback((frame) => {
    viewportRef.current?.renderFrame(frame);
    graphRef.current?.update(frame);
    // A stopped frame can repeat during settling, resize or redraw.
    if (frame.status === "stopped" && pendingGuess.current !== null) {
      const prediction = pendingGuess.current;
      pendingGuess.current = null;
      const travel = Math.round(frame.travelledCm);
      const result = {
        guess: prediction,
        travel,
        obstacle: frame.obstacleCm,
        threshold: frame.thresholdCm,
        error: Math.abs(prediction - travel),
        seconds: frame.elapsedS.toFixed(2),
      };
      setTrials(previous => [
        { ...result, id: (previous[0]?.id ?? 0) + 1 },
        ...previous.slice(0, 2),
      ]);
    }
  }, []);

  const sim = useRobotSimulation({
    containerRef: labRef,
    onFrame: handleFrame,
  });

  const [firstGroup, secondGroup] = copy.titleLines;
  const prediction = Math.min(guess, sim.obstacleCm);
  const sliderPct = ((sim.thresholdCm - 10) / (80 - 10)) * 100;

  function handlePrimaryAction() {
    if (sim.status === "running") {
      sim.pause();
    } else if (sim.status === "paused") {
      sim.resume();
    } else {
      if (practice) pendingGuess.current = prediction;
      sim.run();
    }
  }

  const primaryLabel =
    sim.status === "running"
      ? copy.actions.pause
      : sim.status === "paused"
        ? copy.actions.resume
        : sim.status === "stopped"
          ? copy.actions.replay
          : copy.actions.run;

  const matchedThreshold = sim.finalDistanceCm !== null && sim.finalDistanceCm === sim.thresholdCm;
  const resultText =
    sim.status === "stopped" && sim.finalDistanceCm !== null
      ? formatTemplate(
          matchedThreshold ? copy.resultMatchTemplate : copy.resultFallbackTemplate,
          { distance: sim.finalDistanceCm, threshold: sim.thresholdCm }
        )
      : "";

  return (
    <div
      ref={labRef}
      className="sensor-lab-shell"
      id="sensor-lab"
      data-in-view={sim.isVisible ? "true" : "false"}
    >
      <div className="sensor-lab-intro">
        <div
          ref={headingRef}
          className="teaching-lab-heading"
          data-revealed={headingRevealed ? "true" : "false"}
        >
          <p className="teaching-kicker" aria-hidden="true">
            <span className="teaching-kicker-code">02</span>
            <span className="teaching-kicker-rule" />
            <span>{copy.kicker}</span>
          </p>

          <h3
            id="sensor-lab-heading"
            aria-label={copy.titleAria}
            className="teaching-scan-title"
          >
            <ScanText text={firstGroup} />
            <ScanText text={secondGroup} />
          </h3>

          <p className="teaching-lab-subtitle">{practice ? copy.log.instructions : copy.subtitle}</p>
        </div>

        <LiveCodeRule
          copy={copy}
          thresholdCm={sim.thresholdCm}
          status={sim.status}
          phase={sim.motionPhase}
        />

        <div
          role="status"
          aria-live="polite"
          className="experiment-result"
          data-visible={sim.status === "stopped" ? "true" : "false"}
        >
          {sim.status === "stopped" && sim.finalDistanceCm !== null && (
            <>
              <span className="experiment-result-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                  <circle className="result-ring" cx="12" cy="12" r="9.5" stroke="#FF6825" strokeWidth="1.6" />
                  <path
                    className="result-check"
                    pathLength="1"
                    d="M7.5 12.5 L10.6 15.5 L16.8 9"
                    stroke="#FFF4DB"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="experiment-result-copy">
                <p>{resultText}</p>
                <span>{copy.resultHint}</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="sensor-lab-rig">
        <SensorViewport
          ref={viewportRef}
          copy={copy.viewport}
          status={sim.status}
          phase={sim.motionPhase}
          thresholdCm={sim.thresholdCm}
          obstacleCm={sim.obstacleCm}
          minObstacleCm={sim.minObstacleCm}
          maxObstacleCm={sim.maxObstacleCm}
          isVisible={sim.isVisible}
          onObstacleChange={sim.setObstacleCm}
          onRequestRedraw={sim.emitFrame}
        />

        <SensorGraph ref={graphRef} copy={copy.graph} thresholdCm={sim.thresholdCm} />

        {practice && (
          <label className="rover-prediction">
            {copy.log.prompt}
            <span aria-hidden="true">{prediction} cm</span>
            <input type="range" min="0" max={sim.obstacleCm} value={prediction}
              aria-valuetext={prediction + " cm"}
              disabled={sim.status === "running" || sim.status === "paused"}
              onChange={event => setGuess(Number(event.target.value))} />
          </label>
        )}

        <div className="sensor-instrument-bar">
          <div className="threshold-instrument">
            <div className="threshold-header">
              <label htmlFor={sliderId} className="threshold-label">
                {copy.thresholdLabel}
              </label>
              <output htmlFor={sliderId} className="threshold-value tabular-nums-mono">
                {sim.thresholdCm} cm
              </output>
            </div>

            <div className="threshold-slider-wrap" style={{ "--pct": `${sliderPct}%` }}>
              <div className="threshold-track-fill" aria-hidden="true" />
              <input
                id={sliderId}
                type="range"
                min={10}
                max={80}
                step={5}
                value={sim.thresholdCm}
                aria-valuetext={`${sim.thresholdCm} cm`}
                onChange={(e) => sim.setThresholdCm(Number(e.target.value))}
                className="threshold-range-input"
              />
              <div className="threshold-ticks" aria-hidden="true">
                {THRESHOLD_TICKS.map((val) => {
                  const isMajor = val === 10 || val === 25 || val === 40 || val === 60 || val === 80;
                  return (
                    <span
                      key={val}
                      className="threshold-tick"
                      data-major={isMajor ? "true" : "false"}
                      data-active={val <= sim.thresholdCm ? "true" : "false"}
                    >
                      <i />
                      {isMajor && <b>{val}</b>}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="sensor-actions">
            <MagneticButton
              strength={8}
              className="lab-primary-btn"
              data-mode={sim.status}
              onClick={handlePrimaryAction}
            >
              <span className="lab-btn-brackets" aria-hidden="true" />
              <span className="lab-btn-icon" aria-hidden="true">
                {sim.status === "running" ? (
                  <Pause size={16} />
                ) : sim.status === "stopped" ? (
                  <RotateCcw size={16} className="lab-replay-icon" />
                ) : (
                  <Play size={16} className="lab-play-icon" />
                )}
              </span>
              <ActionLabel>{primaryLabel}</ActionLabel>
            </MagneticButton>

            <button
              type="button"
              className="lab-reset-btn"
              onClick={() => {
                pendingGuess.current = null;
                setGuess(50);
                sim.reset();
              }}
              title={copy.actions.resetTitle}
              aria-label={copy.actions.resetAria}
            >
              <ResetRewindIcon />
              <ActionLabel>{copy.actions.reset}</ActionLabel>
            </button>
          </div>
        </div>
      </div>
      {practice && (
        <TrialLog trials={trials} copy={copy.log} onClear={() => setTrials([])} />
      )}
    </div>
  );
}
