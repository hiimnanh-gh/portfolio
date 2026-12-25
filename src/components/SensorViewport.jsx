import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import RoboticsRover from "./RoboticsRover";
import {
  ROVER_SENSOR_ORIGIN_X,
  ROVER_VIEWBOX_WIDTH,
  ROVER_WHEEL_RADIUS,
} from "../hooks/useRobotSimulation";

const BARRIER_WIDTH_PX = 20;

const SensorViewport = forwardRef(function SensorViewport(
  {
    vi,
    status,
    phase,
    thresholdCm,
    obstacleCm,
    minObstacleCm,
    maxObstacleCm,
    isVisible,
    onObstacleChange,
    onRequestRedraw,
  },
  ref
) {
  const trackRef = useRef(null);
  const roverWrapRef = useRef(null);
  const roverBodyRef = useRef(null);
  const wheelRefs = useRef([]);
  const beamBoxRef = useRef(null);
  const dimLineRef = useRef(null);
  const dimBadgeRef = useRef(null);
  const thresholdLineRef = useRef(null);
  const barrierRef = useRef(null);
  const distanceHudRef = useRef(null);
  const timeHudRef = useRef(null);
  const stageRef = useRef(null);

  // Cached layout geometry from ResizeObserver (zero forced layout inside rAF)
  const metricsRef = useRef({
    trackWidth: 460,
    roverWidth: 148,
    roverHeight: 68,
  });

  const dragRef = useRef({
    active: false,
    pointerId: null,
    isTouch: false,
    touchAxis: null,
    startX: 0,
    startY: 0,
    startObstacleCm: obstacleCm,
  });

  useEffect(() => {
    const track = trackRef.current;
    const rover = roverWrapRef.current;
    if (!track || !rover) return undefined;

    function measure() {
      const trackWidth = Math.max(220, track.clientWidth);
      const roverWidth = Math.max(88, rover.offsetWidth);
      const roverHeight = Math.max(40, rover.offsetHeight);
      metricsRef.current = { trackWidth, roverWidth, roverHeight };
      stageRef.current?.style.setProperty("--rover-w", `${roverWidth}px`);
      onRequestRedraw?.();
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(rover);
    return () => ro.disconnect();
  }, [onRequestRedraw]);

  useImperativeHandle(ref, () => ({
    renderFrame(frame) {
      const { trackWidth, roverWidth } = metricsRef.current;
      // Exact 100 cm runway span between rover front bumper at start and max barrier face
      const usableSpanPx = Math.max(80, trackWidth - roverWidth - BARRIER_WIDTH_PX);
      const pxPerCm = usableSpanPx / 100;

      const roverX = frame.travelledCm * pxPerCm;
      const barrierFaceX = roverWidth + frame.obstacleCm * pxPerCm;
      const thresholdX = barrierFaceX - frame.thresholdCm * pxPerCm;

      // Exact sensor nose X position in track coordinates
      const sensorNoseX = roverX + roverWidth * (ROVER_SENSOR_ORIGIN_X / ROVER_VIEWBOX_WIDTH);
      const beamWidth = Math.max(0, barrierFaceX - sensorNoseX);

      // Move rover container with GPU translate3d
      if (roverWrapRef.current) {
        roverWrapRef.current.style.transform = `translate3d(${roverX.toFixed(2)}px, 0, 0)`;
      }

      // Apply subtle pitch response to chassis body only (wheels remain grounded)
      if (roverBodyRef.current) {
        roverBodyRef.current.style.transform =
          Math.abs(frame.pitchDeg) > 0.02
            ? `rotate(${frame.pitchDeg.toFixed(2)}deg)`
            : "";
      }

      // Exact physically coherent wheel rotation: radians = travelledPx / renderedWheelRadiusPx
      const renderedWheelRadiusPx = roverWidth * (ROVER_WHEEL_RADIUS / ROVER_VIEWBOX_WIDTH);
      const wheelRad = renderedWheelRadiusPx > 0 ? roverX / renderedWheelRadiusPx : 0;
      const wheelTransform = `rotate(${wheelRad.toFixed(4)}rad)`;
      for (let i = 0; i < wheelRefs.current.length; i += 1) {
        const wNode = wheelRefs.current[i];
        if (wNode) wNode.style.transform = wheelTransform;
      }

      // Position interactive obstacle barrier face
      if (barrierRef.current) {
        barrierRef.current.style.transform = `translate3d(${barrierFaceX.toFixed(2)}px, 0, 0)`;
      }

      // Position threshold marker relative to obstacle face
      if (thresholdLineRef.current) {
        thresholdLineRef.current.style.transform = `translate3d(${thresholdX.toFixed(2)}px, 0, 0)`;
      }

      // Position sensor cone & wave beam directly between sensor nose and obstacle face
      if (beamBoxRef.current) {
        beamBoxRef.current.style.transform = `translate3d(${sensorNoseX.toFixed(2)}px, 0, 0)`;
        beamBoxRef.current.style.width = `${beamWidth.toFixed(1)}px`;
      }

      // Live measurement dimension line & floating distance badge
      if (dimLineRef.current) {
        dimLineRef.current.style.transform = `translate3d(${sensorNoseX.toFixed(2)}px, 0, 0)`;
        dimLineRef.current.style.width = `${beamWidth.toFixed(1)}px`;
      }

      const distLabel = `${Math.round(frame.distanceCm)} cm`;
      if (dimBadgeRef.current && dimBadgeRef.current.textContent !== distLabel) {
        dimBadgeRef.current.textContent = distLabel;
      }
      if (distanceHudRef.current && distanceHudRef.current.textContent !== distLabel) {
        distanceHudRef.current.textContent = distLabel;
      }
      if (timeHudRef.current) {
        const tText = `${frame.elapsedS.toFixed(2)}s`;
        if (timeHudRef.current.textContent !== tText) {
          timeHudRef.current.textContent = tText;
        }
      }
    },
  }));

  const canDragBarrier = status === "idle" || status === "stopped";

  function handleBarrierPointerDown(event) {
    if (!canDragBarrier) return;
    const isTouch = event.pointerType === "touch";
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      isTouch,
      touchAxis: null,
      startX: event.clientX,
      startY: event.clientY,
      startObstacleCm: obstacleCm,
    };
    if (!isTouch) {
      event.currentTarget.setPointerCapture(event.pointerId);
      stageRef.current?.setAttribute("data-dragging-barrier", "true");
    }
  }

  function handleBarrierPointerMove(event) {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    // Never block vertical touch scrolling
    if (drag.isTouch) {
      if (!drag.touchAxis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        drag.touchAxis = Math.abs(dx) > Math.abs(dy) * 1.3 ? "x" : "y";
        if (drag.touchAxis === "x") {
          event.currentTarget.setPointerCapture(event.pointerId);
          stageRef.current?.setAttribute("data-dragging-barrier", "true");
        }
      }
      if (drag.touchAxis !== "x") return;
    }

    const { trackWidth, roverWidth } = metricsRef.current;
    const usableSpanPx = Math.max(80, trackWidth - roverWidth - BARRIER_WIDTH_PX);
    const deltaCm = (dx / usableSpanPx) * 100;
    onObstacleChange?.(drag.startObstacleCm + deltaCm);
  }

  function handleBarrierPointerEnd(event) {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    drag.active = false;
    drag.pointerId = null;
    drag.touchAxis = null;
    stageRef.current?.removeAttribute("data-dragging-barrier");
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleBarrierKeyDown(event) {
    if (!canDragBarrier) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      onObstacleChange?.(obstacleCm - 5);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      onObstacleChange?.(obstacleCm + 5);
    } else if (event.key === "Home") {
      event.preventDefault();
      onObstacleChange?.(minObstacleCm);
    } else if (event.key === "End") {
      event.preventDefault();
      onObstacleChange?.(maxObstacleCm);
    }
  }

  const stateBadgeText =
    status === "stopped"
      ? vi ? "ĐÃ DỪNG" : "STOPPED"
      : status === "paused"
        ? vi ? "TẠM DỪNG" : "PAUSED"
        : phase === "approaching"
          ? vi ? "ĐANG PHANH" : "BRAKING"
          : status === "running"
            ? vi ? "ĐANG CHẠY" : "RUNNING"
            : vi ? "SẴN SÀNG" : "READY";

  const scaleMarks = [100, 75, 50, 25, 0];

  return (
    <div
      ref={stageRef}
      className="chamber-viewport"
      data-status={status}
      data-phase={phase}
      data-in-view={isVisible ? "true" : "false"}
    >
      {/* Registration corner brackets */}
      <div className="chamber-corners" aria-hidden="true">
        <i /><i /><i /><i />
      </div>

      {/* Top Engineering Telemetry Bar */}
      <div className="chamber-hud">
        <div className="chamber-status-group">
          <span className="chamber-status-pill" data-status={status} data-phase={phase}>
            <span className="chamber-status-dot" aria-hidden="true" />
            {stateBadgeText}
          </span>
          <span className="chamber-sensor-name">
            {vi ? "CẢM BIẾN KHOẢNG CÁCH" : "DISTANCE SENSOR"}
          </span>
        </div>

        <div className="chamber-readout-group">
          <span ref={timeHudRef} className="chamber-time tabular-nums-mono">0.00s</span>
          <span ref={distanceHudRef} className="chamber-distance tabular-nums-mono">
            {obstacleCm} cm
          </span>
        </div>
      </div>

      {/* Test Chamber Runway */}
      <div className="chamber-stage" ref={trackRef}>
        {/* Perspective floor horizon plane */}
        <div className="chamber-floor-plane" aria-hidden="true" />

        {/* Live measurement dimension line between rover nose and barrier */}
        <div ref={dimLineRef} className="chamber-dim-line" aria-hidden="true">
          <span className="chamber-dim-cap chamber-dim-cap-l" />
          <span className="chamber-dim-bar" />
          <span ref={dimBadgeRef} className="chamber-dim-badge tabular-nums-mono">
            {obstacleCm} cm
          </span>
          <span className="chamber-dim-cap chamber-dim-cap-r" />
        </div>

        {/* Dynamic ultrasonic / ToF detection cone & animated pulses */}
        <div ref={beamBoxRef} className="chamber-sensor-beam" aria-hidden="true">
          <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="chamber-beam-svg">
            <defs>
              <linearGradient id="sensor-cone-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FF6825" stopOpacity="0.34" />
                <stop offset="70%" stopColor="#FF7736" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#6BD3FF" stopOpacity="0.22" />
              </linearGradient>
            </defs>
            <polygon points="0,30 200,7 200,53" fill="url(#sensor-cone-grad)" />
            <line x1="0" y1="30" x2="200" y2="30" stroke="#FF7736" strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="1" />
            {/* Outgoing wave arcs */}
            <path className="beam-wave beam-wave-1" d="M18 20 Q28 30 18 40" />
            <path className="beam-wave beam-wave-2" d="M18 17 Q30 30 18 43" />
            <path className="beam-wave beam-wave-3" d="M18 14 Q32 30 18 46" />
            {/* Reflected echo near obstacle face */}
            <path className="beam-echo" d="M192 16 Q180 30 192 44" />
          </svg>
        </div>

        {/* Connected Threshold Marker Line */}
        <div ref={thresholdLineRef} className="chamber-threshold-marker" aria-hidden="true">
          <span className="chamber-threshold-tag tabular-nums-mono">
            {vi ? "NGƯỠNG" : "STOP"} {thresholdCm}
          </span>
          <span className="chamber-threshold-rule" />
          <span className="chamber-threshold-lock" />
        </div>

        {/* 6-Wheel Educational Robotics Rover */}
        <div ref={roverWrapRef} className="chamber-rover-wrap">
          <RoboticsRover
            wheelRefs={wheelRefs}
            bodyRef={roverBodyRef}
            status={status}
            phase={phase}
          />
        </div>

        {/* Interactive Industrial Test Barrier */}
        <div
          ref={barrierRef}
          role="slider"
          tabIndex={canDragBarrier ? 0 : -1}
          aria-disabled={!canDragBarrier}
          aria-label={vi ? "Vị trí vật cản thử nghiệm (kéo ngang hoặc dùng phím mũi tên)" : "Test barrier position (drag horizontally or use arrow keys)"}
          aria-valuemin={minObstacleCm}
          aria-valuemax={maxObstacleCm}
          aria-valuenow={obstacleCm}
          aria-valuetext={`${obstacleCm} cm`}
          onPointerDown={handleBarrierPointerDown}
          onPointerMove={handleBarrierPointerMove}
          onPointerUp={handleBarrierPointerEnd}
          onPointerCancel={handleBarrierPointerEnd}
          onKeyDown={handleBarrierKeyDown}
          className="chamber-barrier"
          data-interactive={canDragBarrier ? "true" : "false"}
          title={
            canDragBarrier
              ? vi ? "Kéo ngang để đổi khoảng cách vật cản" : "Drag horizontally to reposition barrier"
              : undefined
          }
        >
          <span className="chamber-barrier-reflector" aria-hidden="true" />
          <span className="chamber-barrier-body" aria-hidden="true" />
          <span className="chamber-barrier-base" aria-hidden="true" />
          <span className="chamber-barrier-grip" aria-hidden="true" />
        </div>
      </div>

      {/* Calibrated Horizontal Distance Ruler */}
      <div className="chamber-ruler" aria-hidden="true">
        <div className="chamber-ruler-ticks" />
        <div className="chamber-ruler-labels tabular-nums-mono">
          <span>{vi ? "XUẤT PHÁT" : "START"}</span>
          <div className="chamber-ruler-numbers">
            {scaleMarks.map((cm) => (
              <span key={cm}>{cm === 0 ? "0 cm" : cm}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

export default SensorViewport;
