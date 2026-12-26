import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, RotateCcw, Ticket, Users, Zap } from "lucide-react";
import { useAnimationVisibility } from "@/shared/hooks/useAnimationVisibility";

const ROWS = ["A", "B", "C", "D", "E"];
const COLS = [1, 2, 3, 4, 5, 6, 7, 8];
const INITIAL_RESERVED = new Set([
  "A3", "A4", "A5", "B2", "B6", "C2", "C7", "D1", "D4", "D8", "E3", "E6",
]);
const DEFAULT_CONFLICT_SEAT = "C4";

const ALL_SEATS = ROWS.flatMap((row, rIdx) =>
  COLS.map((col, cIdx) => ({ id: `${row}${col}`, row: rIdx, col: cIdx }))
);

/**
 * Deep Interactive Cinema Reservation Experience for Cinema Management Case Study.
 * - 5x8 auditorium with single-stop roving tabindex + Arrow-key navigation
 * - Two modes: Single-user booking (with fictional digital ticket) & Two-user simultaneous conflict lab
 * - Clearly labeled as a frontend demonstration; never invents backend locking claims
 */
export default function CinemaExperience({ copy, reducedMotion }) {
  const rootRef = useRef(null);
  const { isActive } = useAnimationVisibility(rootRef, {
    threshold: 0,
    rootMargin: "100px 0px",
  });

  const [mode, setMode] = useState("conflict"); // single | conflict
  const [selectedSeats, setSelectedSeats] = useState(() => new Set([DEFAULT_CONFLICT_SEAT]));
  const [reservedSeats, setReservedSeats] = useState(() => new Set(INITIAL_RESERVED));
  const [bookedTicket, setBookedTicket] = useState(null);
  const [conflictSeat, setConflictSeat] = useState(DEFAULT_CONFLICT_SEAT);
  const [conflictStep, setConflictStep] = useState("idle"); // idle | racing | resolved
  const [focusedIndex, setFocusedIndex] = useState(19); // C4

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
    if (!isActive && conflictStep === "racing") clearTimer();
  }, [isActive, conflictStep, clearTimer]);

  const toggleSeat = useCallback(
    (seatId) => {
      if (reservedSeats.has(seatId)) return;
      clearTimer();
      setConflictStep("idle");
      setBookedTicket(null);

      if (mode === "conflict") {
        setConflictSeat(seatId);
        setSelectedSeats(new Set([seatId]));
        return;
      }

      setSelectedSeats((prev) => {
        const next = new Set(prev);
        if (next.has(seatId)) next.delete(seatId);
        else if (next.size < 4) next.add(seatId);
        return next;
      });
    },
    [reservedSeats, mode, clearTimer]
  );

  const handleConfirmSingle = useCallback(() => {
    const seats = Array.from(selectedSeats).sort();
    if (!seats.length) return;
    setReservedSeats((prev) => {
      const next = new Set(prev);
      seats.forEach((s) => next.add(s));
      return next;
    });
    setBookedTicket({
      seats,
      code: `CMS-${seats[0]}-DEMO`,
    });
    setSelectedSeats(new Set());
  }, [selectedSeats]);

  const handleRunConflict = useCallback(() => {
    clearTimer();
    let target = conflictSeat;
    if (!target || reservedSeats.has(target)) {
      const open = ALL_SEATS.find((s) => !reservedSeats.has(s.id));
      if (!open) {
        setReservedSeats(new Set(INITIAL_RESERVED));
        target = DEFAULT_CONFLICT_SEAT;
      } else {
        target = open.id;
      }
    }

    setBookedTicket(null);
    setConflictSeat(target);
    setSelectedSeats(new Set([target]));
    setConflictStep("racing");

    timerRef.current = setTimeout(
      () => {
        timerRef.current = null;
        setReservedSeats((prev) => {
          const next = new Set(prev);
          next.add(target);
          return next;
        });
        setSelectedSeats(new Set());
        setConflictStep("resolved");
      },
      reducedMotion ? 160 : 720
    );
  }, [conflictSeat, reservedSeats, reducedMotion, clearTimer]);

  const handleReset = useCallback(() => {
    clearTimer();
    setReservedSeats(new Set(INITIAL_RESERVED));
    setSelectedSeats(new Set([DEFAULT_CONFLICT_SEAT]));
    setConflictSeat(DEFAULT_CONFLICT_SEAT);
    setConflictStep("idle");
    setBookedTicket(null);
  }, [clearTimer]);

  function handleSeatKeyDown(event, idx) {
    const cols = COLS.length;
    let next = null;
    if (event.key === "ArrowRight") next = Math.min(ALL_SEATS.length - 1, idx + 1);
    else if (event.key === "ArrowLeft") next = Math.max(0, idx - 1);
    else if (event.key === "ArrowDown") next = Math.min(ALL_SEATS.length - 1, idx + cols);
    else if (event.key === "ArrowUp") next = Math.max(0, idx - cols);
    else if (event.key === "Home") next = Math.floor(idx / cols) * cols;
    else if (event.key === "End") next = Math.floor(idx / cols) * cols + (cols - 1);
    if (next !== null) {
      event.preventDefault();
      setFocusedIndex(next);
      seatRefs.current[next]?.focus();
    }
  }

  const selectedList = Array.from(selectedSeats).sort();

  return (
    <div
      ref={rootRef}
      className="cs-exp cs-exp--cinema"
      data-mode={mode}
      data-conflict={conflictStep}
    >
      <div className="cs-exp-bar">
        <span className="cs-exp-badge tabular-nums-mono">
          <i aria-hidden="true" />
          {copy.simBanner}
        </span>

        <div className="cs-role-switcher" role="group" aria-label={copy.modeSwitchAria}>
          <button
            type="button"
            className="cs-role-btn tabular-nums-mono"
            aria-pressed={mode === "conflict"}
            onClick={() => {
              clearTimer();
              setMode("conflict");
              setConflictStep("idle");
              setBookedTicket(null);
            }}
          >
            <Users size={13} aria-hidden="true" />
            <strong>{copy.conflictModeLabel}</strong>
          </button>
          <button
            type="button"
            className="cs-role-btn tabular-nums-mono"
            aria-pressed={mode === "single"}
            onClick={() => {
              clearTimer();
              setMode("single");
              setConflictStep("idle");
              setBookedTicket(null);
            }}
          >
            <Ticket size={13} aria-hidden="true" />
            <strong>{copy.singleModeLabel}</strong>
          </button>
        </div>
      </div>

      {/* Auditorium + Interactive Side Panel */}
      <div className="cs-cinema-layout">
        <div className="cs-cinema-stage">
          <div className="cs-cinema-arc" aria-hidden="true">
            <svg viewBox="0 0 420 34" fill="none">
              <path d="M22 24 Q210 4 398 24" stroke="#f7eedd" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M36 26 Q210 10 384 26 L366 34 Q210 22 54 34 Z" fill="#ff3564" opacity="0.16" />
            </svg>
            <span className="tabular-nums-mono">{copy.screenLabel}</span>
          </div>

          <div className="cs-auditorium-grid" role="group" aria-label={copy.auditoriumAria}>
            {ROWS.map((rowLabel, rIdx) => (
              <div key={rowLabel} className="cs-aud-row">
                <span className="cs-aud-row-tag tabular-nums-mono" aria-hidden="true">
                  {rowLabel}
                </span>
                <div className="cs-aud-cells">
                  {COLS.map((col, cIdx) => {
                    const flatIdx = rIdx * COLS.length + cIdx;
                    const seatId = `${rowLabel}${col}`;
                    const isReserved = reservedSeats.has(seatId);
                    const isSelected = selectedSeats.has(seatId);
                    const isConflictTarget =
                      mode === "conflict" && conflictSeat === seatId && conflictStep !== "idle";

                    const state = isConflictTarget
                      ? conflictStep === "racing"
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

                    const stateWord =
                      state === "selected"
                        ? copy.legend.selected
                        : state === "conflict"
                          ? copy.legend.conflict
                          : state === "reserved" || state === "conflict-won"
                            ? copy.legend.reserved
                            : copy.legend.available;

                    return (
                      <button
                        key={seatId}
                        ref={(node) => {
                          seatRefs.current[flatIdx] = node;
                        }}
                        type="button"
                        tabIndex={focusedIndex === flatIdx ? 0 : -1}
                        className={`cs-aud-seat tabular-nums-mono ${cIdx === 4 ? "cs-aud-seat--aisle" : ""}`}
                        data-state={state}
                        aria-pressed={isSelected}
                        aria-disabled={isReserved ? "true" : undefined}
                        aria-label={`${copy.seatPrefix} ${seatId}: ${stateWord}`}
                        onClick={() => toggleSeat(seatId)}
                        onFocus={() => setFocusedIndex(flatIdx)}
                        onKeyDown={(e) => handleSeatKeyDown(e, flatIdx)}
                      >
                        {symbol}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <ul className="cs-aud-legend tabular-nums-mono" aria-label={copy.legendAria}>
            <li data-state="available"><span>○</span>{copy.legend.available}</li>
            <li data-state="selected"><span>✓</span>{copy.legend.selected}</li>
            <li data-state="reserved"><span>×</span>{copy.legend.reserved}</li>
            <li data-state="conflict"><span>!</span>{copy.legend.conflict}</li>
          </ul>
        </div>

        {/* Right Side: Conflict Lab OR Single-User Ticket Box */}
        <div className="cs-cinema-side">
          {mode === "conflict" ? (
            <div className="cs-conflict-panel">
              <p className="cs-panel-label tabular-nums-mono">{copy.sharedStateHeading}</p>

              <div className="cs-users-pair">
                <div
                  className="cs-user-box"
                  data-outcome={conflictStep === "resolved" ? "ok" : conflictStep}
                >
                  <span className="tabular-nums-mono">{copy.userALabel}</span>
                  <strong>{copy.targetSeatLabel}: {conflictSeat}</strong>
                  <p>
                    {conflictStep === "resolved"
                      ? copy.userASuccess.replace("{seat}", conflictSeat)
                      : conflictStep === "racing"
                        ? copy.requestingText
                        : copy.readyText}
                  </p>
                </div>

                <div
                  className="cs-user-box"
                  data-outcome={conflictStep === "resolved" ? "denied" : conflictStep}
                >
                  <span className="tabular-nums-mono">{copy.userBLabel}</span>
                  <strong>{copy.targetSeatLabel}: {conflictSeat}</strong>
                  <p>
                    {conflictStep === "resolved"
                      ? copy.userBUnavailable.replace("{seat}", conflictSeat)
                      : conflictStep === "racing"
                        ? copy.requestingText
                        : copy.readyText}
                  </p>
                </div>
              </div>

              {/* 3-Step Visual State Timeline */}
              <ol className="cs-conflict-timeline tabular-nums-mono" role="status" aria-live="polite">
                <li data-active={conflictStep !== "idle" ? "true" : "false"}>
                  01 · {copy.timelineStep1.replace("{seat}", conflictSeat)}
                </li>
                <li data-active={conflictStep === "racing" || conflictStep === "resolved" ? "true" : "false"}>
                  02 · {copy.timelineStep2}
                </li>
                <li data-active={conflictStep === "resolved" ? "true" : "false"}>
                  03 · {copy.timelineStep3.replace("{seat}", conflictSeat)}
                </li>
              </ol>

              <div className="cs-exp-controls">
                <button
                  type="button"
                  className="cs-ctrl-btn cs-ctrl-btn--primary"
                  onClick={handleRunConflict}
                >
                  <Zap size={14} aria-hidden="true" />
                  <span>{copy.runConflictBtn}</span>
                </button>
                <button type="button" className="cs-ctrl-btn" onClick={handleReset}>
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{copy.resetBtn}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="cs-single-panel">
              <p className="cs-panel-label tabular-nums-mono">{copy.singlePanelHeading}</p>
              <p className="cs-single-status" role="status" aria-live="polite">
                {selectedList.length > 0
                  ? copy.selectedSeatsTemplate.replace("{seats}", selectedList.join(", "))
                  : copy.pickSeatHint}
              </p>

              <div className="cs-exp-controls">
                <button
                  type="button"
                  className="cs-ctrl-btn cs-ctrl-btn--primary"
                  disabled={selectedList.length === 0}
                  onClick={handleConfirmSingle}
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>{copy.confirmSeatBtn}</span>
                </button>
                <button type="button" className="cs-ctrl-btn" onClick={handleReset}>
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>{copy.resetBtn}</span>
                </button>
              </div>

              {/* Optional Original Fictional Digital Ticket Illustration */}
              {bookedTicket && (
                <div className="cs-ticket-card tabular-nums-mono">
                  <div className="cs-ticket-head">
                    <span>{copy.ticketBadge}</span>
                    <span>{bookedTicket.code}</span>
                  </div>
                  <strong>{copy.ticketShowTitle}</strong>
                  <div className="cs-ticket-meta">
                    <span>{copy.ticketSeatsLabel}: {bookedTicket.seats.join(", ")}</span>
                    <span>{copy.ticketDisclaimer}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="cs-exp-footnote tabular-nums-mono">{copy.keyboardNote}</p>
        </div>
      </div>
    </div>
  );
}
