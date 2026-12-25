export const initialProgram = ["approach", "close", "transfer", "raise", "open", "lower"];

// Each command ends at the corresponding keyframe of the pick-and-place cycle.
const instructions = ["approach", "close", "raise", "transfer", "lower", "open"];

export function programProgress(order, frames, time, started) {
  const mismatch = instructions.findIndex((command, i) => order[i] !== command);
  const limit = mismatch < 0 ? instructions.length : mismatch;
  const duration = frames[limit][0];
  const finished = started && time >= duration;
  const index = frames.slice(1, 7).findIndex(frame => frame[0] > time);
  return {
    duration,
    finished,
    current: started ? index : -1,
    error: finished && mismatch >= 0 ? instructions[mismatch] : null,
  };
}
