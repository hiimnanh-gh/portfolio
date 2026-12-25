// Shared motion constants, math utilities, and a singleton passive scroll coordinator.
// Drives scroll velocity, direction, and damping with zero React re-renders per scroll frame.

export const MOTION_DURATION = {
  instant: 140,
  action: 340,
  typography: 760,
  section: 820,
  assembly: 1350,
};

export const MOTION_EASE = {
  enter: "cubic-bezier(0.16, 1, 0.3, 1)",
  exit: "cubic-bezier(0.4, 0, 1, 1)",
  snappy: "cubic-bezier(0.2, 0, 0, 1)",
  mechanical: "cubic-bezier(0.22, 1, 0.36, 1)",
};

export function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

export function smoothstep(value) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Frame-rate-independent exponential smoothing factor.
 * Ensures velocity damping behaves consistently on 60Hz, 120Hz, and 144Hz screens.
 */
export function damp(current, target, lambda, dtSeconds) {
  return current + (target - current) * (1 - Math.exp(-lambda * dtSeconds));
}

// Singleton scroll physics state shared across ChapterFlow ribbons and scroll-reactive cues.
const subscribers = new Set();
const snapshot = {
  scrollY: 0,
  prevScrollY: 0,
  direction: 1, // +1 scrolling down, -1 scrolling up
  velocity: 0, // px / second, clamped
  impulse: 0, // normalized damped velocity [-1, 1]
  viewportW: 1440,
  viewportH: 900,
};

let listening = false;
let rafId = 0;
let lastFrameTime = 0;
let lastScrollTime = 0;
let rawVelocity = 0;

function readViewport() {
  if (typeof window === "undefined") return;
  snapshot.viewportW = window.innerWidth;
  snapshot.viewportH = window.innerHeight;
  snapshot.scrollY = window.scrollY;
}

function notifySubscribers() {
  for (const fn of subscribers) {
    fn(snapshot);
  }
}

function stepDecay(now) {
  rafId = 0;
  if (document.hidden || subscribers.size === 0) {
    rawVelocity = 0;
    snapshot.velocity = 0;
    snapshot.impulse = 0;
    lastFrameTime = 0;
    return;
  }

  const dt = lastFrameTime ? Math.min(0.064, (now - lastFrameTime) / 1000) : 0.016;
  lastFrameTime = now;

  // Decay raw velocity promptly once scroll events stop arriving (> 48ms idle)
  if (now - lastScrollTime > 48) {
    rawVelocity = damp(rawVelocity, 0, 11, dt);
  }

  snapshot.velocity = damp(snapshot.velocity, rawVelocity, 12, dt);
  const targetImpulse = clamp(snapshot.velocity / 1850, -1, 1);
  snapshot.impulse = damp(snapshot.impulse, targetImpulse, 10, dt);

  notifySubscribers();

  if (Math.abs(snapshot.impulse) > 0.004 || Math.abs(rawVelocity) > 8) {
    rafId = requestAnimationFrame(stepDecay);
  } else {
    rawVelocity = 0;
    snapshot.velocity = 0;
    snapshot.impulse = 0;
    lastFrameTime = 0;
    notifySubscribers();
  }
}

function onNativeScroll() {
  const now = performance.now();
  const nextY = window.scrollY;
  const dy = nextY - snapshot.scrollY;
  const dt = lastScrollTime ? Math.max(8, Math.min(100, now - lastScrollTime)) : 16;

  snapshot.prevScrollY = snapshot.scrollY;
  snapshot.scrollY = nextY;
  if (dy !== 0) {
    snapshot.direction = dy > 0 ? 1 : -1;
    const instantVel = (dy / dt) * 1000;
    rawVelocity = clamp(instantVel, -2400, 2400);
  }
  lastScrollTime = now;

  if (!rafId && !document.hidden) {
    lastFrameTime = now;
    rafId = requestAnimationFrame(stepDecay);
  }
  notifySubscribers();
}

function onViewportResize() {
  readViewport();
  notifySubscribers();
}

function onVisibilityChange() {
  if (document.hidden && rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
    rawVelocity = 0;
    snapshot.velocity = 0;
    snapshot.impulse = 0;
    lastFrameTime = 0;
  }
}

function startListening() {
  if (listening || typeof window === "undefined") return;
  listening = true;
  readViewport();
  snapshot.prevScrollY = snapshot.scrollY;
  window.addEventListener("scroll", onNativeScroll, { passive: true });
  window.addEventListener("resize", onViewportResize, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
}

function stopListening() {
  if (!listening || typeof window === "undefined") return;
  listening = false;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  window.removeEventListener("scroll", onNativeScroll);
  window.removeEventListener("resize", onViewportResize);
  document.removeEventListener("visibilitychange", onVisibilityChange);
  rawVelocity = 0;
  snapshot.velocity = 0;
  snapshot.impulse = 0;
  lastFrameTime = 0;
}

export function getScrollMotionSnapshot() {
  if (typeof window !== "undefined" && !listening) {
    readViewport();
  }
  return snapshot;
}

/**
 * Subscribe imperatively to shared passive scroll motion state.
 * Listeners run outside React state to guarantee zero scroll-driven React re-renders.
 */
export function subscribeScrollMotion(listener) {
  subscribers.add(listener);
  if (subscribers.size === 1) startListening();
  return () => {
    subscribers.delete(listener);
    if (subscribers.size === 0) stopListening();
  };
}
