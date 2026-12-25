import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import { formatTemplate } from "@/content";

export default function ArmProgram({ copy, progress, order, selected, onSelect,
  onRun, onStep, onReset, running, reduced }) {
  const { finished, current, error } = progress;
  const strings = copy.program;
  let message = strings.hint;
  if (selected !== null) message = strings.swap;
  else if (error) message = formatTemplate(strings.error, {
    step: current + 1, reason: strings.reasons[error],
  });
  else if (finished) message = copy.done;
  else if (current >= 0) message = formatTemplate(strings.next, {
    step: current + 1, command: strings.commands[order[current]],
  });

  return (
    <div className="arm-program">
      <p role="status" className="arm-instruction" data-ready={finished && !error}
        data-error={Boolean(error)}>{message}</p>
      <ol>
        {order.map((command, i) => (
          <li key={i}>
            <button type="button" aria-pressed={selected === i}
              aria-current={current === i ? "step" : undefined}
              data-error={current === i && Boolean(error)}
              data-complete={current > i || (finished && !error)}
              onClick={() => onSelect(i)}>
              <span>0{i + 1}</span>{strings.commands[command]}
            </button>
          </li>
        ))}
      </ol>
      <div className="arm-actions">
        {!reduced && (
          <button type="button" onClick={onRun}>
            {running ? <Pause size={16} /> : <Play size={16} />}
            {running ? copy.pause : finished ? copy.replay : current >= 0 ? copy.resume : strings.run}
          </button>
        )}
        <button type="button" onClick={onStep}>
          <StepForward size={17} />{strings.step}
        </button>
        <button type="button" aria-label={strings.reset} title={strings.reset} onClick={onReset}>
          <RotateCcw size={17} />
        </button>
      </div>
    </div>
  );
}
