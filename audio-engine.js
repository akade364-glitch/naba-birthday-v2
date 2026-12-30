/**
 * Shared Web Audio Engine (iOS Safari safe GainNode + Limiter + trackToken race guard)
 * - Routes all 4 music tracks through MediaElementAudioSourceNode -> per-track GainNode -> Limiter
 * - Global mute toggle covering both music and SFX
 * - Document visibilitychange pause/resume
 * - Lazy-loaded real earshot cat/purr & cat/meow buffers with positive-phase Web Audio fallback
 */

export const TRACK_DEFS = [
  { id: 'warm', src: 'audio/warm_ambient.mp3' },
  { id: 'joy', src: 'audio/birthday_joy.mp3' },
  { id: 'kurdish', src: 'audio/kurdish_pus_u_pelas.mp3' },
  { id: 'english', src: 'audio/english_sweater_weather.mp3' }
];

export function createAudioEngine(onStateChange = () => {}, initialTrackId = 'warm') {
  let audioCtx = null;
  let masterGain = null;
  let musicBus = null;
  let sfxBus = null;
  let limiter = null;

  let isPlaying = false;
  let isMuted = false;
  let manualTrackLock = false;
  let activeTrackId = TRACK_DEFS.some((t) => t.id === initialTrackId) ? initialTrackId : 'warm';
  let trackToken = 0;
  let resumeOnVisible = false;

  const trackNodes = {}; // id -> { el, gain, source, wired }
  const sfxBuffers = { purr: null, meow: null };
  let sfxLoadPromise = null;

  function ensureContext() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
      limiter = audioCtx.createDynamicsCompressor();
      limiter.threshold.value = -2;
      limiter.knee.value = 6;
      limiter.ratio.value = 12;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.15;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 1;

      musicBus = audioCtx.createGain();
      musicBus.gain.value = 0.82;

      sfxBus = audioCtx.createGain();
      sfxBus.gain.value = 0.9;

      musicBus.connect(limiter);
      sfxBus.connect(limiter);
      limiter.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      // Wire any already-created track elements through GainNode (supports iOS Safari volume fades)
      Object.values(trackNodes).forEach(wireTrackElement);
      preloadCatSfx();
    } catch {
      audioCtx = null;
    }
    return audioCtx;
  }

  function wireTrackElement(entry) {
    if (!audioCtx || entry.wired) return;
    try {
      entry.source = audioCtx.createMediaElementSource(entry.el);
      entry.gain = audioCtx.createGain();
      entry.gain.gain.value = 0;
      entry.source.connect(entry.gain);
      entry.gain.connect(musicBus);
      entry.el.volume = 1; // Volume controlled exclusively by GainNode
      entry.wired = true;
    } catch {
      entry.wired = false;
    }
  }

  function ensureTrack(id) {
    if (trackNodes[id]) return trackNodes[id];
    const def = TRACK_DEFS.find((t) => t.id === id) || TRACK_DEFS[0];
    const el = new Audio();
    el.src = def.src;
    el.loop = true;
    el.preload = 'none';
    el.crossOrigin = 'anonymous';
    el.playsInline = true;
    el.volume = 1;
    const entry = { id: def.id, el, gain: null, source: null, wired: false, fadeTimer: null };
    trackNodes[def.id] = entry;
    wireTrackElement(entry);
    return entry;
  }

  function rampTrackGain(entry, targetVol, durationMs = 600, pauseAtZero = false) {
    if (!entry) return;
    if (entry.fadeTimer) { clearTimeout(entry.fadeTimer); entry.fadeTimer = null; }
    const durS = Math.max(0.05, durationMs / 1000);
    if (entry.wired && entry.gain && audioCtx) {
      const now = audioCtx.currentTime;
      try {
        entry.gain.gain.cancelScheduledValues(now);
        entry.gain.gain.setValueAtTime(entry.gain.gain.value, now);
        entry.gain.gain.linearRampToValueAtTime(targetVol, now + durS);
      } catch {
        entry.gain.gain.value = targetVol;
      }
      if (pauseAtZero && targetVol === 0) {
        entry.fadeTimer = setTimeout(() => {
          try { entry.el.pause(); } catch {}
        }, durationMs + 40);
      }
      return;
    }
    // Non-WebAudio fallback
    const startVol = entry.el.volume;
    const steps = 12;
    let step = 0;
    const tick = () => {
      step++;
      const k = Math.min(1, step / steps);
      try { entry.el.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * k)); } catch {}
      if (step < steps) entry.fadeTimer = setTimeout(tick, durationMs / steps);
      else if (pauseAtZero && targetVol === 0) { try { entry.el.pause(); } catch {} }
    };
    tick();
  }

  function duckMusic(dropDb = -3.5, holdSec = 0.55) {
    if (!audioCtx || !musicBus || isMuted) return;
    const now = audioCtx.currentTime;
    const target = 0.82 * Math.pow(10, dropDb / 20);
    try {
      musicBus.gain.cancelScheduledValues(now);
      musicBus.gain.setValueAtTime(musicBus.gain.value, now);
      musicBus.gain.linearRampToValueAtTime(target, now + 0.08);
      musicBus.gain.linearRampToValueAtTime(target, now + 0.08 + holdSec);
      musicBus.gain.linearRampToValueAtTime(0.82, now + 0.08 + holdSec + 0.28);
    } catch {}
  }

  function switchTrack(trackId, isManual = false) {
    ensureContext();
    if (isManual) manualTrackLock = true;
    const existing = trackNodes[trackId];
    if (trackId === activeTrackId && isPlaying && existing && !existing.el.paused) {
      existing.el.muted = isMuted;
      rampTrackGain(existing, 0.85, 320, false);
      onStateChange();
      return;
    }

    const myToken = ++trackToken;
    activeTrackId = trackId;
    isPlaying = true;
    onStateChange();

    // Fade down EVERY other track to prevent multi-track overlap
    Object.values(trackNodes).forEach((entry) => {
      if (entry.id !== trackId) rampTrackGain(entry, 0, 520, true);
    });

    const next = ensureTrack(trackId);
    next.el.muted = isMuted;
    const playPromise = next.el.play();
    const onStarted = () => {
      if (myToken !== trackToken || !isPlaying || activeTrackId !== trackId) {
        try { next.el.pause(); } catch {}
        return;
      }
      rampTrackGain(next, 0.85, 650, false);
    };
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(onStarted).catch(() => {
        if (myToken === trackToken) {
          isPlaying = false;
          onStateChange();
        }
      });
    } else {
      onStarted();
    }
  }

  function togglePlayPause() {
    ensureContext();
    const myToken = ++trackToken;
    if (isPlaying) {
      isPlaying = false;
      Object.values(trackNodes).forEach((entry) => rampTrackGain(entry, 0, 280, true));
    } else {
      isPlaying = true;
      const entry = ensureTrack(activeTrackId);
      entry.el.muted = isMuted;
      const p = entry.el.play();
      const onOk = () => {
        if (myToken !== trackToken || !isPlaying) {
          try { entry.el.pause(); } catch {}
          return;
        }
        rampTrackGain(entry, 0.85, 360, false);
      };
      if (p && typeof p.then === 'function') p.then(onOk).catch(() => { isPlaying = false; onStateChange(); });
      else onOk();
    }
    onStateChange();
  }

  function setMuted(muted) {
    isMuted = !!muted;
    ensureContext();
    if (masterGain && audioCtx) {
      const now = audioCtx.currentTime;
      try {
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(masterGain.gain.value, now);
        masterGain.gain.linearRampToValueAtTime(isMuted ? 0 : 1, now + 0.08);
      } catch {
        masterGain.gain.value = isMuted ? 0 : 1;
      }
    }
    Object.values(trackNodes).forEach((e) => { e.el.muted = isMuted; });
    onStateChange();
  }

  function toggleMute() {
    setMuted(!isMuted);
  }

  function setAutoMusic() {
    manualTrackLock = false;
    onStateChange();
  }

  function syncSceneAutoMusic(desiredTrackId) {
    if (manualTrackLock) return;
    if (!isPlaying || activeTrackId !== desiredTrackId) {
      switchTrack(desiredTrackId, false);
    }
  }

  // Background tab / phone lock handler
  function onVisibilityChange() {
    if (document.hidden) {
      resumeOnVisible = isPlaying;
      if (isPlaying) {
        Object.values(trackNodes).forEach((entry) => {
          try { entry.el.pause(); } catch {}
        });
      }
      if (audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend().catch(() => {});
      }
    } else if (resumeOnVisible && isPlaying) {
      resumeOnVisible = false;
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const myToken = ++trackToken;
      const entry = trackNodes[activeTrackId];
      if (entry) {
        entry.el.muted = isMuted;
        if (entry.fadeTimer) { clearTimeout(entry.fadeTimer); entry.fadeTimer = null; }
        if (entry.wired && entry.gain && audioCtx) {
          try {
            entry.gain.gain.cancelScheduledValues(audioCtx.currentTime);
            entry.gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
          } catch {}
        }
        entry.el.play().then(() => {
          if (myToken !== trackToken || !isPlaying) { try { entry.el.pause(); } catch {} return; }
          if (entry.wired && entry.gain && audioCtx) {
            try {
              entry.gain.gain.cancelScheduledValues(audioCtx.currentTime);
              entry.gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            } catch {}
          }
          rampTrackGain(entry, 0.85, 420, false);
        }).catch(() => {});
      }
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange);

  // ---- Real earshot cat SFX buffers ----
  async function loadBufferWithFallback(oggUrl, mp3Url) {
    if (!audioCtx) return null;
    for (const url of [oggUrl, mp3Url]) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const arr = await res.arrayBuffer();
        return await audioCtx.decodeAudioData(arr);
      } catch {}
    }
    return null;
  }

  function preloadCatSfx() {
    if (sfxLoadPromise || !audioCtx) return sfxLoadPromise;
    sfxLoadPromise = Promise.all([
      loadBufferWithFallback('audio/cat_purr.ogg', 'audio/cat_purr.mp3').then((b) => { sfxBuffers.purr = b; }),
      loadBufferWithFallback('audio/cat_meow.ogg', 'audio/cat_meow.mp3').then((b) => { sfxBuffers.meow = b; })
    ]);
    return sfxLoadPromise;
  }

  function playBuffer(buf, vol = 0.5, pitchJitter = 0.05, baseRate = 1.0) {
    if (!audioCtx || !sfxBus || !buf || isMuted) return false;
    try {
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = Math.max(0.25, baseRate + (Math.random() * 2 - 1) * pitchJitter);
      const g = audioCtx.createGain();
      g.gain.value = vol;
      src.connect(g);
      g.connect(sfxBus);
      src.start();
      return true;
    } catch {
      return false;
    }
  }

  function playCatMeow() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    duckMusic(-3.5, 0.55);
    if (playBuffer(sfxBuffers.meow, 0.62, 0.06)) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(590, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.34);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      osc.connect(filter); filter.connect(gain); gain.connect(sfxBus);
      osc.start(now); osc.stop(now + 0.38);
    } catch {}
  }

  // Fixed positive-envelope cat purr (zero negative-phase clipping/buzz!)
  function playCatPurr() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    if (playBuffer(sfxBuffers.purr, 0.45, 0.04)) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const lfo = audioCtx.createOscillator();
      const lfoDepth = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();
      const modGain = audioCtx.createGain();
      const env = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(26, now);
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(22, now);
      // Strictly positive modulation: base 0.028 +/- 0.011 => [0.017, 0.039]
      modGain.gain.setValueAtTime(0.028, now);
      lfoDepth.gain.setValueAtTime(0.011, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(240, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(1.0, now + 0.14);
      env.gain.setValueAtTime(1.0, now + 0.55);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      lfo.connect(lfoDepth);
      lfoDepth.connect(modGain.gain);
      osc.connect(filter);
      filter.connect(modGain);
      modGain.connect(env);
      env.connect(sfxBus);
      osc.start(now); lfo.start(now);
      osc.stop(now + 0.98); lfo.stop(now + 0.98);
    } catch {}
  }

  function playCatEatSound() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    try {
      [0, 0.16, 0.32].forEach((off) => {
        const now = audioCtx.currentTime + off;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(360 + off * 140, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.065);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.connect(gain); gain.connect(sfxBus);
        osc.start(now); osc.stop(now + 0.08);
      });
      setTimeout(playCatMeow, 420);
    } catch {}
  }

  function playButterflyChime() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    [783.99, 987.77, 1174.66].forEach((f, idx) => {
      const now = audioCtx.currentTime + idx * 0.065;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.032, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
      osc.connect(gain); gain.connect(sfxBus);
      osc.start(now); osc.stop(now + 0.4);
    });
  }

  function playSoftChime() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const now = audioCtx.currentTime + i * 0.075;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.034, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      osc.connect(gain); gain.connect(sfxBus);
      osc.start(now); osc.stop(now + 0.38);
    });
  }

  function playGlassChime() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    try {
      const now = audioCtx.currentTime;
      const partials = [
        { freq: 1046.5, peak: 0.032, attack: 0.012, dur: 0.92 },
        { freq: 2637.02, peak: 0.011, attack: 0.01, dur: 0.56 }
      ];
      partials.forEach(({ freq, peak, attack, dur }) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peak, now + attack);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(sfxBus);
        osc.start(now);
        osc.stop(now + dur + 0.03);
      });
    } catch {}
  }

  function playBalloonPop() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain); gain.connect(sfxBus);
      osc.start(now); osc.stop(now + 0.09);
    } catch {}
  }

  function playCatSurprised() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    if (playBuffer(sfxBuffers.meow, 0.42, 0.06, 1.12)) return;
    playSoftChime();
  }

  function playCatWindWhee() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(1060, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.46);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
      osc.connect(gain); gain.connect(sfxBus);
      osc.start(now); osc.stop(now + 0.5);
    } catch {}
  }

  function playCatJealousPout() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    if (playBuffer(sfxBuffers.purr, 0.28, 0.04, 0.88)) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      filter.type = 'lowpass'; filter.frequency.setValueAtTime(700, now);
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.linearRampToValueAtTime(300, now + 0.24);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc.connect(filter); filter.connect(gain); gain.connect(sfxBus);
      osc.start(now); osc.stop(now + 0.36);
    } catch {}
  }

  function playCatCuriousJump() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(460, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain); gain.connect(sfxBus);
      osc.start(now); osc.stop(now + 0.24);
    } catch {}
  }

  function playBreathSound() {
    ensureContext();
    if (isMuted || !audioCtx || !sfxBus) return;
    try {
      const bufSize = Math.floor(audioCtx.sampleRate * 0.68);
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = audioCtx.createBufferSource(); noise.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(620, audioCtx.currentTime);
      filter.Q.value = 0.8;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.11, audioCtx.currentTime + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.64);
      noise.connect(filter); filter.connect(gain); gain.connect(sfxBus);
      noise.start();
    } catch {}
  }

  return {
    get isPlaying() { return isPlaying; },
    get isMuted() { return isMuted; },
    get manualTrackLock() { return manualTrackLock; },
    get activeTrackId() { return activeTrackId; },
    get audioCtx() { return audioCtx; },
    get sfxLoaded() { return { purr: !!sfxBuffers.purr, meow: !!sfxBuffers.meow }; },
    ensureContext,
    switchTrack,
    togglePlayPause,
    setMuted,
    toggleMute,
    setAutoMusic,
    syncSceneAutoMusic,
    playCatMeow,
    playCatPurr,
    playCatEatSound,
    playCatSurprised,
    playCatWindWhee,
    playCatJealousPout,
    playCatCuriousJump,
    playButterflyChime,
    playSoftChime,
    playGlassChime,
    playBalloonPop,
    playBreathSound
  };
}
