/**
 * Shared, lazily initialized browser-native Web Audio synthesizer for the Creative Studio.
 * - Never initializes an AudioContext during initial page load.
 * - Never requests microphone input or external audio samples.
 * - Enforces bounded polyphony (MAX_VOICES = 8) with voice stealing and click-free envelopes.
 * - Exposes a live AnalyserNode for real audio-reactive visualizations.
 */

export const MAX_VOICES = 8;

function makeSoftClipCurve(amount = 14) {
  const samples = 256;
  const curve = new Float32Array(samples);
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

export function createMusicAudioEngine() {
  let ctx = null;
  let masterGain = null;
  let compressor = null;
  let analyser = null;
  let noiseBuffer = null;
  let electricCurve = null;

  let volume = 0.55;
  let muted = false;
  let initialized = false;
  let unavailable = false;

  // Map<voiceId, { stop: (immediate?) => void, startedAt: number, sustained: boolean }>
  const activeVoices = new Map();

  function getAudioCtor() {
    if (typeof window === "undefined") return null;
    return window.AudioContext || window.webkitAudioContext || null;
  }

  function applyMasterGain() {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const target = muted ? 0.0001 : Math.max(0.0001, Math.min(0.85, volume));
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(target, now, 0.015);
  }

  function ensureNoiseBuffer(audioCtx) {
    if (noiseBuffer && noiseBuffer.sampleRate === audioCtx.sampleRate) return noiseBuffer;
    const length = Math.floor(audioCtx.sampleRate * 0.25);
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return noiseBuffer;
  }

  async function init() {
    const Ctor = getAudioCtor();
    if (!Ctor) {
      unavailable = true;
      return { ok: false, reason: "unsupported" };
    }
    try {
      if (!ctx || ctx.state === "closed") {
        ctx = new Ctor();
        masterGain = ctx.createGain();
        compressor = ctx.createDynamicsCompressor();
        analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.82;

        compressor.threshold.value = -14;
        compressor.knee.value = 18;
        compressor.ratio.value = 6;
        compressor.attack.value = 0.004;
        compressor.release.value = 0.14;

        masterGain.gain.value = muted ? 0.0001 : volume;
        masterGain.connect(compressor);
        compressor.connect(analyser);
        analyser.connect(ctx.destination);
        electricCurve = makeSoftClipCurve(16);
      }
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      initialized = true;
      unavailable = false;
      applyMasterGain();
      return { ok: true, state: ctx.state };
    } catch {
      unavailable = true;
      return { ok: false, reason: "init-failed" };
    }
  }

  function evictIfNeeded() {
    if (activeVoices.size < MAX_VOICES) return;
    let oldestKey = null;
    let oldestTime = Infinity;
    for (const [k, v] of activeVoices.entries()) {
      if (v.startedAt < oldestTime) {
        oldestTime = v.startedAt;
        oldestKey = k;
      }
    }
    if (oldestKey !== null) {
      const voice = activeVoices.get(oldestKey);
      voice?.stop(true);
      activeVoices.delete(oldestKey);
    }
  }

  function registerVoice(voiceId, stopFn) {
    if (activeVoices.has(voiceId)) {
      activeVoices.get(voiceId)?.stop(true);
      activeVoices.delete(voiceId);
    }
    evictIfNeeded();
    activeVoices.set(voiceId, {
      stop: stopFn,
      startedAt: performance.now(),
      sustained: false,
    });
  }

  function playPianoNote(voiceId, frequency, { sustain = false } = {}) {
    if (!ctx || !masterGain || muted || ctx.state !== "running") return false;
    const now = ctx.currentTime;

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(6200, frequency * 6.5), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(700, frequency * 2.2), now + 1.1);

    const osc1 = ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(frequency, now);

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(frequency * 2, now);

    const h2Gain = ctx.createGain();
    h2Gain.gain.setValueAtTime(0.18, now);
    h2Gain.gain.exponentialRampToValueAtTime(0.02, now + 0.65);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.009);
    env.gain.exponentialRampToValueAtTime(sustain ? 0.095 : 0.055, now + 0.35);

    osc1.connect(filter);
    osc2.connect(h2Gain);
    h2Gain.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    let stopped = false;
    const maxEnd = now + (sustain ? 3.2 : 1.8);

    function cleanup() {
      try {
        osc1.disconnect();
        osc2.disconnect();
        h2Gain.disconnect();
        filter.disconnect();
        env.disconnect();
      } catch {
        // Nodes may already be disconnected.
      }
      if (activeVoices.get(voiceId)?.stop === stopVoice) {
        activeVoices.delete(voiceId);
      }
    }

    function stopVoice(immediate = false) {
      if (stopped || !ctx) return;
      stopped = true;
      const t = ctx.currentTime;
      const release = immediate ? 0.03 : sustain ? 0.42 : 0.14;
      env.gain.cancelScheduledValues(t);
      env.gain.setValueAtTime(Math.max(0.0001, env.gain.value), t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + release);
      try {
        osc1.stop(t + release + 0.02);
        osc2.stop(t + release + 0.02);
      } catch {
        // Already stopped.
      }
    }

    osc1.onended = cleanup;
    osc1.start(now);
    osc2.start(now);
    osc1.stop(maxEnd);
    osc2.stop(maxEnd);

    registerVoice(voiceId, stopVoice);
    return true;
  }

  function releaseNote(voiceId, { sustain = false } = {}) {
    const entry = activeVoices.get(voiceId);
    if (!entry) return;
    if (sustain) {
      entry.sustained = true;
      return;
    }
    entry.stop(false);
  }

  function releaseSustained() {
    for (const [id, entry] of activeVoices.entries()) {
      if (entry.sustained) {
        entry.stop(false);
        activeVoices.delete(id);
      }
    }
  }

  function playGuitarPluck(voiceId, frequency, { timbre = "acoustic" } = {}) {
    if (!ctx || !masterGain || muted || ctx.state !== "running") return false;
    const now = ctx.currentTime;
    const isElectric = timbre === "electric";

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = isElectric ? 2.4 : 1.2;
    filter.frequency.setValueAtTime(isElectric ? Math.min(4400, frequency * 9) : Math.min(5200, frequency * 8), now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(380, frequency * (isElectric ? 2.6 : 1.7)),
      now + (isElectric ? 1.8 : 0.95)
    );

    const oscMain = ctx.createOscillator();
    oscMain.type = "sawtooth";
    oscMain.frequency.setValueAtTime(frequency, now);

    const oscBody = ctx.createOscillator();
    oscBody.type = "triangle";
    oscBody.frequency.setValueAtTime(frequency * (isElectric ? 1.003 : 2), now);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(isElectric ? 0.45 : 0.22, now);

    // Subtle pick transient
    const pick = ctx.createBufferSource();
    pick.buffer = ensureNoiseBuffer(ctx);
    const pickFilter = ctx.createBiquadFilter();
    pickFilter.type = "bandpass";
    pickFilter.frequency.value = isElectric ? 2400 : 1900;
    const pickGain = ctx.createGain();
    pickGain.gain.setValueAtTime(isElectric ? 0.08 : 0.14, now);
    pickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    const duration = isElectric ? 2.4 : 1.6;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(isElectric ? 0.2 : 0.24, now + 0.007);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscMain.connect(filter);
    oscBody.connect(bodyGain);
    bodyGain.connect(filter);
    pick.connect(pickFilter);
    pickFilter.connect(pickGain);
    pickGain.connect(filter);

    let shaper = null;
    if (isElectric && electricCurve) {
      shaper = ctx.createWaveShaper();
      shaper.curve = electricCurve;
      shaper.oversample = "2x";
      filter.connect(shaper);
      shaper.connect(env);
    } else {
      filter.connect(env);
    }
    env.connect(masterGain);

    let stopped = false;
    function cleanup() {
      try {
        oscMain.disconnect();
        oscBody.disconnect();
        bodyGain.disconnect();
        pick.disconnect();
        pickFilter.disconnect();
        pickGain.disconnect();
        filter.disconnect();
        shaper?.disconnect();
        env.disconnect();
      } catch {
        // Already cleaned up.
      }
      if (activeVoices.get(voiceId)?.stop === stopVoice) {
        activeVoices.delete(voiceId);
      }
    }

    function stopVoice(immediate = false) {
      if (stopped || !ctx) return;
      stopped = true;
      const t = ctx.currentTime;
      const rel = immediate ? 0.025 : 0.12;
      env.gain.cancelScheduledValues(t);
      env.gain.setValueAtTime(Math.max(0.0001, env.gain.value), t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + rel);
      try {
        oscMain.stop(t + rel + 0.02);
        oscBody.stop(t + rel + 0.02);
      } catch {
        // Already stopped.
      }
    }

    oscMain.onended = cleanup;
    oscMain.start(now);
    oscBody.start(now);
    pick.start(now);
    pick.stop(now + 0.04);
    oscMain.stop(now + duration + 0.04);
    oscBody.stop(now + duration + 0.04);

    registerVoice(voiceId, stopVoice);
    return true;
  }

  function playPercussion(zone, scheduledTime = null) {
    if (!ctx || !masterGain || muted || ctx.state !== "running") return false;
    const now = scheduledTime !== null ? Math.max(ctx.currentTime, scheduledTime) : ctx.currentTime;
    const voiceId = `perc-${zone}-${Math.round(now * 1000)}`;

    if (zone === "bass") {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(128, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.45, now + 0.005);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(env);
      env.connect(masterGain);
      osc.onended = () => {
        osc.disconnect();
        env.disconnect();
        activeVoices.delete(voiceId);
      };
      osc.start(now);
      osc.stop(now + 0.3);
      registerVoice(voiceId, () => {
        try { osc.stop(); } catch { /* noop */ }
      });
      return true;
    }

    if (zone === "tone") {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
      filter.type = "bandpass";
      filter.frequency.value = 340;
      filter.Q.value = 1.6;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.34, now + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      osc.connect(filter);
      filter.connect(env);
      env.connect(masterGain);
      osc.onended = () => {
        osc.disconnect();
        filter.disconnect();
        env.disconnect();
        activeVoices.delete(voiceId);
      };
      osc.start(now);
      osc.stop(now + 0.2);
      registerVoice(voiceId, () => {
        try { osc.stop(); } catch { /* noop */ }
      });
      return true;
    }

    // Slap: crisp wooden snare-like bandpass noise burst
    const src = ctx.createBufferSource();
    src.buffer = ensureNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1650, now);
    bp.Q.value = 1.2;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    src.connect(bp);
    bp.connect(env);
    env.connect(masterGain);
    src.onended = () => {
      src.disconnect();
      bp.disconnect();
      env.disconnect();
      activeVoices.delete(voiceId);
    };
    src.start(now);
    src.stop(now + 0.14);
    registerVoice(voiceId, () => {
      try { src.stop(); } catch { /* noop */ }
    });
    return true;
  }

  function stopAllVoices() {
    for (const entry of activeVoices.values()) {
      entry.stop(true);
    }
    activeVoices.clear();
  }

  function setVolume(nextVol) {
    const n = Number(nextVol);
    if (!Number.isFinite(n)) return;
    volume = Math.max(0, Math.min(0.85, n));
    applyMasterGain();
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    if (muted) stopAllVoices();
    applyMasterGain();
  }

  function dispose() {
    stopAllVoices();
    const prev = ctx;
    ctx = null;
    masterGain = null;
    compressor = null;
    analyser = null;
    initialized = false;
    prev?.close().catch(() => {});
  }

  return {
    init,
    playPianoNote,
    releaseNote,
    releaseSustained,
    playGuitarPluck,
    playPercussion,
    stopAllVoices,
    setVolume,
    setMuted,
    dispose,
    getAnalyser: () => analyser,
    getCurrentTime: () => ctx?.currentTime ?? 0,
    getStatus: () => ({
      initialized,
      unavailable,
      muted,
      volume,
      activeVoiceCount: activeVoices.size,
      contextState: ctx?.state ?? "idle",
    }),
  };
}
