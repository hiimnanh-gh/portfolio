import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import ActionLabel from "@/shared/ui/ActionLabel";
import ScanText from "@/shared/motion/ScanText";
import SensorGraph from "./SensorGraph";
import SensorViewport from "./SensorViewport";
import { MagneticButton, ResetRewindIcon } from "@/features/projects/ProjectInteractions";
import { useRobotSimulation } from "./useRobotSimulation";

const THRESHOLD_TICKS = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80];

function splitTitleGroups(vi) {
  return vi ? ["Robot dừng", "ở đâu?"] : ["Where will", "it stop?"];
}

function LiveCodeRule({ vi, thresholdCm, status, phase }) {
  const isForwardActive =
    status === "running" && (phase === "accelerating" || phase === "cruising");
  const isStopActive =
    status === "stopped" || (status === "running" && phase === "approaching");
  const isConditionCheck = status === "running" || status === "stopped";

  const branchStatusText =
    status === "stopped"
      ? vi ? "Đã kích hoạt motor.stop()" : "motor.stop() executed"
      : status === "paused"
        ? vi ? "Tạm dừng vòng lặp" : "Loop paused"
        : isStopActive
          ? vi ? "Đang phanh đến ngưỡng" : "Braking to threshold"
          : isForwardActive
            ? vi ? "Đang chạy motor.forward()" : "motor.forward() active"
            : vi ? "Chờ chạy mô phỏng" : "Standby";

  return (
    <div className="code-rule-panel" data-status={status} data-phase={phase}>
      <div className="code-rule-header">
        <span className="code-rule-label">
          {vi ? "Quy tắc điều khiển (giả mã trực quan)" : "Control rule (educational pseudocode)"}
        </span>
        <span className="code-rule-state">{branchStatusText}</span>
      </div>

      <pre className="code-rule-body tabular-nums-mono" aria-label={vi ? "Đoạn mã điều kiện dừng của robot" : "Robot stopping condition code"}>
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

export default function SensorLab({ vi }) {
  const labRef = useRef(null);
  const headingRef = useRef(null);
  const viewportRef = useRef(null);
  const graphRef = useRef(null);
  const sliderId = useId();

  const [headingRevealed, setHeadingRevealed] = useState(() => {
    if (typeof window === "undefined") return true;
    return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  });

  // Trigger laser-scan entrance naturally and reliably even during fast scrolling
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
  }, []);

  const sim = useRobotSimulation({
    containerRef: labRef,
    onFrame: handleFrame,
  });

  const [firstGroup, secondGroup] = splitTitleGroups(vi);
  const sliderPct = ((sim.thresholdCm - 10) / (80 - 10)) * 100;

  function handlePrimaryAction() {
    if (sim.status === "running") {
      sim.pause();
    } else if (sim.status === "paused") {
      sim.resume();
    } else {
      sim.run();
    }
  }

  const primaryLabel =
    sim.status === "running"
      ? vi ? "Tạm dừng" : "Pause"
      : sim.status === "paused"
        ? vi ? "Tiếp tục" : "Resume"
        : sim.status === "stopped"
          ? vi ? "Thử lại" : "Replay"
          : vi ? "Chạy thử" : "Run simulation";

  const matchedThreshold = sim.finalDistanceCm !== null && sim.finalDistanceCm === sim.thresholdCm;
  const resultText =
    sim.status === "stopped" && sim.finalDistanceCm !== null
      ? vi
        ? matchedThreshold
          ? `Robot đã dừng cách vật cản ${sim.finalDistanceCm} cm, đúng với ngưỡng bạn đặt.`
          : `Robot đã dừng cách vật cản ${sim.finalDistanceCm} cm (ngưỡng đặt: ${sim.thresholdCm} cm).`
        : matchedThreshold
          ? `The robot stopped ${sim.finalDistanceCm} cm from the obstacle, matching your selected threshold.`
          : `The robot stopped ${sim.finalDistanceCm} cm from the obstacle (selected threshold: ${sim.thresholdCm} cm).`
      : "";

  return (
    <div
      ref={labRef}
      className="sensor-lab-shell"
      id="sensor-lab"
      data-in-view={sim.isVisible ? "true" : "false"}
    >
      {/* Left Narrative & Control Rail on Desktop / Top Header on Mobile */}
      <div className="sensor-lab-intro">
        <div
          ref={headingRef}
          className="teaching-lab-heading"
          data-revealed={headingRevealed ? "true" : "false"}
        >
          <p className="teaching-kicker" aria-hidden="true">
            <span className="teaching-kicker-code">02</span>
            <span className="teaching-kicker-rule" />
            <span>{vi ? "Phòng thí nghiệm cảm biến" : "Interactive sensor lab"}</span>
          </p>

          <h3
            id="sensor-lab-heading"
            aria-label={vi ? "Robot dừng ở đâu?" : "Where will it stop?"}
            className="teaching-scan-title"
          >
            <ScanText text={firstGroup} />
            <ScanText text={secondGroup} />
          </h3>

          <p className="teaching-lab-subtitle">
            {vi
              ? "Chọn ngưỡng cảm biến, chạy thử rồi so sánh khoảng cách còn lại với dự đoán của bạn."
              : "Set the sensor threshold, start the rover and compare the remaining distance with your prediction."}
          </p>
        </div>

        {/* Live Programming Rule */}
        <LiveCodeRule
          vi={vi}
          thresholdCm={sim.thresholdCm}
          status={sim.status}
          phase={sim.motionPhase}
        />

        {/* Experiment Result Confirmation (announces final result only) */}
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
                <span>
                  {vi
                    ? "Hãy thử đổi ngưỡng dừng hoặc kéo vật cản để kiểm chứng lần nữa."
                    : "Try changing the stop threshold or dragging the barrier to test again."}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right Interactive Engineering Test Chamber, Telemetry Graph & Instrument Controls */}
      <div className="sensor-lab-rig">
        <SensorViewport
          ref={viewportRef}
          vi={vi}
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

        <SensorGraph ref={graphRef} vi={vi} thresholdCm={sim.thresholdCm} />

        {/* Precision Threshold Slider & Action Controls */}
        <div className="sensor-instrument-bar">
          <div className="threshold-instrument">
            <div className="threshold-header">
              <label htmlFor={sliderId} className="threshold-label">
                {vi ? "Ngưỡng dừng" : "Stop threshold"}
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
              onClick={sim.reset}
              title={vi ? "Đặt lại về mặc định (25 cm)" : "Reset to default (25 cm)"}
              aria-label={vi ? "Đặt lại mô phỏng" : "Reset simulation"}
            >
              <ResetRewindIcon />
              <ActionLabel>{vi ? "Đặt lại" : "Reset"}</ActionLabel>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
