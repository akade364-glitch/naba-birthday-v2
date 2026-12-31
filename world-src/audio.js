export const MUSIC_TRACKS = [
  { id: 'joy', src: 'audio/naba_midnight_joy.mp3', targetGain: 0.92 },
  { id: 'kurdish', src: 'audio/drive_pus_u_pelas.mp3', targetGain: 0.44 },
  { id: 'english', src: 'audio/drive_sweater_weather.mp3', targetGain: 0.50 },
  { id: 'ambient', src: 'audio/warm_ambient.mp3', targetGain: 0.94 }
];

/**
 * Shared Web Audio Engine (iOS Safari safe GainNode + Limiter + trackToken race guard)
 * - 4 selectable music tracks (original joyful track + Drive Kurdish/English + warm ambient)
 * - Smooth 600ms crossfading, automatic ducking for Crystal Music Box & Mic Breath Detector
 * - Ambient synth pad softly fades out while any MP3 song is actively playing
 * - Full SFX suite (celesta music box, fireworks, chimes, nightingale ambience, mic detector)
 */
export function createWorldAudio({ onMusicChange } = {}) {
  let ctx = null;
  let masterGain = null;
  let musicBus = null;
  let sfxBus = null;
  let limiter = null;
  let padGain = null;
  let enabled = false;
  let padStarted = false;
  let musicBoxTimer = null;
  let musicBoxStep = 0;
  let musicBoxPlaying = false;

  // Multi-track music state
  let activeTrackId = MUSIC_TRACKS[0].id;
  let musicPlaying = false;
  let musicDucked = false;
  let resumeMusicOnVisible = false;
  let trackToken = 0;
  const trackNodes = {}; // id -> { id, el, gain, source, wired, fadeTimer }
  const MUSIC_BUS_NORMAL = 0.78;
  const MUSIC_BUS_DUCKED = 0.18;

  // 3 delicate celesta music-box melodies (Hz)
  const MUSIC_BOX_MELODIES = [
    // 0: رقصة القمر (Birthday waltz)
    [
      523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46,
      659.25, 783.99, 1046.50, 987.77, 880.00, 783.99, 659.25, 587.33
    ],
    // 1: نجوم كانون (Winter lullaby arpeggio)
    [
      392.00, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 523.25,
      440.00, 523.25, 659.25, 880.00, 783.99, 659.25, 587.33, 493.88
    ],
    // 2: وردة نبأ (Sweet music-box serenade)
    [
      659.25, 783.99, 880.00, 783.99, 1046.50, 880.00, 783.99, 659.25,
      587.33, 659.25, 783.99, 659.25, 523.25, 587.33, 659.25, 523.25
    ]
  ];
  let musicBoxMelodyIdx = 0;

  function emitMusicState() {
    if (typeof onMusicChange === 'function') {
      onMusicChange(getMusicState());
    }
  }

  function getMusicState() {
    return {
      trackId: activeTrackId,
      playing: musicPlaying,
      muted: !enabled,
      ducked: musicDucked
    };
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -2;
    limiter.knee.value = 6;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.15;

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    musicBus = ctx.createGain();
    musicBus.gain.value = musicDucked ? MUSIC_BUS_DUCKED : MUSIC_BUS_NORMAL;

    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.92;

    musicBus.connect(limiter);
    sfxBus.connect(limiter);
    limiter.connect(masterGain);
    masterGain.connect(ctx.destination);

    padGain = ctx.createGain();
    padGain.gain.value = 0.12;
    padGain.connect(sfxBus);

    Object.values(trackNodes).forEach(wireTrackElement);
    return ctx;
  }

  function wireTrackElement(entry) {
    if (!ctx || entry.wired) return;
    try {
      entry.source = ctx.createMediaElementSource(entry.el);
      entry.gain = ctx.createGain();
      entry.gain.gain.value = 0;
      entry.source.connect(entry.gain);
      entry.gain.connect(musicBus);
      entry.el.volume = 1;
      entry.wired = true;
    } catch {
      entry.wired = false;
    }
  }

  function ensureTrack(id) {
    if (trackNodes[id]) return trackNodes[id];
    const def = MUSIC_TRACKS.find((t) => t.id === id) || MUSIC_TRACKS[0];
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
    if (entry.wired && entry.gain && ctx) {
      const now = ctx.currentTime;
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
        }, durationMs + 50);
      }
      return;
    }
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

  function syncPadLevel() {
    if (!padGain || !ctx) return;
    const now = ctx.currentTime;
    const tgt = (enabled && !musicPlaying) ? 0.12 : 0.0001;
    try {
      padGain.gain.cancelScheduledValues(now);
      padGain.gain.setValueAtTime(Math.max(0.0001, padGain.gain.value), now);
      padGain.gain.exponentialRampToValueAtTime(tgt, now + 0.65);
    } catch {
      padGain.gain.value = tgt;
    }
  }

  function setMusicDucked(ducked) {
    musicDucked = !!ducked;
    if (musicBus && ctx) {
      const now = ctx.currentTime;
      const tgt = musicDucked ? MUSIC_BUS_DUCKED : MUSIC_BUS_NORMAL;
      try {
        musicBus.gain.cancelScheduledValues(now);
        musicBus.gain.setValueAtTime(musicBus.gain.value, now);
        musicBus.gain.linearRampToValueAtTime(tgt, now + 0.25);
      } catch {
        musicBus.gain.value = tgt;
      }
    }
    emitMusicState();
  }

  function duckMusic(dropDb = -4.0, holdSec = 0.65) {
    if (!ctx || !musicBus || !enabled || musicDucked) return;
    const now = ctx.currentTime;
    const target = MUSIC_BUS_NORMAL * Math.pow(10, dropDb / 20);
    try {
      musicBus.gain.cancelScheduledValues(now);
      musicBus.gain.setValueAtTime(musicBus.gain.value, now);
      musicBus.gain.linearRampToValueAtTime(target, now + 0.08);
      musicBus.gain.linearRampToValueAtTime(target, now + 0.08 + holdSec);
      musicBus.gain.linearRampToValueAtTime(MUSIC_BUS_NORMAL, now + 0.08 + holdSec + 0.30);
    } catch {}
  }

  function selectTrack(id, autoPlay = true) {
    const def = MUSIC_TRACKS.find((t) => t.id === id) || MUSIC_TRACKS[0];
    if (autoPlay && !enabled) {
      setEnabled(true);
    } else {
      ensureContext();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    }

    const trackGain = def.targetGain ?? 0.90;
    const existing = trackNodes[def.id];
    if (autoPlay && def.id === activeTrackId && musicPlaying && existing && !existing.el.paused) {
      existing.el.muted = !enabled;
      rampTrackGain(existing, trackGain, 320, false);
      syncPadLevel();
      emitMusicState();
      return;
    }

    const myToken = ++trackToken;
    activeTrackId = def.id;

    if (!autoPlay) {
      musicPlaying = false;
      Object.values(trackNodes).forEach((entry) => rampTrackGain(entry, 0, 380, true));
      syncPadLevel();
      emitMusicState();
      return;
    }

    musicPlaying = true;
    syncPadLevel();
    emitMusicState();

    Object.values(trackNodes).forEach((entry) => {
      if (entry.id !== def.id) rampTrackGain(entry, 0, 600, true);
    });

    const next = ensureTrack(def.id);
    next.el.muted = !enabled;
    const p = next.el.play();
    const onOk = () => {
      if (myToken !== trackToken || !musicPlaying || activeTrackId !== def.id) {
        try { next.el.pause(); } catch {}
        return;
      }
      rampTrackGain(next, trackGain, 600, false);
    };
    if (p && typeof p.then === 'function') {
      p.then(onOk).catch(() => {
        if (myToken === trackToken) {
          musicPlaying = false;
          syncPadLevel();
          emitMusicState();
        }
      });
    } else {
      onOk();
    }
  }

  function toggleMusicPlay() {
    ensureContext();
    if (!musicPlaying || !enabled) {
      if (!enabled) setEnabled(true);
      selectTrack(activeTrackId, true);
    } else {
      const myToken = ++trackToken;
      musicPlaying = false;
      Object.values(trackNodes).forEach((entry) => rampTrackGain(entry, 0, 320, true));
      syncPadLevel();
      emitMusicState();
      void myToken;
    }
    return musicPlaying;
  }

  function stepTrack(delta) {
    const idx = MUSIC_TRACKS.findIndex((t) => t.id === activeTrackId);
    const nextIdx = ((idx < 0 ? 0 : idx) + delta + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    selectTrack(MUSIC_TRACKS[nextIdx].id, true);
    return MUSIC_TRACKS[nextIdx].id;
  }

  function nextTrack() { return stepTrack(1); }
  function prevTrack() { return stepTrack(-1); }

  function startPad() {
    if (!ctx || padStarted) return;
    padStarted = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.connect(padGain);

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

  function stopMusicBoxTimer() {
    if (musicBoxTimer) {
      clearInterval(musicBoxTimer);
      musicBoxTimer = null;
    }
  }

  function triggerCelestaNote(freq) {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    o1.type = 'sine';
    o2.type = 'triangle';
    o1.frequency.setValueAtTime(freq, now);
    o2.frequency.setValueAtTime(freq * 2, now);
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.exponentialRampToValueAtTime(0.11, now + 0.01);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.exponentialRampToValueAtTime(0.025, now + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    o1.connect(g1); g1.connect(sfxBus || masterGain);
    o2.connect(g2); g2.connect(sfxBus || masterGain);
    o1.start(now); o2.start(now);
    o1.stop(now + 1.6); o2.stop(now + 0.7);
  }

  function getActiveMelody() {
    return MUSIC_BOX_MELODIES[musicBoxMelodyIdx] || MUSIC_BOX_MELODIES[0];
  }

  function startMusicBoxTimer() {
    stopMusicBoxTimer();
    if (!enabled || !musicBoxPlaying) return;
    const notes = getActiveMelody();
    triggerCelestaNote(notes[musicBoxStep % notes.length]);
    musicBoxStep++;
    musicBoxTimer = setInterval(() => {
      if (!enabled || !musicBoxPlaying || document.hidden) return;
      const cur = getActiveMelody();
      triggerCelestaNote(cur[musicBoxStep % cur.length]);
      musicBoxStep++;
    }, 520);
  }

  function setMusicBoxMelody(idx) {
    musicBoxMelodyIdx = ((Number(idx) || 0) % MUSIC_BOX_MELODIES.length + MUSIC_BOX_MELODIES.length) % MUSIC_BOX_MELODIES.length;
    musicBoxStep = 0;
    if (musicBoxPlaying && enabled) startMusicBoxTimer();
    return musicBoxMelodyIdx;
  }

  function playMusicBox(on) {
    musicBoxPlaying = !!on;
    setMusicDucked(musicBoxPlaying);
    if (musicBoxPlaying) {
      if (enabled) startMusicBoxTimer();
    } else {
      stopMusicBoxTimer();
    }
  }

  function setEnabled(next) {
    ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    enabled = !!next;
    if (enabled) {
      startPad();
      if (musicBoxPlaying) startMusicBoxTimer();
    } else {
      stopMusicBoxTimer();
    }
    Object.values(trackNodes).forEach((entry) => { entry.el.muted = !enabled; });
    syncPadLevel();
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(enabled ? 0.72 : 0.0001, now + 0.35);
    emitMusicState();
    return enabled;
  }

  function enable() {
    return setEnabled(true);
  }

  function toggle() {
    return setEnabled(!enabled);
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
    g.connect(sfxBus || masterGain);
    osc.start(now);
    osc.stop(now + 1.45);
  }

  function playBirdChirp() {
    if (!enabled || !ctx) return;
    [0, 0.14].forEach((offset, i) => {
      const now = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 1560 : 1960, now);
      osc.frequency.exponentialRampToValueAtTime(i === 0 ? 2120 : 2460, now + 0.09);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.10, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      osc.connect(g);
      g.connect(sfxBus || masterGain);
      osc.start(now);
      osc.stop(now + 0.15);
    });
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
    g.connect(sfxBus || masterGain);
    src.start(now);
    src.stop(now + 0.7);
  }

  function playLanternArp() {
    if (!enabled || !ctx) return;
    [349.23, 440.0, 523.25, 659.25].forEach((f, idx) => {
      setTimeout(() => playChime(f), idx * 75);
    });
  }

  function playStarSparkle(pitchIdx = 0) {
    if (!enabled || !ctx) return;
    const pent = [659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    const freq = pent[Math.abs(Math.floor(pitchIdx)) % pent.length];
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.065, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    o.connect(g); g.connect(sfxBus || masterGain);
    o.start(now); o.stop(now + 0.75);
  }

  function playSliceSound() {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(1480, now);
    o.frequency.exponentialRampToValueAtTime(980, now + 0.12);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.09, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    o.connect(g); g.connect(sfxBus || masterGain);
    o.start(now); o.stop(now + 0.36);
    setTimeout(() => playChime(523.25), 90);
    setTimeout(() => playChime(659.25), 180);
  }

  function playFireworkBurst(isHero = false) {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    // Soft warm low bloom pop
    const boom = ctx.createOscillator();
    const bGain = ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(isHero ? 140 : 118, now);
    boom.frequency.exponentialRampToValueAtTime(34, now + (isHero ? 0.58 : 0.36));
    bGain.gain.setValueAtTime(0.0001, now);
    bGain.gain.exponentialRampToValueAtTime(isHero ? 0.28 : 0.18, now + 0.015);
    bGain.gain.exponentialRampToValueAtTime(0.0001, now + (isHero ? 0.64 : 0.42));
    boom.connect(bGain); bGain.connect(sfxBus || masterGain);
    boom.start(now); boom.stop(now + 0.68);

    // Filtered crackle tail
    const dur = isHero ? 1.05 : 0.56;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.34));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = isHero ? 1850 : 1400;
    bp.Q.value = 0.8;
    const nGain = ctx.createGain();
    nGain.gain.value = isHero ? 0.16 : 0.09;
    noise.connect(bp); bp.connect(nGain); nGain.connect(sfxBus || masterGain);
    noise.start(now);

    if (isHero) {
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
        setTimeout(() => playChime(f), 140 + idx * 140);
      });
    }
  }

  function playDramaticArrival() {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    // Soft low warm velvet swell
    const swell = ctx.createOscillator();
    const sg = ctx.createGain();
    swell.type = 'sine';
    swell.frequency.setValueAtTime(130.81, now);
    swell.frequency.exponentialRampToValueAtTime(174.61, now + 1.8);
    sg.gain.setValueAtTime(0.0001, now);
    sg.gain.linearRampToValueAtTime(0.14, now + 0.65);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    swell.connect(sg); sg.connect(sfxBus || masterGain);
    swell.start(now); swell.stop(now + 2.9);

    [261.63, 392.00, 493.88, 587.33, 659.25, 783.99].forEach((f, idx) => {
      setTimeout(() => triggerCelestaNote(f), 180 + idx * 145);
    });
  }

  function playHeartChime() {
    if (!enabled || !ctx) return;
    playChime(523.25);
    setTimeout(() => playChime(659.25), 160);
  }

  function playMeteorWish() {
    if (!enabled || !ctx) return;
    [1318.51, 1174.66, 987.77, 1046.50, 1567.98].forEach((f, idx) => {
      setTimeout(() => playStarSparkle(idx + 1), idx * 95);
    });
  }

  function playButterflyFlutter() {
    if (!enabled || !ctx) return;
    const now = ctx.currentTime;
    [1174.66, 1479.98].forEach((f, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, now + idx * 0.085);
      o.frequency.exponentialRampToValueAtTime(f * 1.06, now + idx * 0.085 + 0.14);
      g.gain.setValueAtTime(0.0001, now + idx * 0.085);
      g.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.085 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.34);
      o.connect(g); g.connect(sfxBus || masterGain);
      o.start(now + idx * 0.085); o.stop(now + idx * 0.085 + 0.36);
    });
  }

  // Gentle distant nightingale ambience for Sanctuary & Garden
  let sanctuaryActive = false;
  let birdAmbTimer = null;
  let windNode = null;
  let windGain = null;

  function scheduleNextNightingale() {
    if (birdAmbTimer) { clearTimeout(birdAmbTimer); birdAmbTimer = null; }
    if (!sanctuaryActive || !enabled || document.hidden) return;
    const waitMs = 4500 + Math.random() * 4000;
    birdAmbTimer = setTimeout(() => {
      if (!sanctuaryActive || !enabled || document.hidden || !ctx) return;
      const base = 1650 + Math.random() * 520;
      const pattern = Math.random() < 0.5 ? [0, 0.19, 0.41] : [0, 0.22];
      pattern.forEach((off, i) => {
        const t = ctx.currentTime + off;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        const f0 = base * (i === 1 ? 1.18 : i === 2 ? 1.06 : 1.0);
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(f0 * (i === 2 ? 0.90 : 1.14), t + 0.14);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.032, t + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g); g.connect(sfxBus || masterGain);
        o.start(t); o.stop(t + 0.20);
      });
      scheduleNextNightingale();
    }, waitMs);
  }

  function ensureWindWhisper() {
    if (!ctx || windNode) return;
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.03 * (Math.random() * 2 - 1)) / 1.03;
      d[i] = last * 1.4;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    windGain = ctx.createGain();
    windGain.gain.value = 0.0001;
    src.connect(lp); lp.connect(windGain); windGain.connect(sfxBus || masterGain);
    src.start();
    windNode = src;
  }

  function setSanctuaryAmbience(active) {
    sanctuaryActive = !!active;
    if (birdAmbTimer) { clearTimeout(birdAmbTimer); birdAmbTimer = null; }
    if (!ctx) return;
    ensureWindWhisper();
    if (windGain) {
      const now = ctx.currentTime;
      windGain.gain.cancelScheduledValues(now);
      windGain.gain.setValueAtTime(Math.max(0.0001, windGain.gain.value), now);
      windGain.gain.exponentialRampToValueAtTime(sanctuaryActive && enabled ? 0.12 : 0.0001, now + 0.8);
    }
    if (sanctuaryActive && enabled && !document.hidden) {
      scheduleNextNightingale();
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) {
      resumeMusicOnVisible = musicPlaying;
      stopMusicBoxTimer();
      if (birdAmbTimer) { clearTimeout(birdAmbTimer); birdAmbTimer = null; }
      Object.values(trackNodes).forEach((entry) => {
        if (entry.fadeTimer) { clearTimeout(entry.fadeTimer); entry.fadeTimer = null; }
        try { entry.el.pause(); } catch {}
      });
      if (ctx.state === 'running') ctx.suspend().catch(() => {});
    } else if (enabled) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (musicBoxPlaying) startMusicBoxTimer();
      if (sanctuaryActive) scheduleNextNightingale();
      if (resumeMusicOnVisible && musicPlaying) {
        const myToken = trackToken;
        const def = MUSIC_TRACKS.find((t) => t.id === activeTrackId) || MUSIC_TRACKS[0];
        const entry = trackNodes[def.id];
        if (entry) {
          entry.el.muted = !enabled;
          if (entry.wired && entry.gain) {
            try {
              const now = ctx.currentTime;
              entry.gain.gain.cancelScheduledValues(now);
              entry.gain.gain.setValueAtTime(0.001, now);
            } catch {}
          } else {
            try { entry.el.volume = 0.001; } catch {}
          }
          const p = entry.el.play();
          const finishResume = () => {
            if (myToken !== trackToken || !musicPlaying || activeTrackId !== def.id || document.hidden) {
              try { entry.el.pause(); } catch {}
              return;
            }
            rampTrackGain(entry, def.targetGain ?? 0.90, 480, false);
          };
          if (p && typeof p.then === 'function') p.then(finishResume).catch(() => {});
          else finishResume();
        }
      }
      resumeMusicOnVisible = false;
    }
  });

  return {
    enable,
    toggle,
    isEnabled: () => enabled,
    selectTrack,
    nextTrack,
    prevTrack,
    toggleMusicPlay,
    setMusicDucked,
    duckMusic,
    getMusicState,
    playChime,
    playWhoosh,
    playLanternArp,
    playBirdChirp,
    playMusicBox,
    setMusicBoxMelody,
    getMusicBoxMelody: () => musicBoxMelodyIdx,
    playFireworkBurst,
    playSliceSound,
    playStarSparkle,
    playDramaticArrival,
    playHeartChime,
    playMeteorWish,
    playButterflyFlutter,
    setSanctuaryAmbience
  };
}

/**
 * Hardened microphone breath detector for blowing out the 5 cake candles.
 */
export function createMicBreathDetector({ onIntensity, onBlowComplete, onDenied }) {
  let stream = null;
  let micCtx = null;
  let rafId = 0;
  let active = false;
  let starting = false;
  let blowAccum = 0;
  let lastTs = 0;

  function stop() {
    active = false;
    starting = false;
    blowAccum = 0;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (stream) {
      stream.getTracks().forEach((t) => { try { t.stop(); } catch {} });
      stream = null;
    }
    if (micCtx) {
      try { micCtx.close().catch(() => {}); } catch {}
      micCtx = null;
    }
    if (onIntensity) onIntensity(0);
  }

  async function start() {
    if (active || starting) return true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (onDenied) onDenied();
      return false;
    }
    starting = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });
      if (!starting) {
        stop();
        return false;
      }
      const Ctx = window.AudioContext || window.webkitAudioContext;
      micCtx = new Ctx();
      if (micCtx.state === 'suspended') await micCtx.resume().catch(() => {});
      const src = micCtx.createMediaStreamSource(stream);
      const analyser = micCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.65;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      active = true;
      starting = false;
      blowAccum = 0;
      lastTs = performance.now();

      const tick = (now) => {
        if (!active) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        analyser.getByteFrequencyData(data);
        // Low/mid breath turbulence energy
        let sum = 0;
        const count = Math.min(48, data.length);
        for (let i = 2; i < count; i++) sum += data[i];
        const avg = sum / Math.max(1, count - 2);
        const level = Math.min(1, Math.max(0, (avg - 24) / 110));
        if (onIntensity) onIntensity(level);
        if (level > 0.28) {
          blowAccum += dt;
          if (blowAccum >= 0.65) {
            stop();
            if (onBlowComplete) onBlowComplete();
            return;
          }
        } else {
          blowAccum = Math.max(0, blowAccum - dt * 0.6);
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
      return true;
    } catch {
      stop();
      if (onDenied) onDenied();
      return false;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && (active || starting)) stop();
  });

  return { start, stop, isActive: () => active };
}
