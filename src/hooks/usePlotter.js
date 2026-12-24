import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  HOME_POSITION,
  INK_SWATCHES,
  SIGNATURE_STROKES,
  STROKE_WIDTHS,
  clampBedPoint,
  computePlotterKinematics,
  easeInOutCubic,
  exportPlotterPng,
  pointsToSvgPath,
} from "../utils/plotterGeometry";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const CALIBRATION_MS = 380;
const LIFT_TRAVEL_UNITS = 128;
const MAX_TOTAL_POINTS = 4500;
const MIN_SAMPLE_DIST = 2.2;

function setPathStrokeOffset(pathNode, offset) {
  if (pathNode) {
    pathNode.style.strokeDashoffset = String(offset);
  }
}

function setPathStrokeDash(pathNode, dash) {
  if (pathNode) {
    pathNode.style.strokeDasharray = dash;
    if (!dash) pathNode.style.strokeDashoffset = "";
  }
}

function subscribeReduced(notify) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", notify);
  return () => mq.removeEventListener("change", notify);
}

function getReducedSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_QUERY).matches;
}

/**
 * High-performance XY Cable Plotter engine hook.
 * - Drives pen, dual cables, pulley wheels, stroke dashoffsets, and HUD telemetry
 *   exclusively through cached DOM refs (zero React setState per animation frame).
 * - Supports automatic signature calibration + playback, pause/resume, replay,
 *   manual multi-stroke sketching (mouse & touch), undo, clear, visitor drawing replay,
 *   original lettering restore, and clean client-side PNG export.
 * - Suspends immediately when offscreen or when document.hidden is true,
 *   and never leaves a permanent rAF loop running after completion.
 */
export function usePlotter({ vi }) {
  const reducedMotion = useSyncExternalStore(subscribeReduced, getReducedSnapshot, () => false);

  const footerRef = useRef(null);
  const svgRef = useRef(null);
  const inkGroupRef = useRef(null);
  const sketchGroupRef = useRef(null);
  const liveStrokeRef = useRef(null);
  const penGroupRef = useRef(null);
  const leftCableRef = useRef(null);
  const rightCableRef = useRef(null);
  const leftWheelRef = useRef(null);
  const rightWheelRef = useRef(null);
  const telemetryCoordRef = useRef(null);
  const telemetryStateRef = useRef(null);
  const telemetryStrokeRef = useRef(null);

  // Coarse UI state (never mutated inside rAF)
  const [mode, setMode] = useState("done"); // playing | paused | done | sketch | sketch-playing | sketch-paused
  const [inView, setInView] = useState(false);
  const [inkColor, setInkColor] = useState(INK_SWATCHES[0].color);
  const [strokeWidth, setStrokeWidth] = useState(STROKE_WIDTHS[1].value);
  const [sketchStrokes, setSketchStrokes] = useState([]);

  // Mutable engine ref for zero-allocation rAF execution
  const engineRef = useRef({
    mode: "done",
    visible: false,
    startedSignature: false,
    rafId: 0,
    lastNow: 0,
    elapsed: 0,
    duration: 5000,
    totalDist: 1,
    activeTimeline: [],
    startPoint: HOME_POSITION,
    curPos: { ...HOME_POSITION },
    pointerId: null,
    activePoints: [],
    totalPointCount: 0,
    inkColor: INK_SWATCHES[0].color,
    strokeWidth: STROKE_WIDTHS[1].value,
    sketchStrokes: [],
    vi,
    reduced: false,
  });

  useEffect(() => {
    engineRef.current.vi = vi;
    engineRef.current.inkColor = inkColor;
    engineRef.current.strokeWidth = strokeWidth;
    engineRef.current.sketchStrokes = sketchStrokes;
    engineRef.current.reduced = reducedMotion;
  }, [vi, inkColor, strokeWidth, sketchStrokes, reducedMotion]);

  // Direct DOM kinematics & telemetry painter (zero setState)
  const paintMechanism = useCallback((x, y, penState, strokeIdx, strokeTotal) => {
    const k = computePlotterKinematics(x, y);
    engineRef.current.curPos = { x, y };

    const pen = penGroupRef.current;
    if (pen) {
      pen.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      pen.dataset.penState = penState;
    }

    const leftLine = leftCableRef.current;
    if (leftLine) {
      leftLine.setAttribute("x2", k.leftAttachX.toFixed(2));
      leftLine.setAttribute("y2", k.leftAttachY.toFixed(2));
    }

    const rightLine = rightCableRef.current;
    if (rightLine) {
      rightLine.setAttribute("x2", k.rightAttachX.toFixed(2));
      rightLine.setAttribute("y2", k.rightAttachY.toFixed(2));
    }

    const leftWheel = leftWheelRef.current;
    if (leftWheel) {
      leftWheel.setAttribute("transform", `rotate(${k.leftAngleDeg.toFixed(2)})`);
    }

    const rightWheel = rightWheelRef.current;
    if (rightWheel) {
      rightWheel.setAttribute("transform", `rotate(${k.rightAngleDeg.toFixed(2)})`);
    }

    const coordEl = telemetryCoordRef.current;
    if (coordEl) {
      const rx = String(Math.round(x)).padStart(4, "0");
      const ry = String(Math.round(y)).padStart(3, "0");
      coordEl.textContent = `X ${rx}  Y ${ry}`;
    }

    const stateEl = telemetryStateRef.current;
    if (stateEl) {
      const isVi = engineRef.current.vi;
      const labels = {
        down: isVi ? "HẠ BÚT" : "PEN DOWN",
        lift: isVi ? "NHẤC BÚT" : "PEN UP",
        calibrate: isVi ? "HIỆU CHUẨN" : "CALIBRATE",
        paused: isVi ? "TẠM DỪNG" : "PAUSED",
        manual: isVi ? "TỰ VẼ" : "MANUAL",
        ready: isVi ? "SẴN SÀNG" : "READY",
        complete: isVi ? "HOÀN TẤT" : "COMPLETE",
      };
      stateEl.textContent = labels[penState] || labels.ready;
      stateEl.dataset.state = penState;
    }

    const strokeEl = telemetryStrokeRef.current;
    if (strokeEl) {
      const isVi = engineRef.current.vi;
      const cur = String(Math.min(strokeTotal, Math.max(0, strokeIdx))).padStart(2, "0");
      const tot = String(Math.max(0, strokeTotal)).padStart(2, "0");
      strokeEl.textContent = isVi ? `NÉT ${cur}/${tot}` : `STROKE ${cur}/${tot}`;
    }
  }, []);

  // Build deterministic SVG path timeline from a group of rendered <path> nodes
  const measureGroupTimeline = useCallback((groupEl) => {
    if (!groupEl) return { segments: [], totalDist: 1 };
    const nodes = Array.from(groupEl.querySelectorAll("path"));
    let cursor = 0;
    const segments = [];
    for (let i = 0; i < nodes.length; i += 1) {
      const path = nodes[i];
      if (i > 0) cursor += LIFT_TRAVEL_UNITS;
      const length = Math.max(0.1, path.getTotalLength());
      const start = cursor;
      cursor += length;
      path.style.strokeDasharray = String(length);
      segments.push({
        path,
        index: i + 1,
        start,
        length,
        origin: path.getPointAtLength(0),
        end: path.getPointAtLength(length),
      });
    }
    return { segments, totalDist: Math.max(1, cursor) };
  }, []);

  // Render exact playback frame for elapsed milliseconds
  const renderTimelineAt = useCallback(
    (elapsedMs) => {
      const eng = engineRef.current;
      const segments = eng.activeTimeline;
      if (!segments || segments.length === 0) {
        paintMechanism(HOME_POSITION.x, HOME_POSITION.y, "ready", 0, 0);
        return true;
      }

      const totalStrokes = segments.length;

      // Phase A: short calibration transit from startPoint to Stroke 1 origin with pen lifted
      if (elapsedMs < CALIBRATION_MS) {
        for (const seg of segments) {
          setPathStrokeOffset(seg.path, seg.length);
        }
        const t = easeInOutCubic(elapsedMs / CALIBRATION_MS);
        const firstOrigin = segments[0].origin;
        const x = eng.startPoint.x + (firstOrigin.x - eng.startPoint.x) * t;
        const y = eng.startPoint.y + (firstOrigin.y - eng.startPoint.y) * t;
        paintMechanism(x, y, "calibrate", 0, totalStrokes);
        return false;
      }

      // Phase B: stroke drawing + pen-lift transits between strokes
      const drawElapsed = elapsedMs - CALIBRATION_MS;
      const drawDuration = Math.max(1, eng.duration - CALIBRATION_MS);
      const rawProgress = Math.min(1, Math.max(0, drawElapsed / drawDuration));
      const distance = rawProgress * eng.totalDist;

      let point = segments[0].origin;
      let penState = "down";
      let activeStrokeIndex = 1;

      for (let i = 0; i < segments.length; i += 1) {
        const seg = segments[i];
        const local = Math.min(seg.length, Math.max(0, distance - seg.start));
        setPathStrokeOffset(seg.path, seg.length - local);

        if (distance >= seg.start && distance <= seg.start + seg.length) {
          point = seg.path.getPointAtLength(local);
          penState = "down";
          activeStrokeIndex = seg.index;
        } else if (distance > seg.start + seg.length) {
          point = seg.end;
          activeStrokeIndex = seg.index;
        } else if (i > 0 && seg.start - distance <= LIFT_TRAVEL_UNITS) {
          // Travelling between previous stroke end and this stroke origin with pen lifted
          const prevEnd = segments[i - 1].end;
          const transitT = easeInOutCubic(1 - (seg.start - distance) / LIFT_TRAVEL_UNITS);
          point = {
            x: prevEnd.x + (seg.origin.x - prevEnd.x) * transitT,
            y: prevEnd.y + (seg.origin.y - prevEnd.y) * transitT,
          };
          penState = "lift";
          activeStrokeIndex = seg.index;
        }
      }

      const isFinished = rawProgress >= 1;
      paintMechanism(
        point.x,
        point.y,
        isFinished ? "complete" : penState,
        activeStrokeIndex,
        totalStrokes
      );
      return isFinished;
    },
    [paintMechanism]
  );

  const stopLoop = useCallback(() => {
    const eng = engineRef.current;
    if (eng.rafId) {
      cancelAnimationFrame(eng.rafId);
      eng.rafId = 0;
    }
    eng.lastNow = 0;
  }, []);

  const scheduleLoop = useCallback(() => {
    const eng = engineRef.current;
    if (eng.rafId || !eng.visible || document.hidden) return;
    if (eng.mode !== "playing" && eng.mode !== "sketch-playing") return;

    const step = (now) => {
      eng.rafId = 0;
      if (!eng.visible || document.hidden) return;
      if (eng.mode !== "playing" && eng.mode !== "sketch-playing") return;

      const dt = eng.lastNow ? Math.min(48, now - eng.lastNow) : 0;
      eng.lastNow = now;
      eng.elapsed += dt;

      const finished = renderTimelineAt(eng.elapsed);
      if (finished) {
        const nextMode = eng.mode === "sketch-playing" ? "sketch" : "done";
        eng.mode = nextMode;
        setMode(nextMode);
        eng.lastNow = 0;
        return;
      }

      eng.rafId = requestAnimationFrame(step);
    };

    eng.rafId = requestAnimationFrame(step);
  }, [renderTimelineAt]);

  // Start or replay signature playback
  const replaySignature = useCallback(
    (forcePlay = false) => {
      const eng = engineRef.current;
      stopLoop();
      eng.startedSignature = true;
      eng.pointerId = null;
      eng.activePoints = [];

      if (liveStrokeRef.current) {
        liveStrokeRef.current.removeAttribute("d");
      }

      const measured = measureGroupTimeline(inkGroupRef.current);
      eng.activeTimeline = measured.segments;
      eng.totalDist = measured.totalDist;
      eng.duration = 5200; // 5.2s smooth calibration + signature playback
      eng.startPoint = { ...eng.curPos };

      if (eng.reduced && !forcePlay) {
        eng.elapsed = eng.duration;
        eng.mode = "done";
        setMode("done");
        renderTimelineAt(eng.duration);
        return;
      }

      eng.elapsed = 0;
      eng.mode = "playing";
      setMode("playing");
      renderTimelineAt(0);
      if (eng.visible && !document.hidden) {
        scheduleLoop();
      }
    },
    [measureGroupTimeline, renderTimelineAt, scheduleLoop, stopLoop]
  );

  // Toggle Pause / Resume / Replay for signature mode
  const toggleSignaturePlayback = useCallback(() => {
    const eng = engineRef.current;
    if (eng.mode === "playing") {
      stopLoop();
      eng.mode = "paused";
      setMode("paused");
      paintMechanism(
        eng.curPos.x,
        eng.curPos.y,
        "paused",
        eng.activeTimeline.length,
        eng.activeTimeline.length
      );
      return;
    }
    if (eng.mode === "paused") {
      eng.mode = "playing";
      setMode("playing");
      scheduleLoop();
      return;
    }
    // User explicitly requested replay — allow playback even when reducedMotion is active
    replaySignature(true);
  }, [paintMechanism, replaySignature, scheduleLoop, stopLoop]);

  // Enter manual sketch mode (preserves original signature safely for later restore)
  const enterSketchMode = useCallback(() => {
    const eng = engineRef.current;
    stopLoop();
    eng.startedSignature = true;
    eng.pointerId = null;
    eng.activePoints = [];
    eng.mode = "sketch";
    setMode("sketch");

    if (liveStrokeRef.current) {
      liveStrokeRef.current.removeAttribute("d");
    }

    // Ensure any previously drawn manual strokes show completely
    if (sketchGroupRef.current) {
      Array.from(sketchGroupRef.current.querySelectorAll("path")).forEach((path) => {
        setPathStrokeDash(path, "");
      });
    }

    const strokes = eng.sketchStrokes;
    if (strokes.length > 0) {
      const lastStroke = strokes[strokes.length - 1];
      const lastPt = lastStroke.points[lastStroke.points.length - 1] || HOME_POSITION;
      paintMechanism(lastPt.x, lastPt.y, "ready", strokes.length, strokes.length);
    } else {
      paintMechanism(HOME_POSITION.x, HOME_POSITION.y, "ready", 0, 0);
    }
  }, [paintMechanism, stopLoop]);

  // Restore original Nguyen Anh lettering cleanly
  const restoreSignature = useCallback(() => {
    const eng = engineRef.current;
    stopLoop();
    eng.pointerId = null;
    eng.activePoints = [];
    if (liveStrokeRef.current) liveStrokeRef.current.removeAttribute("d");

    const measured = measureGroupTimeline(inkGroupRef.current);
    eng.activeTimeline = measured.segments;
    eng.totalDist = measured.totalDist;
    eng.duration = 5200;
    eng.elapsed = eng.duration;
    eng.mode = "done";
    setMode("done");
    renderTimelineAt(eng.duration);
  }, [measureGroupTimeline, renderTimelineAt, stopLoop]);

  // Undo last completed visitor stroke
  const undoSketch = useCallback(() => {
    const eng = engineRef.current;
    stopLoop();
    eng.pointerId = null;
    eng.activePoints = [];
    if (liveStrokeRef.current) liveStrokeRef.current.removeAttribute("d");

    if (eng.mode === "sketch-playing" || eng.mode === "sketch-paused") {
      eng.mode = "sketch";
      setMode("sketch");
    }

    if (sketchGroupRef.current) {
      Array.from(sketchGroupRef.current.querySelectorAll("path")).forEach((path) => {
        setPathStrokeDash(path, "");
      });
    }

    setSketchStrokes((prev) => {
      if (prev.length === 0) return prev;
      const next = prev.slice(0, -1);
      eng.sketchStrokes = next;
      eng.totalPointCount = next.reduce((acc, s) => acc + s.points.length, 0);
      const lastPt =
        next.length > 0
          ? next[next.length - 1].points[next[next.length - 1].points.length - 1]
          : HOME_POSITION;
      paintMechanism(lastPt.x, lastPt.y, "ready", next.length, next.length);
      return next;
    });
  }, [paintMechanism, stopLoop]);

  // Clear all visitor strokes cleanly
  const clearSketch = useCallback(() => {
    const eng = engineRef.current;
    stopLoop();
    eng.pointerId = null;
    eng.activePoints = [];
    eng.totalPointCount = 0;
    eng.sketchStrokes = [];
    if (liveStrokeRef.current) liveStrokeRef.current.removeAttribute("d");

    eng.mode = "sketch";
    setMode("sketch");
    setSketchStrokes([]);
    paintMechanism(HOME_POSITION.x, HOME_POSITION.y, "ready", 0, 0);
  }, [paintMechanism, stopLoop]);

  // Physically replay visitor-drawn strokes using actual pulleys, cables & pen lifts
  const toggleSketchReplay = useCallback(() => {
    const eng = engineRef.current;
    if (eng.sketchStrokes.length === 0) return;

    if (eng.mode === "sketch-playing") {
      stopLoop();
      eng.mode = "sketch-paused";
      setMode("sketch-paused");
      paintMechanism(
        eng.curPos.x,
        eng.curPos.y,
        "paused",
        eng.sketchStrokes.length,
        eng.sketchStrokes.length
      );
      return;
    }

    if (eng.mode === "sketch-paused") {
      eng.mode = "sketch-playing";
      setMode("sketch-playing");
      scheduleLoop();
      return;
    }

    stopLoop();
    eng.pointerId = null;
    eng.activePoints = [];
    if (liveStrokeRef.current) liveStrokeRef.current.removeAttribute("d");

    const measured = measureGroupTimeline(sketchGroupRef.current);
    if (measured.segments.length === 0) return;

    eng.activeTimeline = measured.segments;
    eng.totalDist = measured.totalDist;
    // Scale replay duration proportionally (1.8s .. 6.2s) based on drawn path length
    eng.duration = Math.round(
      CALIBRATION_MS + Math.min(5800, Math.max(1400, measured.totalDist * 1.45))
    );
    eng.startPoint = { ...eng.curPos };
    eng.elapsed = 0;
    eng.mode = "sketch-playing";
    setMode("sketch-playing");
    renderTimelineAt(0);
    if (eng.visible && !document.hidden) {
      scheduleLoop();
    }
  }, [measureGroupTimeline, paintMechanism, renderTimelineAt, scheduleLoop, stopLoop]);

  // User-initiated client-side PNG download
  const downloadSketchPng = useCallback(() => {
    const eng = engineRef.current;
    const isManual =
      eng.mode === "sketch" || eng.mode === "sketch-playing" || eng.mode === "sketch-paused";
    const source = isManual && eng.sketchStrokes.length > 0 ? eng.sketchStrokes : SIGNATURE_STROKES;
    return exportPlotterPng({
      strokes: source,
      filename: "nguyenanh-plotter-sketch.png",
    });
  }, []);

  // Main lifecycle: IntersectionObserver, document.hidden, reducedMotion, and SVG pointer drawing
  useEffect(() => {
    const footer = footerRef.current;
    const svg = svgRef.current;
    if (!footer || !svg) return undefined;

    const eng = engineRef.current;

    // Initial static pose (completed signature settled until first viewport entry)
    const initial = measureGroupTimeline(inkGroupRef.current);
    eng.activeTimeline = initial.segments;
    eng.totalDist = initial.totalDist;
    eng.duration = 5200;
    eng.elapsed = eng.duration;
    renderTimelineAt(eng.duration);

    function mapClientToSvg(clientX, clientY) {
      const ctm = svg.getScreenCTM();
      if (!ctm) return null;
      const pt = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
      return clampBedPoint(pt.x, pt.y);
    }

    function commitActiveStroke() {
      if (eng.activePoints.length === 0) return;
      const pts = eng.activePoints;
      const newStroke = {
        id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        points: pts,
        d: pointsToSvgPath(pts),
        color: eng.inkColor,
        width: eng.strokeWidth,
      };
      eng.activePoints = [];
      if (liveStrokeRef.current) {
        liveStrokeRef.current.removeAttribute("d");
      }
      setSketchStrokes((prev) => {
        const next = [...prev, newStroke];
        eng.sketchStrokes = next;
        const lastPt = pts[pts.length - 1];
        paintMechanism(lastPt.x, lastPt.y, "ready", next.length, next.length);
        return next;
      });
    }

    function onPointerDown(event) {
      if (eng.mode !== "sketch" && eng.mode !== "sketch-playing" && eng.mode !== "sketch-paused") {
        return;
      }
      if (eng.pointerId !== null) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      // Interrupt any active sketch replay cleanly if visitor starts drawing directly
      if (eng.mode === "sketch-playing" || eng.mode === "sketch-paused") {
        stopLoop();
        eng.mode = "sketch";
        setMode("sketch");
        if (sketchGroupRef.current) {
          Array.from(sketchGroupRef.current.querySelectorAll("path")).forEach((path) => {
            path.style.strokeDasharray = "";
            path.style.strokeDashoffset = "";
          });
        }
      }

      if (eng.totalPointCount >= MAX_TOTAL_POINTS) return;

      const mapped = mapClientToSvg(event.clientX, event.clientY);
      if (!mapped) return;

      eng.pointerId = event.pointerId;
      try {
        svg.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failure on synthetic/non-capturable events
      }

      eng.activePoints = [mapped];
      eng.totalPointCount += 1;

      const livePath = liveStrokeRef.current;
      if (livePath) {
        livePath.setAttribute("stroke", eng.inkColor);
        livePath.setAttribute("stroke-width", String(eng.strokeWidth));
        livePath.setAttribute("d", pointsToSvgPath(eng.activePoints));
      }
      paintMechanism(
        mapped.x,
        mapped.y,
        "manual",
        eng.sketchStrokes.length + 1,
        eng.sketchStrokes.length + 1
      );
    }

    function onPointerMove(event) {
      if (eng.pointerId !== event.pointerId) return;
      if (eng.totalPointCount >= MAX_TOTAL_POINTS) return;

      const mapped = mapClientToSvg(event.clientX, event.clientY);
      if (!mapped) return;

      const pts = eng.activePoints;
      const last = pts[pts.length - 1];
      if (last && Math.hypot(mapped.x - last.x, mapped.y - last.y) < MIN_SAMPLE_DIST) {
        return;
      }

      pts.push(mapped);
      eng.totalPointCount += 1;

      const livePath = liveStrokeRef.current;
      if (livePath) {
        livePath.setAttribute("d", pointsToSvgPath(pts));
      }
      paintMechanism(
        mapped.x,
        mapped.y,
        "manual",
        eng.sketchStrokes.length + 1,
        eng.sketchStrokes.length + 1
      );
    }

    function onPointerEnd(event) {
      if (eng.pointerId !== event.pointerId) return;
      eng.pointerId = null;
      if (svg.hasPointerCapture?.(event.pointerId)) {
        try {
          svg.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore release errors
        }
      }
      commitActiveStroke();
    }

    function syncVisibility() {
      if (!eng.visible || document.hidden) {
        stopLoop();
        return;
      }
      if (!eng.startedSignature) {
        eng.startedSignature = true;
        if (eng.reduced) {
          eng.elapsed = eng.duration;
          eng.mode = "done";
          setMode("done");
          renderTimelineAt(eng.duration);
        } else {
          eng.elapsed = 0;
          eng.startPoint = { ...HOME_POSITION };
          eng.mode = "playing";
          setMode("playing");
          renderTimelineAt(0);
          scheduleLoop();
        }
        return;
      }
      if (eng.mode === "playing" || eng.mode === "sketch-playing") {
        scheduleLoop();
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.12);
        eng.visible = nextVisible;
        setInView(nextVisible);
        syncVisibility();
      },
      { threshold: [0, 0.12, 0.25] }
    );

    io.observe(footer);
    document.addEventListener("visibilitychange", syncVisibility);
    svg.addEventListener("pointerdown", onPointerDown);
    svg.addEventListener("pointermove", onPointerMove);
    svg.addEventListener("pointerup", onPointerEnd);
    svg.addEventListener("pointercancel", onPointerEnd);
    svg.addEventListener("lostpointercapture", onPointerEnd);

    return () => {
      stopLoop();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      svg.removeEventListener("pointerdown", onPointerDown);
      svg.removeEventListener("pointermove", onPointerMove);
      svg.removeEventListener("pointerup", onPointerEnd);
      svg.removeEventListener("pointercancel", onPointerEnd);
      svg.removeEventListener("lostpointercapture", onPointerEnd);
      // Privacy hygiene: clear visitor drawing points from memory on permanent unmount
      eng.activePoints = [];
      eng.sketchStrokes = [];
    };
  }, [measureGroupTimeline, paintMechanism, renderTimelineAt, scheduleLoop, stopLoop]);

  // React to dynamic reduced-motion toggle without full page reload
  useEffect(() => {
    const eng = engineRef.current;
    if (reducedMotion && eng.mode === "playing") {
      stopLoop();
      eng.elapsed = eng.duration;
      eng.mode = "done";
      renderTimelineAt(eng.duration);
      queueMicrotask(() => setMode("done"));
    }
  }, [reducedMotion, renderTimelineAt, stopLoop]);

  // Refresh localized telemetry text when VI/EN switches while idle
  useEffect(() => {
    const eng = engineRef.current;
    const isManual =
      eng.mode === "sketch" || eng.mode === "sketch-playing" || eng.mode === "sketch-paused";
    const strokeTotal = isManual ? eng.sketchStrokes.length : SIGNATURE_STROKES.length;
    const stateMap = {
      playing: "down",
      paused: "paused",
      done: "complete",
      sketch: "ready",
      "sketch-playing": "down",
      "sketch-paused": "paused",
    };
    paintMechanism(
      eng.curPos.x,
      eng.curPos.y,
      stateMap[eng.mode] || "ready",
      strokeTotal,
      strokeTotal
    );
  }, [vi, paintMechanism]);

  return {
    footerRef,
    svgRef,
    inkGroupRef,
    sketchGroupRef,
    liveStrokeRef,
    penGroupRef,
    leftCableRef,
    rightCableRef,
    leftWheelRef,
    rightWheelRef,
    telemetryCoordRef,
    telemetryStateRef,
    telemetryStrokeRef,
    state: {
      mode,
      inView,
      reducedMotion,
      inkColor,
      strokeWidth,
      sketchStrokes,
    },
    actions: {
      setInkColor,
      setStrokeWidth,
      toggleSignaturePlayback,
      enterSketchMode,
      restoreSignature,
      undoSketch,
      clearSketch,
      toggleSketchReplay,
      downloadSketchPng,
    },
  };
}
