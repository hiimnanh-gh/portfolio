export const robotics = {
  kicker: "Educational simulation example",
  titleLines: ["Where will", "it stop?"],
  titleAria: "Where will it stop?",
  subtitle:
    "Set the sensor threshold, start the rover simulation and compare the remaining distance with your prediction.",
  codeRuleHeader: "Control rule (educational pseudocode)",
  codeRuleAria: "Simulated robot stopping condition code",
  branchStatus: {
    stopped: "motor.stop() executed",
    paused: "Loop paused",
    braking: "Braking to threshold",
    forward: "motor.forward() active",
    standby: "Standby",
  },
  actions: {
    run: "Run simulation",
    pause: "Pause",
    resume: "Resume",
    replay: "Replay",
    reset: "Reset",
    resetTitle: "Reset to default (25 cm)",
    resetAria: "Reset simulation",
  },
  thresholdLabel: "Stop threshold",
  resultMatchTemplate:
    "The simulated robot stopped {distance} cm from the obstacle, matching your selected threshold.",
  resultFallbackTemplate:
    "The simulated robot stopped {distance} cm from the obstacle (selected threshold: {threshold} cm).",
  resultHint: "Try changing the stop threshold or dragging the barrier to test again.",
  viewport: {
    states: {
      stopped: "STOPPED",
      paused: "PAUSED",
      braking: "BRAKING",
      running: "RUNNING",
      ready: "READY",
    },
    sensorName: "DISTANCE SENSOR SIMULATION",
    thresholdPrefix: "STOP",
    startLabel: "START",
    barrierAria: "Test barrier position (drag horizontally or use arrow keys)",
    barrierTitle: "Drag horizontally to reposition barrier",
  },
  graph: {
    title: "Distance vs. time telemetry",
    elapsedAxis: "Elapsed time (t)",
    ariaTemplate:
      "Simulated distance sensor telemetry graph with {threshold} cm stop threshold",
  },
};
