/**
 * Pure, bounded block-based program executor for the Visual Programming Workspace.
 * Zero eval/Function, bounded steps, independently testable in Node.
 */

export const MAX_COMMANDS = 14;
export const MAX_EXECUTION_STEPS = 72;
export const MIN_REPEAT_COUNT = 1;
export const MAX_REPEAT_COUNT = 6;

// Cardinal directions: 0 = East, 1 = South, 2 = West, 3 = North
export const DIR_DELTAS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

export const VALID_COMMAND_TYPES = [
  "move",
  "turnLeft",
  "turnRight",
  "repeat",
  "ifWallTurnRight",
  "stop",
];

export const VALID_REPEAT_ACTIONS = ["move", "turnRight", "turnLeft"];

export const VISUAL_LEVELS = [
  {
    id: "level-1",
    code: "01",
    cols: 6,
    rows: 5,
    start: { x: 1, y: 2, dir: 0 },
    goal: { x: 4, y: 2 },
    walls: [
      [2, 1],
      [3, 1],
      [2, 3],
      [3, 3],
    ],
    starterProgram: [
      { id: "c1", type: "move" },
      { id: "c2", type: "move" },
    ],
    suggestedProgram: [
      { id: "s1", type: "repeat", count: 3, action: "move" },
    ],
  },
  {
    id: "level-2",
    code: "02",
    cols: 6,
    rows: 5,
    start: { x: 0, y: 3, dir: 0 },
    goal: { x: 4, y: 1 },
    walls: [
      [2, 3],
      [2, 2],
      [4, 2],
      [1, 0],
    ],
    starterProgram: [
      { id: "c1", type: "move" },
      { id: "c2", type: "turnLeft" },
      { id: "c3", type: "move" },
    ],
    suggestedProgram: [
      { id: "s1", type: "move" },
      { id: "s2", type: "turnLeft" },
      { id: "s3", type: "repeat", count: 2, action: "move" },
      { id: "s4", type: "turnRight" },
      { id: "s5", type: "repeat", count: 3, action: "move" },
    ],
  },
  {
    id: "level-3",
    code: "03",
    cols: 6,
    rows: 5,
    start: { x: 0, y: 1, dir: 0 },
    goal: { x: 4, y: 3 },
    walls: [
      [4, 1],
      [2, 2],
      [2, 3],
      [1, 3],
      [3, 4],
    ],
    starterProgram: [
      { id: "c1", type: "repeat", count: 3, action: "move" },
      { id: "c2", type: "ifWallTurnRight" },
    ],
    suggestedProgram: [
      { id: "s1", type: "repeat", count: 3, action: "move" },
      { id: "s2", type: "ifWallTurnRight" },
      { id: "s3", type: "repeat", count: 2, action: "move" },
      { id: "s4", type: "turnLeft" },
      { id: "s5", type: "move" },
    ],
  },
];

export function getLevelById(levelId) {
  return VISUAL_LEVELS.find((lvl) => lvl.id === levelId) ?? VISUAL_LEVELS[0];
}

function makeWallSet(walls) {
  return new Set(walls.map(([x, y]) => `${x},${y}`));
}

function isBlocked(level, wallSet, x, y) {
  if (x < 0 || x >= level.cols || y < 0 || y >= level.rows) {
    return "boundary";
  }
  if (wallSet.has(`${x},${y}`)) {
    return "wall";
  }
  return null;
}

/**
 * Validates and compiles a structured command list into a deterministic execution trace.
 * Never executes arbitrary text; enforces strict command & step caps.
 */
export function executeVisualProgram(levelOrId, commands = []) {
  const level = typeof levelOrId === "string" ? getLevelById(levelOrId) : levelOrId;
  const wallSet = makeWallSet(level.walls);

  let x = level.start.x;
  let y = level.start.y;
  let dir = level.start.dir;
  const path = [[x, y]];

  const initialFrame = {
    step: 0,
    commandId: null,
    commandType: "start",
    iteration: null,
    x,
    y,
    dir,
    path: [...path],
    outcome: "ready",
    errorCommandId: null,
    feedbackKey: "ready",
  };

  const frames = [initialFrame];

  if (!Array.isArray(commands) || commands.length === 0) {
    return {
      frames,
      outcome: "empty",
      reachedGoal: false,
      errorCommandId: null,
      stepCount: 0,
      commandCount: 0,
    };
  }

  if (commands.length > MAX_COMMANDS) {
    return {
      frames: [
        ...frames,
        {
          ...initialFrame,
          step: 1,
          outcome: "invalid",
          feedbackKey: "tooManyCommands",
        },
      ],
      outcome: "invalid",
      reachedGoal: false,
      errorCommandId: null,
      stepCount: 0,
      commandCount: commands.length,
    };
  }

  let stepCount = 0;

  function applyPrimitive(actionType, commandId, iteration = null) {
    if (stepCount >= MAX_EXECUTION_STEPS) {
      frames.push({
        step: stepCount + 1,
        commandId,
        commandType: actionType,
        iteration,
        x,
        y,
        dir,
        path: [...path],
        outcome: "step_limit",
        errorCommandId: commandId,
        feedbackKey: "stepLimit",
      });
      return "step_limit";
    }

    stepCount += 1;

    if (actionType === "turnLeft") {
      dir = (dir + 3) % 4;
      frames.push({
        step: stepCount,
        commandId,
        commandType: "turnLeft",
        iteration,
        x,
        y,
        dir,
        path: [...path],
        outcome: "running",
        errorCommandId: null,
        feedbackKey: "turnedLeft",
      });
      return "running";
    }

    if (actionType === "turnRight") {
      dir = (dir + 1) % 4;
      frames.push({
        step: stepCount,
        commandId,
        commandType: "turnRight",
        iteration,
        x,
        y,
        dir,
        path: [...path],
        outcome: "running",
        errorCommandId: null,
        feedbackKey: "turnedRight",
      });
      return "running";
    }

    if (actionType === "move") {
      const [dx, dy] = DIR_DELTAS[dir];
      const nx = x + dx;
      const ny = y + dy;
      const blockReason = isBlocked(level, wallSet, nx, ny);
      if (blockReason) {
        frames.push({
          step: stepCount,
          commandId,
          commandType: "move",
          iteration,
          x,
          y,
          dir,
          path: [...path],
          outcome: blockReason,
          errorCommandId: commandId,
          feedbackKey: blockReason === "wall" ? "hitWall" : "outOfBounds",
        });
        return blockReason;
      }

      x = nx;
      y = ny;
      path.push([x, y]);
      const reached = x === level.goal.x && y === level.goal.y;
      frames.push({
        step: stepCount,
        commandId,
        commandType: "move",
        iteration,
        x,
        y,
        dir,
        path: [...path],
        outcome: reached ? "success" : "running",
        errorCommandId: null,
        feedbackKey: reached ? "reachedGoal" : "movedForward",
      });
      return reached ? "success" : "running";
    }

    if (actionType === "ifWallTurnRight") {
      const [dx, dy] = DIR_DELTAS[dir];
      const aheadBlocked = Boolean(isBlocked(level, wallSet, x + dx, y + dy));
      if (aheadBlocked) {
        dir = (dir + 1) % 4;
      }
      frames.push({
        step: stepCount,
        commandId,
        commandType: "ifWallTurnRight",
        iteration,
        x,
        y,
        dir,
        path: [...path],
        outcome: "running",
        errorCommandId: null,
        feedbackKey: aheadBlocked ? "ifWallTurned" : "ifWallClear",
      });
      return "running";
    }

    if (actionType === "stop") {
      const reached = x === level.goal.x && y === level.goal.y;
      frames.push({
        step: stepCount,
        commandId,
        commandType: "stop",
        iteration,
        x,
        y,
        dir,
        path: [...path],
        outcome: reached ? "success" : "stopped",
        errorCommandId: null,
        feedbackKey: reached ? "reachedGoal" : "stoppedEarly",
      });
      return reached ? "success" : "stopped";
    }

    frames.push({
      step: stepCount,
      commandId,
      commandType: String(actionType),
      iteration,
      x,
      y,
      dir,
      path: [...path],
      outcome: "invalid",
      errorCommandId: commandId,
      feedbackKey: "invalidCommand",
    });
    return "invalid";
  }

  for (let i = 0; i < commands.length; i += 1) {
    const cmd = commands[i];
    if (!cmd || !VALID_COMMAND_TYPES.includes(cmd.type)) {
      const errId = cmd?.id ?? `invalid-${i}`;
      frames.push({
        step: stepCount + 1,
        commandId: errId,
        commandType: String(cmd?.type ?? "unknown"),
        iteration: null,
        x,
        y,
        dir,
        path: [...path],
        outcome: "invalid",
        errorCommandId: errId,
        feedbackKey: "invalidCommand",
      });
      return {
        frames,
        outcome: "invalid",
        reachedGoal: false,
        errorCommandId: errId,
        stepCount,
        commandCount: commands.length,
      };
    }

    if (cmd.type === "repeat") {
      const count = Number(cmd.count);
      const childAction = cmd.action ?? "move";
      if (
        !Number.isInteger(count) ||
        count < MIN_REPEAT_COUNT ||
        count > MAX_REPEAT_COUNT ||
        !VALID_REPEAT_ACTIONS.includes(childAction)
      ) {
        frames.push({
          step: stepCount + 1,
          commandId: cmd.id,
          commandType: "repeat",
          iteration: null,
          x,
          y,
          dir,
          path: [...path],
          outcome: "invalid",
          errorCommandId: cmd.id,
          feedbackKey: "invalidRepeat",
        });
        return {
          frames,
          outcome: "invalid",
          reachedGoal: false,
          errorCommandId: cmd.id,
          stepCount,
          commandCount: commands.length,
        };
      }

      for (let rep = 1; rep <= count; rep += 1) {
        const res = applyPrimitive(childAction, cmd.id, rep);
        if (res !== "running") {
          return {
            frames,
            outcome: res,
            reachedGoal: res === "success",
            errorCommandId: res === "success" || res === "stopped" ? null : cmd.id,
            stepCount,
            commandCount: commands.length,
          };
        }
      }
    } else {
      const res = applyPrimitive(cmd.type, cmd.id, null);
      if (res !== "running") {
        return {
          frames,
          outcome: res,
          reachedGoal: res === "success",
          errorCommandId: res === "success" || res === "stopped" ? null : cmd.id,
          stepCount,
          commandCount: commands.length,
        };
      }
    }
  }

  const reachedGoal = x === level.goal.x && y === level.goal.y;
  const finalOutcome = reachedGoal ? "success" : "out_of_commands";
  if (!reachedGoal) {
    const last = frames[frames.length - 1];
    frames[frames.length - 1] = {
      ...last,
      outcome: "out_of_commands",
      feedbackKey: "outOfCommands",
    };
  }

  return {
    frames,
    outcome: finalOutcome,
    reachedGoal,
    errorCommandId: null,
    stepCount,
    commandCount: commands.length,
  };
}
