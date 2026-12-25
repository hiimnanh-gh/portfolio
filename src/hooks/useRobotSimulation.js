import { useCallback, useEffect, useRef, useState } from "react";

// Shared rover geometry constants for exact no-slip wheel rotation & sensor emitter alignment
export const ROVER_VIEWBOX_WIDTH = 188;
export const ROVER_VIEWBOX_HEIGHT = 86;
export const ROVER_WHEEL_RADIUS = 14.2;
export const ROVER_SENSOR_ORIGIN_X = 179;
export const ROVER_SENSOR_ORIGIN_Y = 33;

// Kinematic constants (centimeters & seconds) — deterministic, zero overshoot
const DEFAULT_LIMIT_CM = 25;
const DEFAULT_OBSTACLE_CM = 100;
const MIN_OBSTACLE_CM = 45;
const MAX_OBSTACLE_CM = 100;
const MIN_CLEARANCE_CM = 10;

const MAX_SPEED_CM_S = 46;     // Cruising speed
const ACCEL_CM_S2 = 52;        // Smooth launch acceleration
const BRAKE_CM_S2 = 44;        // Controlled braking deceleration
const SETTLE_DURATION_S = 0.34; // Brief suspension settle after wheels stop
const TRACE_SAMPLE_INTERVAL_S = 0.04;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Computes analytical trapezoidal / triangular motion profile from 0 to targetTravelCm.
 * Guarantees exact stop at targetTravelCm with smooth acceleration, cruise, and braking.
 */
function buildMotionProfile(targetTravelCm) {
  const D = Math.max(0, targetTravelCm);
  if (D <= 0.001) {
    return { D: 0, vPeak: 0, tAccel: 0, dAccel: 0, tCruise: 0, dCruise: 0, tBrake: 0, dBrake: 0, tTotal: 0 };
  }
  const vTri = Math.sqrt((2 * D * ACCEL_CM_S2 * BRAKE_CM_S2) / (ACCEL_CM_S2 + BRAKE_CM_S2));
  const vPeak = Math.min(MAX_SPEED_CM_S, vTri);
  const tAccel = vPeak / ACCEL_CM_S2;
  const dAccel = 0.5 * ACCEL_CM_S2 * tAccel * tAccel;
  const tBrake = vPeak / BRAKE_CM_S2;
  const dBrake = 0.5 * BRAKE_CM_S2 * tBrake * tBrake;
  const dCruise = Math.max(0, D - dAccel - dBrake);
  const tCruise = vPeak > 0 ? dCruise / vPeak : 0;
  const tTotal = tAccel + tCruise + tBrake;

  return { D, vPeak, tAccel, dAccel, tCruise, dCruise, tBrake, dBrake, tTotal };
}

/**
 * Evaluates kinematic state at elapsed simulation time t (seconds).
 */
function evaluateProfile(profile, t) {
  const { D, vPeak, tAccel, dAccel, tCruise, tTotal } = profile;
  if (D <= 0.001 || t >= tTotal) {
    return {
      travelledCm: D,
      speedCmS: 0,
      accelCmS2: 0,
      phase: "stopped",
      pitchDeg: 0,
    };
  }
  if (t <= 0) {
    return {
      travelledCm: 0,
      speedCmS: 0,
      accelCmS2: 0,
      phase: "idle",
      pitchDeg: 0,
    };
  }
  if (t < tAccel) {
    const x = 0.5 * ACCEL_CM_S2 * t * t;
    const v = ACCEL_CM_S2 * t;
    // Slight rearward squat on acceleration
    const ramp = Math.sin((t / Math.max(0.01, tAccel)) * Math.PI);
    return {
      travelledCm: x,
      speedCmS: v,
      accelCmS2: ACCEL_CM_S2,
      phase: "accelerating",
      pitchDeg: -2.1 * ramp,
    };
  }
  if (t < tAccel + tCruise) {
    const dtCruise = t - tAccel;
    return {
      travelledCm: dAccel + vPeak * dtCruise,
      speedCmS: vPeak,
      accelCmS2: 0,
      phase: "cruising",
      pitchDeg: -0.35,
    };
  }
  // Braking / approaching threshold
  const remainingT = Math.max(0, tTotal - t);
  const x = D - 0.5 * BRAKE_CM_S2 * remainingT * remainingT;
  const v = BRAKE_CM_S2 * remainingT;
  const brakeRatio = vPeak > 0 ? v / vPeak : 0;
  return {
    travelledCm: clamp(x, 0, D),
    speedCmS: v,
    accelCmS2: -BRAKE_CM_S2,
    phase: "approaching",
    // Subtle forward nose dip during deceleration
    pitchDeg: 2.6 * Math.sin(brakeRatio * Math.PI * 0.85),
  };
}

/**
 * Deterministic physics simulation hook for the interactive distance-sensor rover.
 * Zero React setState per animation frame — drives visual DOM/SVG elements via onFrame callback.
 */
export function useRobotSimulation({ containerRef, onFrame }) {
  const [thresholdCm, setThresholdCmState] = useState(DEFAULT_LIMIT_CM);
  const [obstacleCm, setObstacleCmState] = useState(DEFAULT_OBSTACLE_CM);
  const [status, setStatus] = useState("idle"); // "idle" | "running" | "paused" | "stopped"
  const [motionPhase, setMotionPhase] = useState("idle"); // "idle" | "accelerating" | "cruising" | "approaching" | "stopped"
  const [finalDistanceCm, setFinalDistanceCm] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const onFrameRef = useRef(onFrame);
  useEffect(() => {
    onFrameRef.current = onFrame;
  }, [onFrame]);

  const simRef = useRef({
    status: "idle",
    phase: "idle",
    thresholdCm: DEFAULT_LIMIT_CM,
    obstacleCm: DEFAULT_OBSTACLE_CM,
    profile: buildMotionProfile(DEFAULT_OBSTACLE_CM - DEFAULT_LIMIT_CM),
    elapsedS: 0,
    settleS: 0,
    travelledCm: 0,
    distanceCm: DEFAULT_OBSTACLE_CM,
    speedCmS: 0,
    pitchDeg: 0,
    trace: [{ t: 0, distanceCm: DEFAULT_OBSTACLE_CM }],
    lastSampleT: 0,
    rafId: 0,
    lastNow: 0,
    inViewport: false,
    docHidden: typeof document !== "undefined" ? document.hidden : false,
  });

  const emitFrame = useCallback(() => {
    const s = simRef.current;
    onFrameRef.current?.({
      status: s.status,
      phase: s.phase,
      thresholdCm: s.thresholdCm,
      obstacleCm: s.obstacleCm,
      travelledCm: s.travelledCm,
      distanceCm: s.distanceCm,
      speedCmS: s.speedCmS,
      pitchDeg: s.pitchDeg,
      elapsedS: s.elapsedS,
      tTotal: s.profile.tTotal,
      trace: s.trace,
    });
  }, []);

  const stopLoop = useCallback(() => {
    const s = simRef.current;
    if (s.rafId) {
      cancelAnimationFrame(s.rafId);
      s.rafId = 0;
    }
    s.lastNow = 0;
  }, []);

  const stepRef = useRef(null);

  const startLoop = useCallback(() => {
    const s = simRef.current;
    if (s.rafId || !s.inViewport || s.docHidden) return;
    if (s.status !== "running" && !(s.status === "stopped" && s.settleS < SETTLE_DURATION_S)) {
      return;
    }
    s.lastNow = 0;
    s.rafId = requestAnimationFrame((now) => stepRef.current?.(now));
  }, []);

  useEffect(() => {
    stepRef.current = function tick(now) {
      const s = simRef.current;
      s.rafId = 0;
      if (!s.inViewport || s.docHidden) {
        s.lastNow = 0;
        return;
      }

      const dt = s.lastNow ? clamp((now - s.lastNow) / 1000, 0.001, 0.05) : 1 / 60;
      s.lastNow = now;

      if (s.status === "running") {
        s.elapsedS = Math.min(s.profile.tTotal, s.elapsedS + dt);
        const evalState = evaluateProfile(s.profile, s.elapsedS);
        s.travelledCm = evalState.travelledCm;
        s.distanceCm = Math.max(s.thresholdCm, s.obstacleCm - evalState.travelledCm);
        s.speedCmS = evalState.speedCmS;
        s.pitchDeg = evalState.pitchDeg;

        if (s.elapsedS - s.lastSampleT >= TRACE_SAMPLE_INTERVAL_S) {
          s.trace.push({ t: s.elapsedS, distanceCm: s.distanceCm });
          s.lastSampleT = s.elapsedS;
        }

        if (evalState.phase !== s.phase) {
          s.phase = evalState.phase;
          setMotionPhase(evalState.phase);
        }

        if (s.elapsedS >= s.profile.tTotal) {
          // Exact deterministic stop at threshold
          s.travelledCm = s.profile.D;
          s.distanceCm = s.obstacleCm - s.profile.D;
          s.speedCmS = 0;
          s.status = "stopped";
          s.phase = "stopped";
          s.settleS = 0;
          const lastPt = s.trace[s.trace.length - 1];
          if (!lastPt || Math.abs(lastPt.t - s.elapsedS) > 0.005 || Math.abs(lastPt.distanceCm - s.distanceCm) > 0.05) {
            s.trace.push({ t: s.elapsedS, distanceCm: s.distanceCm });
          }
          setStatus("stopped");
          setMotionPhase("stopped");
          setFinalDistanceCm(Math.round(s.distanceCm));
        }

        emitFrame();
        if (s.status === "running" || s.settleS < SETTLE_DURATION_S) {
          s.rafId = requestAnimationFrame((nextNow) => stepRef.current?.(nextNow));
        }
        return;
      }

      // Brief damped suspension settle after full stop (wheels stay 100% locked)
      if (s.status === "stopped" && s.settleS < SETTLE_DURATION_S) {
        s.settleS = Math.min(SETTLE_DURATION_S, s.settleS + dt);
        const u = s.settleS / SETTLE_DURATION_S;
        s.pitchDeg = 1.6 * Math.exp(-5.2 * u) * Math.cos(u * Math.PI * 2.2) * (1 - u);
        if (s.settleS >= SETTLE_DURATION_S) s.pitchDeg = 0;
        emitFrame();
        if (s.settleS < SETTLE_DURATION_S) {
          s.rafId = requestAnimationFrame((nextNow) => stepRef.current?.(nextNow));
        }
      }
    };
  }, [emitFrame]);

  // Observe viewport intersection and tab visibility for automatic suspension
  useEffect(() => {
    const node = containerRef?.current;
    if (!node || typeof window === "undefined") return undefined;

    function syncVisibility() {
      const s = simRef.current;
      s.docHidden = document.hidden;
      const active = s.inViewport && !s.docHidden;
      setIsVisible(active);
      if (active) {
        startLoop();
      } else {
        stopLoop();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        simRef.current.inViewport = entry.isIntersecting;
        syncVisibility();
      },
      { threshold: 0, rootMargin: "40px 0px 40px 0px" }
    );
    observer.observe(node);

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 40 && rect.bottom >= -40) {
      simRef.current.inViewport = true;
      syncVisibility();
    }

    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [containerRef, startLoop, stopLoop]);

  // Initial paint on mount
  useEffect(() => {
    emitFrame();
  }, [emitFrame]);

  const setThresholdCm = useCallback(
    (rawValue) => {
      const nextLimit = clamp(Math.round(rawValue / 5) * 5, 10, 80);
      stopLoop();
      const s = simRef.current;
      // Guarantee valid travel span if obstacle was previously pulled closer
      const nextObstacle = Math.max(s.obstacleCm, Math.min(MAX_OBSTACLE_CM, nextLimit + MIN_CLEARANCE_CM));
      s.thresholdCm = nextLimit;
      s.obstacleCm = nextObstacle;
      s.profile = buildMotionProfile(nextObstacle - nextLimit);
      s.status = "idle";
      s.phase = "idle";
      s.elapsedS = 0;
      s.settleS = SETTLE_DURATION_S;
      s.travelledCm = 0;
      s.distanceCm = nextObstacle;
      s.speedCmS = 0;
      s.pitchDeg = 0;
      s.trace = [{ t: 0, distanceCm: nextObstacle }];
      s.lastSampleT = 0;

      setThresholdCmState(nextLimit);
      setObstacleCmState(nextObstacle);
      setStatus("idle");
      setMotionPhase("idle");
      setFinalDistanceCm(null);
      emitFrame();
    },
    [emitFrame, stopLoop]
  );

  const setObstacleCm = useCallback(
    (rawValue) => {
      const s = simRef.current;
      if (s.status === "running" || s.status === "paused") return;
      const minAllowed = Math.max(MIN_OBSTACLE_CM, s.thresholdCm + MIN_CLEARANCE_CM);
      const nextObstacle = clamp(Math.round(rawValue), minAllowed, MAX_OBSTACLE_CM);
      if (nextObstacle === s.obstacleCm && s.status === "idle") return;

      stopLoop();
      s.obstacleCm = nextObstacle;
      s.profile = buildMotionProfile(nextObstacle - s.thresholdCm);
      s.status = "idle";
      s.phase = "idle";
      s.elapsedS = 0;
      s.settleS = SETTLE_DURATION_S;
      s.travelledCm = 0;
      s.distanceCm = nextObstacle;
      s.speedCmS = 0;
      s.pitchDeg = 0;
      s.trace = [{ t: 0, distanceCm: nextObstacle }];
      s.lastSampleT = 0;

      setObstacleCmState(nextObstacle);
      setStatus("idle");
      setMotionPhase("idle");
      setFinalDistanceCm(null);
      emitFrame();
    },
    [emitFrame, stopLoop]
  );

  const run = useCallback(() => {
    const s = simRef.current;
    if (s.status === "running") return;

    stopLoop();
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    s.profile = buildMotionProfile(s.obstacleCm - s.thresholdCm);
    s.elapsedS = 0;
    s.travelledCm = 0;
    s.distanceCm = s.obstacleCm;
    s.speedCmS = 0;
    s.pitchDeg = 0;
    s.lastSampleT = 0;

    if (reduced || s.profile.D <= 0.001) {
      // Build full authentic kinematic curve immediately for reduced-motion users
      const steps = 28;
      const trace = [];
      for (let i = 0; i <= steps; i += 1) {
        const t = (s.profile.tTotal * i) / steps;
        const evalState = evaluateProfile(s.profile, t);
        trace.push({ t, distanceCm: Math.max(s.thresholdCm, s.obstacleCm - evalState.travelledCm) });
      }
      s.elapsedS = s.profile.tTotal;
      s.travelledCm = s.profile.D;
      s.distanceCm = s.obstacleCm - s.profile.D;
      s.status = "stopped";
      s.phase = "stopped";
      s.settleS = SETTLE_DURATION_S;
      s.trace = trace;

      setStatus("stopped");
      setMotionPhase("stopped");
      setFinalDistanceCm(Math.round(s.distanceCm));
      emitFrame();
      return;
    }

    s.status = "running";
    s.phase = "accelerating";
    s.settleS = 0;
    s.trace = [{ t: 0, distanceCm: s.obstacleCm }];

    setStatus("running");
    setMotionPhase("accelerating");
    setFinalDistanceCm(null);
    emitFrame();
    startLoop();
  }, [emitFrame, startLoop, stopLoop]);

  const pause = useCallback(() => {
    const s = simRef.current;
    if (s.status !== "running") return;
    stopLoop();
    s.status = "paused";
    s.pitchDeg = 0;
    setStatus("paused");
    emitFrame();
  }, [emitFrame, stopLoop]);

  const resume = useCallback(() => {
    const s = simRef.current;
    if (s.status !== "paused") return;
    s.status = "running";
    setStatus("running");
    emitFrame();
    startLoop();
  }, [emitFrame, startLoop]);

  const reset = useCallback(() => {
    stopLoop();
    const s = simRef.current;
    s.thresholdCm = DEFAULT_LIMIT_CM;
    s.obstacleCm = DEFAULT_OBSTACLE_CM;
    s.profile = buildMotionProfile(DEFAULT_OBSTACLE_CM - DEFAULT_LIMIT_CM);
    s.status = "idle";
    s.phase = "idle";
    s.elapsedS = 0;
    s.settleS = SETTLE_DURATION_S;
    s.travelledCm = 0;
    s.distanceCm = DEFAULT_OBSTACLE_CM;
    s.speedCmS = 0;
    s.pitchDeg = 0;
    s.trace = [{ t: 0, distanceCm: DEFAULT_OBSTACLE_CM }];
    s.lastSampleT = 0;

    setThresholdCmState(DEFAULT_LIMIT_CM);
    setObstacleCmState(DEFAULT_OBSTACLE_CM);
    setStatus("idle");
    setMotionPhase("idle");
    setFinalDistanceCm(null);
    emitFrame();
  }, [emitFrame, stopLoop]);

  return {
    thresholdCm,
    obstacleCm,
    minObstacleCm: Math.max(MIN_OBSTACLE_CM, thresholdCm + MIN_CLEARANCE_CM),
    maxObstacleCm: MAX_OBSTACLE_CM,
    status,
    motionPhase,
    finalDistanceCm,
    isVisible,
    setThresholdCm,
    setObstacleCm,
    run,
    pause,
    resume,
    reset,
    emitFrame,
  };
}
