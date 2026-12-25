import { formatTemplate } from "@/content";
import "./trial-log.css";

export default function TrialLog({ trials, copy, onClear }) {
  const latest = trials[0];
  return (
    <section className="rover-log" aria-label={copy.heading}>
      <header>
        <h3>{copy.heading}</h3>
        {latest && <button type="button" onClick={onClear}>{copy.clear}</button>}
      </header>
      <p role="status">
        {latest ? formatTemplate(copy.summary, latest) : copy.empty}
      </p>
      {latest && (
        <>
          <div className="rover-key">
            <span>{copy.actual}</span>
            <span>{copy.guess}</span>
          </div>
          <ol>
            {trials.map(trial => (
              <li key={trial.id}>
                <span>{formatTemplate(copy.trial, trial)}</span>
                <div className="rover-track" aria-hidden="true">
                  <div style={{ width: trial.obstacle + "%" }}>
                    <i style={{ width: trial.travel / trial.obstacle * 100 + "%" }} />
                  </div>
                  <b style={{ left: trial.guess + "%" }} />
                </div>
                <span>{formatTemplate(copy.stats, trial)}</span>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
