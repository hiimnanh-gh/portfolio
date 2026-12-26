// Served inline only by Vite preview at /?vitals=1. No network reporting.
(() => {
  if (!window.PerformanceObserver) return;
  const observe = (type, read, options = {}) => {
    if (!PerformanceObserver.supportedEntryTypes.includes(type)) return;
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) read(entry);
    }).observe({ type, buffered: true, ...options });
  };
  const report = (metric, value) => console.log("[vitals]", metric, value);
  observe("largest-contentful-paint", entry => report("LCP ms", Math.round(entry.startTime)));
  let start = -Infinity, previous = -Infinity, score = 0, peak = 0;
  observe("layout-shift", entry => {
    if (entry.hadRecentInput) return;
    const time = entry.startTime;
    if (time - previous >= 1000 || time - start >= 5000) {
      start = time;
      score = 0;
    }
    previous = time;
    score += entry.value;
    if (score > peak) {
      peak = score;
      report("CLS", peak.toFixed(4));
    }
  });
  observe("event", entry => {
    if (entry.interactionId) report(entry.name + " ms", entry.duration);
  }, { durationThreshold: 16 });
  observe("resource", entry => {
    const file = new URL(entry.name).pathname.split("/").pop();
    if (/^(EducationSection|particleEngine)-/.test(file)) report("loaded", file);
  });
  window.addEventListener("load", () => report("load CLS", peak.toFixed(4)), { once: true });
})();
