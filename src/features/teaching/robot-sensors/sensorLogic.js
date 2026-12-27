/**
 * Pure educational obstacle-avoidance robot sensor logic for Teaching Lab.
 * All sensor readings derive directly from simulated lane geometry (cm).
 * Zero DOM dependencies — independently testable in Node.
 */

export const LANE_LENGTH_CM = 120;
export const ROBOT_LENGTH_CM = 18;
export const MIN_THRESHOLD_CM = 10;
export const MAX_THRESHOLD_CM = 60;
export const MIN_OBSTACLE_CM = 42;
export const MAX_OBSTACLE_CM = 112;
export const CLEAR_PATH_OBSTACLE_CM = null;

export const SENSOR_SCENARIOS = [
  { id: "standard", thresholdCm: 28, obstacleCm: 88, speedCmS: 34 },
  { id: "close", thresholdCm: 15, obstacleCm: 74, speedCmS: 38 },
  { id: "clear", thresholdCm: 28, obstacleCm: null, speedCmS: 36 },
];

export function clampSensorValue(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function computeSensorDistance(robotFrontCm, obstacleCm) {
  if (obstacleCm === null || obstacleCm === undefined) {
    return Number(Math.max(0, LANE_LENGTH_CM - robotFrontCm).toFixed(1));
  }
  return Number(Math.max(0, obstacleCm - robotFrontCm).toFixed(1));
}

export function createSensorState(config = {}) {
  const thresholdCm = Math.round(
    clampSensorValue(config.thresholdCm, MIN_THRESHOLD_CM, MAX_THRESHOLD_CM, 28)
  );
  const hasObstacle = config.obstacleCm !== null;
  const obstacleCm = hasObstacle
    ? Math.round(
        clampSensorValue(
          config.obstacleCm,
          Math.max(MIN_OBSTACLE_CM, ROBOT_LENGTH_CM + 18),
          MAX_OBSTACLE_CM,
          88
        )
      )
    : null;
  const speedCmS = clampSensorValue(config.speedCmS, 18, 60, 34);
  const robotFrontCm = ROBOT_LENGTH_CM;
  const distanceCm = computeSensorDistance(robotFrontCm, obstacleCm);

  return {
    status: "idle", // "idle" | "running" | "paused" | "avoiding" | "turned" | "clear_end"
    robotFrontCm,
    headingDeg: 0, // 0 = right along lane, 90 = turned right to avoid obstacle
    obstacleCm,
    thresholdCm,
    speedCmS,
    distanceCm,
    obstacleDetected: false,
    activeBranch: "idle", // "idle" | "else" | "if_stop" | "if_turn"
    activeLine: 1,
    elapsedS: 0,
    steps: 0,
    feedbackKey: "ready",
  };
}

/**
 * Evaluates the exact teaching rule:
 *   01 if distance < threshold:
 *   02     stop()
 *   03     turn_right()
 *   04 else:
 *   05     move_forward()
 */
export function advanceSensorState(prev, dtSec = 0.2) {
  if (!prev || prev.status === "turned" || prev.status === "clear_end") {
    return prev;
  }

  const dt = clampSensorValue(dtSec, 0.01, 0.5, 0.2);
  const elapsedS = Number((prev.elapsedS + dt).toFixed(3));
  const steps = prev.steps + 1;

  // Phase 2: robot stopped inside threshold and is executing turn_right()
  if (prev.status === "avoiding") {
    const nextHeading = Math.min(90, prev.headingDeg + 210 * dt);
    const doneTurning = nextHeading >= 90;
    return {
      ...prev,
      status: doneTurning ? "turned" : "avoiding",
      headingDeg: Number(nextHeading.toFixed(1)),
      obstacleDetected: true,
      activeBranch: "if_turn",
      activeLine: 3,
      elapsedS,
      steps,
      feedbackKey: doneTurning ? "turnedRight" : "turningRight",
    };
  }

  // Evaluate sensor reading at current front position
  const currentDist = computeSensorDistance(prev.robotFrontCm, prev.obstacleCm);
  const obstaclePresent = prev.obstacleCm !== null;

  if (obstaclePresent && currentDist < prev.thresholdCm) {
    return {
      ...prev,
      status: "avoiding",
      distanceCm: currentDist,
      obstacleDetected: true,
      activeBranch: "if_stop",
      activeLine: 2,
      elapsedS,
      steps,
      feedbackKey: "detectedObstacle",
    };
  }

  // Else branch: move_forward()
  const proposedFront = prev.robotFrontCm + prev.speedCmS * dt;

  if (obstaclePresent) {
    const triggerFront = Math.max(ROBOT_LENGTH_CM, prev.obstacleCm - prev.thresholdCm + 0.2);
    if (proposedFront >= triggerFront) {
      const clampedFront = Number(Math.min(prev.obstacleCm - 1, triggerFront).toFixed(2));
      const nextDist = computeSensorDistance(clampedFront, prev.obstacleCm);
      return {
        ...prev,
        status: "avoiding",
        robotFrontCm: clampedFront,
        distanceCm: nextDist,
        obstacleDetected: true,
        activeBranch: "if_stop",
        activeLine: 2,
        elapsedS,
        steps,
        feedbackKey: "detectedObstacle",
      };
    }
  }

  // Clear path reaches lane end safely
  if (proposedFront >= LANE_LENGTH_CM - 4) {
    const endFront = LANE_LENGTH_CM - 4;
    return {
      ...prev,
      status: "clear_end",
      robotFrontCm: endFront,
      distanceCm: computeSensorDistance(endFront, prev.obstacleCm),
      obstacleDetected: false,
      activeBranch: "else",
      activeLine: 5,
      elapsedS,
      steps,
      feedbackKey: "clearComplete",
    };
  }

  const nextFront = Number(proposedFront.toFixed(2));
  return {
    ...prev,
    status: prev.status === "idle" ? "running" : prev.status,
    robotFrontCm: nextFront,
    distanceCm: computeSensorDistance(nextFront, prev.obstacleCm),
    obstacleDetected: false,
    activeBranch: "else",
    activeLine: 5,
    elapsedS,
    steps,
    feedbackKey: "movingForward",
  };
}

export function updateSensorThreshold(prev, nextThreshold) {
  return createSensorState({
    thresholdCm: nextThreshold,
    obstacleCm: prev.obstacleCm,
    speedCmS: prev.speedCmS,
  });
}

export function updateSensorObstacle(prev, nextObstacle) {
  return createSensorState({
    thresholdCm: prev.thresholdCm,
    obstacleCm: nextObstacle,
    speedCmS: prev.speedCmS,
  });
}
