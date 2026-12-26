// Single, short frequency sweeps. Times in seconds, frequencies in Hz.
const cues = {
  enable: [410, 940, 0.14],
  navigate: [320, 620, 0.105],
  open: [520, 780, 0.065],
  close: [650, 390, 0.065],
  select: [840, 590, 0.042],
};

export function createInterfaceAudio(onError) {
  let context;
  let last = -Infinity;

  function stop() {
    const previous = context;
    context = undefined;
    previous?.close().catch(() => {});
    last = -Infinity;
  }

  async function play(cue) {
    const time = performance.now();
    if (document.hidden || time - last < 75) return;
    last = time;
    let active;
    try {
      active = context ??= new AudioContext();
      if (active.state !== "running") await active.resume();
      // A tab change, mute or newer gesture can supersede a pending resume.
      if (context !== active || document.hidden || last !== time) return;
      const [start, end, length] = cues[cue];
      const now = active.currentTime;
      const tone = active.createOscillator();
      const volume = active.createGain();
      tone.frequency.setValueAtTime(start, now);
      tone.frequency.exponentialRampToValueAtTime(end, now + length);
      volume.gain.setValueAtTime(0, now);
      volume.gain.linearRampToValueAtTime(0.035, now + 0.005);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + length);
      tone.connect(volume);
      volume.connect(active.destination);
      tone.onended = () => {
        tone.disconnect();
        volume.disconnect();
      };
      tone.start(now);
      tone.stop(now + length);
    } catch {
      if (active !== context) return;
      stop();
      onError();
    }
  }

  return { play, stop };
}

export function getInteractionCue(event) {
  if (!event.isTrusted || event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.altKey || event.shiftKey || event.target.closest("[data-ui-silent]")) return;
  const control = event.target.closest("a[href], button, [role='tab'], [role='switch']");
  if (!control || control.matches(":disabled, [aria-disabled='true']")) return;
  if (control.matches("a")) {
    if (control.origin === location.origin && control.pathname !== location.pathname &&
        !control.target && !control.hasAttribute("download")) return "navigate";
    return;
  }
  if (control.hasAttribute("aria-expanded")) {
    return control.getAttribute("aria-expanded") === "true" ? "close" : "open";
  }
  if (control.matches("[aria-pressed], [aria-checked], [role='tab']")) return "select";
}
