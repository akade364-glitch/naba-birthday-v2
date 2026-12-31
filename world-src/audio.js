/**
 * Minimal procedural Web Audio soundscape for the silent 3D prototype.
 * Starts silent until toggled on via the top-right speaker icon.
 */
export function createWorldAudio() {
  let ctx = null;
  let masterGain = null;
  let padGain = null;
  let enabled = false;
  let padStarted = false;

  function ensureContext() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);
    padGain = ctx.createGain();
    padGain.gain.value = 0.14;
    padGain.connect(masterGain);
  }

  function startPad() {
    if (!ctx || padStarted) return;
    padStarted = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.connect(padGain);

    // Warm soft Fmaj9 nocturne pad
    [174.61, 220.0, 261.63, 329.63].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (i - 1.5) * 4;
      g.gain.value = i === 0 ? 0.22 : 0.10;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    });
  }

  function toggle() {
    ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    enabled = !enabled;
    if (enabled) startPad();
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(enabled ? 0.55 : 0.0001, now + 0.35);
    return enabled;
  }

  function playChime(pitch = 587.33) {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.16, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 1.45);
  }

  function playWhoosh() {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    const bufSize = Math.floor(ctx.sampleRate * 0.7);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * 0.45;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.6;
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(220, now + 0.65);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.24, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    src.start(now);
    src.stop(now + 0.7);
  }

  function playLanternArp() {
    if (!enabled || !ctx) return;
    [349.23, 440.0, 523.25, 659.25].forEach((f, idx) => {
      setTimeout(() => playChime(f), idx * 75);
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden && ctx.state === 'running') ctx.suspend().catch(() => {});
    else if (!document.hidden && enabled && ctx.state === 'suspended') ctx.resume().catch(() => {});
  });

  return {
    toggle,
    isEnabled: () => enabled,
    playChime,
    playWhoosh,
    playLanternArp
  };
}
