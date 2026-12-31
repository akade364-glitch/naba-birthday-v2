/**
 * Web Audio soundscape, music-box celesta loop, bird chirp, and real microphone breath detector.
 * Ambient sound starts muted until toggled on; mic starts only on explicit button tap.
 */
export function createWorldAudio() {
  let ctx = null;
  let masterGain = null;
  let padGain = null;
  let enabled = false;
  let padStarted = false;
  let musicBoxTimer = null;
  let musicBoxStep = 0;
  let musicBoxPlaying = false;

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

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);
    padGain = ctx.createGain();
    padGain.gain.value = 0.14;
    padGain.connect(masterGain);
    return ctx;
  }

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
    o1.connect(g1); g1.connect(masterGain);
    o2.connect(g2); g2.connect(masterGain);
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
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(enabled ? 0.55 : 0.0001, now + 0.35);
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
    g.connect(masterGain);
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
      g.connect(masterGain);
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
    o.connect(g); g.connect(masterGain);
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
    o.connect(g); g.connect(masterGain);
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
    boom.frequency.exponentialRampToValueAtTime(34, now + (isHero ? 0.52 : 0.34));
    bGain.gain.setValueAtTime(0.0001, now);
    bGain.gain.exponentialRampToValueAtTime(isHero ? 0.28 : 0.18, now + 0.015);
    bGain.gain.exponentialRampToValueAtTime(0.0001, now + (isHero ? 0.56 : 0.38));
    boom.connect(bGain); bGain.connect(masterGain);
    boom.start(now); boom.stop(now + 0.6);

    // Filtered crackle tail
    const dur = isHero ? 0.85 : 0.52;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.32));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = isHero ? 1850 : 1400;
    bp.Q.value = 0.8;
    const nGain = ctx.createGain();
    nGain.gain.value = isHero ? 0.16 : 0.09;
    noise.connect(bp); bp.connect(nGain); nGain.connect(masterGain);
    noise.start(now);

    if (isHero) {
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
        setTimeout(() => playChime(f), 110 + idx * 95);
      });
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) {
      stopMusicBoxTimer();
      if (ctx.state === 'running') ctx.suspend().catch(() => {});
    } else if (enabled) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (musicBoxPlaying) startMusicBoxTimer();
    }
  });

  return {
    enable,
    toggle,
    isEnabled: () => enabled,
    playChime,
    playWhoosh,
    playLanternArp,
    playBirdChirp,
    playMusicBox,
    setMusicBoxMelody,
    getMusicBoxMelody: () => musicBoxMelodyIdx,
    playFireworkBurst,
    playSliceSound,
    playStarSparkle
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
