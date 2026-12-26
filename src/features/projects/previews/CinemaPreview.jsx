import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Zap } from "lucide-react";

const ROWS = ["A", "B", "C", "D"];
const COLS = [1, 2, 3, 4, 5, 6];
const INITIAL_RESERVED = new Set(["A3", "A4", "B2", "B5", "C5", "D1", "D6"]);
const DEFAULT_CONFLICT_SEAT = "C3";

function buildSeats() {
  const list = [];
  for (let r = 0; r < ROWS.length; r++) {
    for (let c = 0; c < COLS.length; c++) {
      list.push({
        id: `${ROWS[r]}${COLS[c]}`,
        row: r,
        col: c,
      });
    }
  }
  return list;
}

const SEATS = buildSeats();

/**
 * Interactive miniature cinema auditorium for Cinema Management System.
 * - Compact 4x6 layout with roving tabindex (1 tab stop + arrow-key seat navigation)
 * - Encodes seat states via both color AND distinct symbols (accessible without color)
 * - Demonstrates competing seat booking attempts (User A succeeds, User B gets unavailable)
 */
export default function CinemaPreview({ copy, isActive, reducedMotion }) {
  const [selectedSeats, setSelectedSeats] = useState(() => new Set(["C2"]));
  const [reservedSeats, setReservedSeats] = useState(() => new Set(INITIAL_RESERVED));
  const [conflictSeat, setConflictSeat] = useState(null);
  const [conflictPhase, setConflictPhase] = useState("idle"); // idle | racing | resolved
  const [focusedIndex, setFocusedIndex] = useState(13); // C2

  const seatRefs = useRef([]);
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  useEffect(() => {
    if (!isActive && conflictPhase === "racing") {
      clearTimer();
    }
  }, [isActive, conflictPhase, clearTimer]);

  const toggleSeat = useCallback(
    (seatId) => {
      if (reservedSeats.has(seatId)) return;
      clearTimer();
      setConflictPhase("idle");
      setConflictSeat(null);
      setSelectedSeats((prev) => {
        const next = new Set(prev);
        if (next.has(seatId)) next.delete(seatId);
        else next.add(seatId);
        return next;
      });
    },
    [reservedSeats, clearTimer]
  );

  const runConflictDemo = useCallback(() => {
    clearTimer();
    // Pick an available seat (prefer user's first selected seat or C3, else first open seat)
    let target = Array.from(selectedSeats).find((id) => !reservedSeats.has(id));
    if (!target && !reservedSeats.has(DEFAULT_CONFLICT_SEAT)) {
      target = DEFAULT_CONFLICT_SEAT;
    }
    if (!target) {
      const open = SEATS.find((s) => !reservedSeats.has(s.id));
      if (!open) {
        // Reset first so demo always works
        setReservedSeats(new Set(INITIAL_RESERVED));
        target = DEFAULT_CONFLICT_SEAT;
      } else {
        target = open.id;
      }
    }

    setConflictSeat(target);
    setConflictPhase("racing");

    const delay = reducedMotion ? 160 : 680;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setReservedSeats((prev) => {
        const next = new Set(prev);
        next.add(target);
        return next;
      });
      setSelectedSeats((prev) => {
        const next = new Set(prev);
        next.delete(target);
        return next;
      });
      setConflictPhase("resolved");
    }, delay);
  }, [selectedSeats, reservedSeats, reducedMotion, clearTimer]);

  const resetCinema = useCallback(() => {
    clearTimer();
    setSelectedSeats(new Set(["C2"]));
    setReservedSeats(new Set(INITIAL_RESERVED));
    setConflictSeat(null);
    setConflictPhase("idle");
  }, [clearTimer]);

  function handleSeatKeyDown(event, idx) {
    let nextIdx = null;
    const cols = COLS.length;
    if (event.key === "ArrowRight") nextIdx = Math.min(SEATS.length - 1, idx + 1);
    else if (event.key === "ArrowLeft") nextIdx = Math.max(0, idx - 1);
    else if (event.key === "ArrowDown") nextIdx = Math.min(SEATS.length - 1, idx + cols);
    else if (event.key === "ArrowUp") nextIdx = Math.max(0, idx - cols);
    else if (event.key === "Home") nextIdx = Math.floor(idx / cols) * cols;
    else if (event.key === "End") nextIdx = Math.floor(idx / cols) * cols + (cols - 1);

    if (nextIdx !== null) {
      event.preventDefault();
      setFocusedIndex(nextIdx);
      seatRefs.current[nextIdx]?.focus();
    }
  }

  const selectedList = Array.from(selectedSeats).sort();
  let statusLine = copy.statusIdle;
  if (conflictPhase === "racing" && conflictSeat) {
    statusLine = copy.statusRacing.replace("{seat}", conflictSeat);
  } else if (conflictPhase === "resolved" && conflictSeat) {
    statusLine = copy.statusResolved.replace("{seat}", conflictSeat);
  } else if (selectedList.length > 0) {
    statusLine = copy.statusSelected.replace("{seats}", selectedList.join(", "));
  }

  return (
    <div className="sc-demo sc-demo--cinema" data-phase={conflictPhase}>
      <div className="sc-demo-bar">
        <span className="sc-demo-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBadge}
        </span>

        <ul className="sc-cinema-legend tabular-nums-mono" aria-label={copy.legendAria}>
          <li data-state="available">
            <span aria-hidden="true">○</span>
            {copy.legend.available}
          </li>
          <li data-state="selected">
            <span aria-hidden="true">✓</span>
            {copy.legend.selected}
          </li>
          <li data-state="reserved">
            <span aria-hidden="true">×</span>
            {copy.legend.reserved}
          </li>
          <li data-state="conflict">
            <span aria-hidden="true">!</span>
            {copy.legend.conflict}
          </li>
        </ul>
      </div>

      {/* Miniature Auditorium */}
      <div className="sc-cinema-hall">
        <div className="sc-cinema-screen" aria-hidden="true">
          <svg viewBox="0 0 360 32" fill="none">
            <path d="M18 22 Q180 4 342 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M28 24 Q180 8 332 24 L318 32 Q180 20 42 32 Z" fill="currentColor" opacity="0.12" />
          </svg>
          <span className="tabular-nums-mono">{copy.screenLabel}</span>
        </div>

        <div
          className="sc-seat-grid"
          role="group"
          aria-label={copy.auditoriumAria}
        >
          {ROWS.map((rowLabel, rIdx) => (
            <div key={rowLabel} className="sc-seat-row" data-row={rIdx}>
              <span className="sc-seat-row-label tabular-nums-mono" aria-hidden="true">
                {rowLabel}
              </span>
              <div className="sc-seat-row-cells">
                {COLS.map((colNum, cIdx) => {
                  const flatIdx = rIdx * COLS.length + cIdx;
                  const seatId = `${rowLabel}${colNum}`;
                  const isConflict = conflictSeat === seatId && conflictPhase !== "idle";
                  const isReserved = reservedSeats.has(seatId);
                  const isSelected = selectedSeats.has(seatId);
                  const state = isConflict
                    ? conflictPhase === "racing"
                      ? "conflict"
                      : "conflict-won"
                    : isReserved
                      ? "reserved"
                      : isSelected
                        ? "selected"
                        : "available";

                  const symbol =
                    state === "selected"
                      ? "✓"
                      : state === "conflict"
                        ? "!"
                        : state === "reserved" || state === "conflict-won"
                          ? "×"
                          : seatId;

                  const stateLabel =
                    state === "selected"
                      ? copy.legend.selected
                      : state === "reserved" || state === "conflict-won"
                        ? copy.legend.reserved
                        : state === "conflict"
                          ? copy.legend.conflict
                          : copy.legend.available;

                  return (
                    <button
                      key={seatId}
                      ref={(node) => {
                        seatRefs.current[flatIdx] = node;
                      }}
                      type="button"
                      tabIndex={focusedIndex === flatIdx ? 0 : -1}
                      className={`sc-seat tabular-nums-mono ${cIdx === 3 ? "sc-seat--aisle" : ""}`}
                      data-state={state}
                      aria-pressed={isSelected}
                      aria-disabled={isReserved ? "true" : undefined}
                      aria-label={`${copy.seatPrefix} ${seatId}: ${stateLabel}`}
                      onClick={() => toggleSeat(seatId)}
                      onFocus={() => setFocusedIndex(flatIdx)}
                      onKeyDown={(e) => handleSeatKeyDown(e, flatIdx)}
                    >
                      <span>{symbol}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Conflict outcome banner when active */}
        {conflictPhase !== "idle" && conflictSeat && (
          <div className="sc-conflict-cards tabular-nums-mono" aria-hidden="true">
            <div className="sc-conflict-card" data-result={conflictPhase === "resolved" ? "ok" : "pending"}>
              <strong>{copy.userALabel}</strong>
              <span>
                {conflictPhase === "resolved"
                  ? copy.userASuccess.replace("{seat}", conflictSeat)
                  : copy.requestingLabel.replace("{seat}", conflictSeat)}
              </span>
            </div>
            <div className="sc-conflict-card" data-result={conflictPhase === "resolved" ? "denied" : "pending"}>
              <strong>{copy.userBLabel}</strong>
              <span>
                {conflictPhase === "resolved"
                  ? copy.userBUnavailable.replace("{seat}", conflictSeat)
                  : copy.requestingLabel.replace("{seat}", conflictSeat)}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="sc-demo-footer">
        <div className="sc-demo-status" role="status" aria-live="polite">
          <span className="sc-status-main tabular-nums-mono">{statusLine}</span>
          <span className="sc-status-sub">{copy.keyboardHint}</span>
        </div>

        <div className="sc-demo-controls">
          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--primary"
            aria-pressed={conflictPhase === "racing"}
            onClick={runConflictDemo}
          >
            <Zap size={14} aria-hidden="true" />
            <span>{copy.conflictBtn}</span>
          </button>

          <button
            type="button"
            className="sc-demo-btn sc-demo-btn--ghost"
            onClick={resetCinema}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>{copy.resetBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
