import { SUPPORTED_LANGS, getLocale, formatDigits } from './messages.js';

/**
 * Stage D frosted trilingual overlay controller (ar / ckb / en) using native <dialog> top-layer modals
 * (Modern Web Guidance: showModal/close, closedby="any" + Safari fallback, logical RTL/LTR alignment).
 */
export function createWorldUI({
  onLanguageChange,
  onEnterWorld,
  onFollowCat,
  onCatPet,
  onCatPlay,
  onCatTreat,
  onCatGuide,
  onHeartNote,
  onQuickOpenGift,
  onQuickOpenLetter,
  onSummonMeteor,
  onBlowMic,
  onBlowTap,
  onCutCake,
  onRelightCandles,
  onLaunchFireworks,
  onOpenWish,
  onLaunchWish,
  onSwitchMelody,
  onCloseGift,
  onOpenSecretFromJournal,
  onOpenStarMap,
  onSelectTrack,
  onToggleMusicPlay,
  onPrevTrack,
  onNextTrack,
  onSaveKeepsake
}) {
  const welcomeGate = document.getElementById('welcome-gate');
  const langPills = Array.from(document.querySelectorAll('.lang-pill[data-lang]'));
  const welcomeDate = document.getElementById('welcome-date');
  const welcomePrelude = document.getElementById('welcome-prelude');
  const welcomeGreeting = document.getElementById('welcome-greeting');
  const welcomeSubtitle = document.getElementById('welcome-subtitle');
  const welcomeWhisper = document.getElementById('welcome-whisper');
  const enterBtn = document.getElementById('btn-enter-world');

  const canvasEl = document.getElementById('world-canvas');
  const moodDock = document.getElementById('mood-dock');
  const moodBtns = Array.from(document.querySelectorAll('.mood-dot-btn[data-preset]'));
  const langBtn = document.getElementById('btn-lang');
  const langBtnLabel = document.getElementById('btn-lang-label');
  const musicBtn = document.getElementById('btn-music');
  const audioBtn = document.getElementById('btn-audio');
  const zoomDock = document.getElementById('zoom-dock');
  const zoomInBtn = document.getElementById('btn-zoom-in');
  const zoomOutBtn = document.getElementById('btn-zoom-out');
  const resetViewBtn = document.getElementById('btn-reset-view');
  const overviewBtn = document.getElementById('btn-overview');
  const vistaDock = document.getElementById('vista-dock');
  const stationBtns = Array.from(document.querySelectorAll('.station-btn[data-vista]'));
  const contextLostBtn = document.getElementById('context-lost-btn');

  const followCatBtn = document.getElementById('btn-follow-cat');
  const catPillLabel = document.getElementById('cat-pill-label');
  const catBar = document.getElementById('cat-bar');
  const catPetBtn = document.getElementById('btn-cat-pet');
  const catPetLabel = document.getElementById('cat-pet-label');
  const catPlayBtn = document.getElementById('btn-cat-play');
  const catPlayLabel = document.getElementById('cat-play-label');
  const catTreatBtn = document.getElementById('btn-cat-treat');
  const catTreatLabel = document.getElementById('cat-treat-label');
  const catGuideBtn = document.getElementById('btn-cat-guide');
  const catGuideLabel = document.getElementById('cat-guide-label');

  const tableBar = document.getElementById('table-bar');
  const quickGiftBtn = document.getElementById('btn-quick-gift');
  const quickGiftLabel = document.getElementById('quick-gift-label');
  const quickLetterBtn = document.getElementById('btn-quick-letter');
  const quickLetterLabel = document.getElementById('quick-letter-label');

  const sanctuaryBar = document.getElementById('sanctuary-bar');
  const summonMeteorBtn = document.getElementById('btn-summon-meteor');
  const sanctuaryMeteorLabel = document.getElementById('sanctuary-meteor-label');
  const sanctuaryWishBtn = document.getElementById('btn-sanctuary-wish');
  const sanctuaryWishLabel = document.getElementById('sanctuary-wish-label');
  const sanctuaryKeepsakeBtn = document.getElementById('btn-sanctuary-keepsake');
  const sanctuaryKeepsakeLabel = document.getElementById('sanctuary-keepsake-label');

  const whisperEl = document.getElementById('animal-whisper');
  const whisperBadge = document.getElementById('whisper-animal');
  const whisperText = document.getElementById('whisper-text');

  const journalBtn = document.getElementById('btn-journal');
  const journalCount = document.getElementById('journal-count');
  const journalModal = document.getElementById('journal-modal');
  const journalHeading = document.getElementById('journal-heading');
  const journalList = document.getElementById('journal-list');
  const keepsakeJournalBtn = document.getElementById('btn-keepsake-journal');
  const keepsakeJournalLabel = document.getElementById('keepsake-journal-label');
  const journalCloseBtn = document.getElementById('journal-close');

  const musicDrawer = document.getElementById('music-drawer');
  const musicHeading = document.getElementById('music-heading');
  const musicTrackList = document.getElementById('music-track-list');
  const musicPrevBtn = document.getElementById('btn-music-prev');
  const musicPlayBtn = document.getElementById('btn-music-play');
  const musicPlayLabel = document.getElementById('music-play-label');
  const musicNextBtn = document.getElementById('btn-music-next');
  const musicCloseBtn = document.getElementById('music-close');

  const noteModal = document.getElementById('note-modal');
  const noteBadge = document.getElementById('note-badge');
  const noteTitle = document.getElementById('note-title');
  const noteBody = document.getElementById('note-body');
  const noteHeartBtn = document.getElementById('note-heart-btn');
  const noteHeartLabel = document.getElementById('note-heart-label');
  const noteCloseBtn = document.getElementById('note-close');

  const candleBar = document.getElementById('candle-bar');
  const micBtn = document.getElementById('btn-mic-blow');
  const micLabel = document.getElementById('mic-blow-label');
  const micFill = document.getElementById('mic-level-fill');
  const tapBlowBtn = document.getElementById('btn-tap-blow');
  const tapBlowLabel = document.getElementById('tap-blow-label');

  const cakeCutBar = document.getElementById('cake-cut-bar');
  const cutCakeBtn = document.getElementById('btn-cut-cake');
  const cutCakeLabel = document.getElementById('cut-cake-label');
  const cutFireworksBtn = document.getElementById('btn-cut-fireworks');
  const cutFireworksLabel = document.getElementById('cut-fireworks-label');
  const relightBtn = document.getElementById('btn-relight');
  const relightLabel = document.getElementById('relight-label');

  const giftBar = document.getElementById('gift-bar');
  const switchMelodyBtn = document.getElementById('btn-switch-melody');
  const melodyLabel = document.getElementById('melody-label');
  const closeGiftBtn = document.getElementById('btn-close-gift');
  const closeGiftLabel = document.getElementById('close-gift-label');

  const starMapBar = document.getElementById('starmap-bar');
  const starMapBtn = document.getElementById('btn-open-starmap');
  const starMapLabel = document.getElementById('starmap-label');

  const fireworksBar = document.getElementById('fireworks-bar');
  const launchFireworksBtn = document.getElementById('btn-launch-fireworks');
  const launchFireworksLabel = document.getElementById('launch-fireworks-label');
  const openWishBtn = document.getElementById('btn-open-wish');
  const openWishLabel = document.getElementById('open-wish-label');

  const wishDrawer = document.getElementById('wish-drawer');
  const wishHeading = document.getElementById('wish-heading');
  const wishInput = document.getElementById('wish-input');
  const carrierRow = document.getElementById('carrier-row');
  const carrierBtns = Array.from(document.querySelectorAll('[data-carrier]'));
  const carrierLanternBtn = document.getElementById('carrier-lantern-btn');
  const carrierCraneBtn = document.getElementById('carrier-crane-btn');
  const wishSubmit = document.getElementById('wish-submit');
  const wishCloseBtn = document.getElementById('wish-close');

  let currentLang = 'ar';
  let loc = getLocale('ar');
  let whisperTimer = null;
  let carrierMode = 'lantern';
  let welcomeOpen = Boolean(welcomeGate && !welcomeGate.hidden);
  let worldReady = false;
  let cutsceneActive = false;
  let catBarRequested = false;
  let currentNoteLiked = false;
  let currentNoteTitle = '';
  let currentCatMood = 'curious';
  let currentDiscovered = [0, 6];
  let currentMelodyIdx = 0;
  let currentStarMapOpen = false;
  let currentCakeCut = false;
  let currentMicOn = false;
  let musicState = { trackId: 'joy', playing: false, muted: true, ducked: false };
  let getJournalSnapshot = () => ({ secrets: [], discovered: new Set(), nextSecret: null });

  function anyDialogOpen() {
    return Boolean(noteModal?.open || journalModal?.open || wishDrawer?.open || musicDrawer?.open);
  }

  function syncZoomDockVisibility() {
    if (!zoomDock) return;
    const hide = welcomeOpen || cutsceneActive || anyDialogOpen();
    zoomDock.classList.toggle('is-auto-hidden', hide);
  }

  function syncFollowCatVisibility() {
    const anyBarVisible =
      (candleBar && !candleBar.hidden) ||
      (cakeCutBar && !cakeCutBar.hidden) ||
      (giftBar && !giftBar.hidden) ||
      (starMapBar && !starMapBar.hidden) ||
      (fireworksBar && !fireworksBar.hidden) ||
      (tableBar && !tableBar.hidden) ||
      (sanctuaryBar && !sanctuaryBar.hidden);
    const hideCat = welcomeOpen || cutsceneActive || anyDialogOpen() || anyBarVisible;
    if (followCatBtn) {
      followCatBtn.hidden = hideCat;
      const expanded = !hideCat && catBarRequested;
      followCatBtn.setAttribute('aria-expanded', String(expanded));
      followCatBtn.classList.toggle('is-active', expanded);
    }
    if (catBar) {
      catBar.hidden = hideCat || !catBarRequested;
    }
  }

  // Safari fallback for <dialog closedby="any"> (Modern Web Guidance)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
    }
  }

  // Keep returnValue clean and re-sync docks whenever any native dialog closes
  [noteModal, journalModal, wishDrawer, musicDrawer].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
      syncZoomDockVisibility();
      syncFollowCatVisibility();
    });
  });

  function renderMusicTracks() {
    if (!musicTrackList) return;
    musicTrackList.innerHTML = '';
    const tracks = loc.tracks || [];
    tracks.forEach((t) => {
      const isSelected = t.id === musicState.trackId;
      const isActivePlaying = isSelected && musicState.playing && !musicState.muted;
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'track-row' + (isSelected ? ' is-active' : '');
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', String(isSelected));
      row.dataset.track = t.id;

      const meta = document.createElement('span');
      meta.className = 'track-meta';
      const title = document.createElement('span');
      title.className = 'track-title';
      if (t.latin) {
        const bdi = document.createElement('bdi');
        bdi.dir = 'ltr';
        bdi.textContent = t.latin;
        title.appendChild(bdi);
      } else {
        title.textContent = t.title;
      }
      const tag = document.createElement('span');
      tag.className = 'track-tag';
      tag.textContent = t.tag;
      meta.append(title, tag);

      const st = document.createElement('span');
      st.className = 'track-state';
      st.textContent = isActivePlaying ? loc.musicUI.nowPlaying : '';

      row.append(meta, st);
      row.addEventListener('click', () => {
        if (onSelectTrack) onSelectTrack(t.id);
      });
      musicTrackList.appendChild(row);
    });
  }

  function syncMusicState(state) {
    musicState = { ...musicState, ...(state || {}) };
    const isPlayingAudible = Boolean(musicState.playing && !musicState.muted);
    if (musicBtn) musicBtn.classList.toggle('is-playing', isPlayingAudible);
    if (musicPlayLabel) musicPlayLabel.textContent = isPlayingAudible ? loc.musicUI.pause : loc.musicUI.play;
    if (musicPlayBtn) musicPlayBtn.setAttribute('aria-pressed', String(isPlayingAudible));
    renderMusicTracks();
  }

  function openMusicDrawer() {
    if (!musicDrawer) return;
    renderMusicTracks();
    if (!musicDrawer.open) musicDrawer.showModal();
    syncZoomDockVisibility();
    syncFollowCatVisibility();
  }

  function closeMusicDrawer() {
    if (musicDrawer?.open) musicDrawer.close();
  }

  function setWorldReady(ready) {
    worldReady = !!ready;
    if (!enterBtn) return;
    enterBtn.disabled = !worldReady;
    enterBtn.dataset.ready = String(worldReady);
    enterBtn.textContent = worldReady ? loc.welcome.enterBtn : loc.welcome.loadingBtn;
  }

  function hideWelcomeGate() {
    if (!welcomeGate) return;
    welcomeOpen = false;
    document.body.classList.remove('is-gate-open');
    welcomeGate.classList.add('is-leaving');
    setTimeout(() => {
      if (welcomeGate.classList.contains('is-leaving')) welcomeGate.hidden = true;
    }, 1220);
    syncZoomDockVisibility();
    syncFollowCatVisibility();
  }

  function showWhisper(label, text, durationMs = 6400) {
    if (!whisperEl || welcomeOpen) return;
    if (whisperTimer) clearTimeout(whisperTimer);
    whisperBadge.textContent = label || '';
    whisperText.textContent = text || '';
    whisperEl.hidden = false;
    whisperEl.classList.add('is-visible');
    whisperTimer = setTimeout(() => {
      whisperEl.classList.remove('is-visible');
      whisperTimer = setTimeout(() => {
        if (!whisperEl.classList.contains('is-visible')) whisperEl.hidden = true;
      }, 280);
    }, durationMs);
  }

  function resetHeartBtn() {
    currentNoteLiked = false;
    if (noteHeartBtn) {
      noteHeartBtn.classList.remove('is-liked');
      noteHeartBtn.setAttribute('aria-pressed', 'false');
    }
    if (noteHeartLabel) noteHeartLabel.textContent = loc.ui.heartReactBtn;
  }

  function openNote({ badge = '', title = '', body = '' }) {
    if (!noteModal) return;
    currentNoteTitle = title || '';
    resetHeartBtn();
    noteBadge.textContent = badge;
    noteBadge.hidden = !badge;
    noteTitle.textContent = title;
    noteBody.textContent = body;
    if (!noteModal.open) noteModal.showModal();
    syncZoomDockVisibility();
    syncFollowCatVisibility();
  }

  function closeNote() {
    if (noteModal?.open) noteModal.close();
  }

  function updateDiscoveryCount(done, total = 6) {
    currentDiscovered = [done, total];
    if (journalCount) {
      journalCount.textContent = `${formatDigits(done, currentLang)}/${formatDigits(total, currentLang)}`;
    }
  }

  function updateCatMood(mood = 'curious', _affection = 35) {
    currentCatMood = mood || 'curious';
    if (!catPillLabel) return;
    const label = loc.catMoodLabels[currentCatMood] || loc.catMoodLabels.curious;
    catPillLabel.textContent = `${loc.catPillPrefix}${label}`;
  }

  function setCatBarVisible(vis) {
    catBarRequested = !!vis;
    syncFollowCatVisibility();
  }

  function renderJournal() {
    if (!journalList) return;
    const { secrets, discovered, nextSecret } = getJournalSnapshot();
    journalList.innerHTML = '';

    const hintBox = document.createElement('div');
    hintBox.className = 'journal-next-hint';
    if (nextSecret) {
      const lbl = document.createElement('strong');
      lbl.textContent = `${nextSecret.animalLabel}: `;
      hintBox.appendChild(lbl);
      hintBox.appendChild(document.createTextNode(nextSecret.hint));
    } else {
      hintBox.textContent = loc.ui.journalAllDone;
    }
    journalList.appendChild(hintBox);

    secrets.forEach((s) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'journal-item' + (discovered.has(s.id) ? ' is-found' : '');
      const t = document.createElement('span');
      t.className = 'journal-item-title';
      t.textContent = s.title;
      const st = document.createElement('span');
      st.className = 'journal-item-status';
      st.textContent = discovered.has(s.id) ? loc.ui.journalOpened : s.animalLabel;
      row.append(t, st);
      row.addEventListener('click', () => {
        closeJournal();
        if (onOpenSecretFromJournal) onOpenSecretFromJournal(s);
      });
      journalList.appendChild(row);
    });
  }

  function openJournal() {
    if (!journalModal) return;
    renderJournal();
    if (!journalModal.open) journalModal.showModal();
    syncZoomDockVisibility();
    syncFollowCatVisibility();
  }

  function closeJournal() {
    if (journalModal?.open) journalModal.close();
  }

  function setTableBarVisible(vis) {
    if (tableBar) tableBar.hidden = !vis;
    syncFollowCatVisibility();
  }

  function setSanctuaryBarVisible(vis) {
    if (sanctuaryBar) sanctuaryBar.hidden = !vis;
    syncFollowCatVisibility();
  }

  function setCandleBarVisible(vis) {
    if (candleBar) candleBar.hidden = !vis;
    syncFollowCatVisibility();
  }

  function setCakeCutBarVisible(vis, alreadyCut = false) {
    currentCakeCut = !!alreadyCut;
    if (cakeCutBar) cakeCutBar.hidden = !vis;
    if (cutFireworksBtn) cutFireworksBtn.hidden = !alreadyCut;
    if (cutCakeLabel) cutCakeLabel.textContent = alreadyCut ? loc.ui.recutCakeBtn : loc.ui.cutCakeBtn;
    syncFollowCatVisibility();
  }

  function setGiftBarVisible(vis, melodyIdx = 0) {
    currentMelodyIdx = melodyIdx;
    if (giftBar) giftBar.hidden = !vis;
    if (melodyLabel) melodyLabel.textContent = loc.melodies[melodyIdx % loc.melodies.length] || loc.ui.switchMelodyBtn;
    syncFollowCatVisibility();
  }

  function setStarMapBarVisible(vis, alreadyOpen = false) {
    currentStarMapOpen = !!alreadyOpen;
    if (starMapBar) starMapBar.hidden = !vis;
    if (starMapLabel) starMapLabel.textContent = alreadyOpen ? loc.ui.replayStarMapBtn : loc.ui.openStarMapBtn;
    syncFollowCatVisibility();
  }

  function setFireworksBarVisible(vis) {
    if (fireworksBar) fireworksBar.hidden = !vis;
    syncFollowCatVisibility();
  }

  function setCutsceneActive(active) {
    cutsceneActive = !!active;
    syncZoomDockVisibility();
    syncFollowCatVisibility();
  }

  function setMicActive(on) {
    currentMicOn = !!on;
    if (!micBtn) return;
    micBtn.classList.toggle('is-active', currentMicOn);
    micBtn.setAttribute('aria-pressed', String(currentMicOn));
    if (micLabel) micLabel.textContent = currentMicOn ? loc.ui.micListening : loc.ui.micBtn;
  }

  function setMicLevel(lv) {
    if (micFill) micFill.style.transform = `scaleX(${Math.max(0, Math.min(1, lv))})`;
  }

  function setCarrier(mode) {
    carrierMode = mode === 'crane' ? 'crane' : 'lantern';
    carrierBtns.forEach((b) => {
      const act = b.dataset.carrier === carrierMode;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });
  }

  function openWishDrawer() {
    if (!wishDrawer) return;
    if (!wishDrawer.open) wishDrawer.showModal();
    syncZoomDockVisibility();
    syncFollowCatVisibility();
  }

  function closeWishDrawer() {
    if (wishDrawer?.open) wishDrawer.close();
  }

  function submitWish() {
    const val = wishInput ? wishInput.value.trim() : '';
    if (onLaunchWish) onLaunchWish({ text: val, mode: carrierMode });
    if (wishInput) wishInput.value = '';
    closeWishDrawer();
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'ar';
    loc = getLocale(currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = loc.dir;
    document.title = loc.pageTitle;

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', loc.pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', loc.welcome.subtitle);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', loc.welcome.subtitle);

    langPills.forEach((b) => {
      const act = b.dataset.lang === currentLang;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });
    if (welcomeDate) welcomeDate.textContent = loc.welcome.date;
    if (welcomePrelude) welcomePrelude.textContent = loc.welcome.prelude;
    if (welcomeGreeting) welcomeGreeting.textContent = loc.welcome.greeting;
    if (welcomeSubtitle) welcomeSubtitle.textContent = loc.welcome.subtitle;
    if (welcomeWhisper) welcomeWhisper.textContent = loc.welcome.whisper;
    if (enterBtn) enterBtn.textContent = worldReady ? loc.welcome.enterBtn : loc.welcome.loadingBtn;

    if (canvasEl) canvasEl.setAttribute('aria-label', loc.a11y.canvasAria);
    if (moodDock) moodDock.setAttribute('aria-label', loc.a11y.moodsAria);
    moodBtns.forEach((b) => {
      const label = loc.presets[b.dataset.preset];
      if (label) b.setAttribute('aria-label', label);
    });
    if (journalBtn) journalBtn.setAttribute('aria-label', loc.a11y.journalAria);
    if (langBtn) langBtn.setAttribute('aria-label', loc.a11y.langAria);
    if (langBtnLabel) langBtnLabel.textContent = loc.langShort;
    if (musicBtn) musicBtn.setAttribute('aria-label', loc.musicUI.openAria);
    if (audioBtn) audioBtn.setAttribute('aria-label', loc.a11y.audioAria);
    if (zoomDock) zoomDock.setAttribute('aria-label', loc.a11y.zoomAria);
    if (zoomInBtn) zoomInBtn.setAttribute('aria-label', loc.a11y.zoomIn);
    if (zoomOutBtn) zoomOutBtn.setAttribute('aria-label', loc.a11y.zoomOut);
    if (resetViewBtn) resetViewBtn.setAttribute('aria-label', loc.a11y.resetView);
    if (overviewBtn) overviewBtn.setAttribute('aria-label', loc.a11y.overview);
    if (vistaDock) vistaDock.setAttribute('aria-label', loc.a11y.stationsAria);
    if (contextLostBtn) contextLostBtn.setAttribute('aria-label', loc.a11y.reloadAria);
    if (catBar) catBar.setAttribute('aria-label', loc.a11y.catBarAria);
    if (carrierRow) carrierRow.setAttribute('aria-label', loc.a11y.carrierAria);

    stationBtns.forEach((b) => {
      const idx = Number(b.dataset.vista);
      if (loc.stations[idx]) b.textContent = loc.stations[idx];
    });

    if (catPetLabel) catPetLabel.textContent = loc.ui.catPetBtn;
    if (catPlayLabel) catPlayLabel.textContent = loc.ui.catPlayBtn;
    if (catTreatLabel) catTreatLabel.textContent = loc.ui.catTreatBtn;
    if (catGuideLabel) catGuideLabel.textContent = loc.ui.catGuideBtn;
    if (quickGiftLabel) quickGiftLabel.textContent = loc.ui.openGiftQuickBtn;
    if (quickLetterLabel) quickLetterLabel.textContent = loc.ui.openLetterQuickBtn;
    if (sanctuaryMeteorLabel) sanctuaryMeteorLabel.textContent = loc.ui.sanctuaryMeteorBtn;
    if (sanctuaryWishLabel) sanctuaryWishLabel.textContent = loc.ui.openWishBtn;
    if (sanctuaryKeepsakeLabel) sanctuaryKeepsakeLabel.textContent = loc.keepsake.btnLabel;
    if (micLabel) micLabel.textContent = currentMicOn ? loc.ui.micListening : loc.ui.micBtn;
    if (tapBlowLabel) tapBlowLabel.textContent = loc.ui.tapBlowBtn;
    if (cutCakeLabel) cutCakeLabel.textContent = currentCakeCut ? loc.ui.recutCakeBtn : loc.ui.cutCakeBtn;
    if (cutFireworksLabel) cutFireworksLabel.textContent = loc.ui.cutFireworksBtn;
    if (relightLabel) relightLabel.textContent = loc.ui.relightBtn;
    if (melodyLabel) melodyLabel.textContent = loc.melodies[currentMelodyIdx % loc.melodies.length] || loc.ui.switchMelodyBtn;
    if (closeGiftLabel) closeGiftLabel.textContent = loc.ui.closeGiftBtn;
    if (starMapLabel) starMapLabel.textContent = currentStarMapOpen ? loc.ui.replayStarMapBtn : loc.ui.openStarMapBtn;
    if (launchFireworksLabel) launchFireworksLabel.textContent = loc.ui.launchFireworksBtn;
    if (openWishLabel) openWishLabel.textContent = loc.ui.openWishBtn;

    if (musicHeading) musicHeading.textContent = loc.musicUI.heading;
    if (musicTrackList) musicTrackList.setAttribute('aria-label', loc.musicUI.heading);
    if (musicPrevBtn) musicPrevBtn.setAttribute('aria-label', loc.musicUI.prev);
    if (musicNextBtn) musicNextBtn.setAttribute('aria-label', loc.musicUI.next);
    if (musicCloseBtn) musicCloseBtn.textContent = loc.ui.closeBtn;
    syncMusicState(musicState);

    if (wishHeading) wishHeading.textContent = loc.ui.wishHeading;
    if (wishInput) wishInput.placeholder = loc.ui.wishPlaceholder;
    if (carrierLanternBtn) carrierLanternBtn.textContent = loc.ui.carrierLantern;
    if (carrierCraneBtn) carrierCraneBtn.textContent = loc.ui.carrierCrane;
    if (wishSubmit) wishSubmit.textContent = loc.ui.launchBtn;
    if (wishCloseBtn) wishCloseBtn.textContent = loc.ui.closeBtn;

    if (noteHeartLabel) noteHeartLabel.textContent = currentNoteLiked ? loc.ui.heartReactDone : loc.ui.heartReactBtn;
    if (noteCloseBtn) noteCloseBtn.textContent = loc.ui.closeBtn;

    if (journalHeading) journalHeading.textContent = loc.ui.journalTitle;
    if (keepsakeJournalLabel) keepsakeJournalLabel.textContent = loc.keepsake.btnLabel;
    if (journalCloseBtn) journalCloseBtn.textContent = loc.ui.closeBtn;
    if (journalModal?.open) renderJournal();

    updateDiscoveryCount(currentDiscovered[0], currentDiscovered[1]);
    updateCatMood(currentCatMood);
  }

  // Event bindings
  langPills.forEach((b) => {
    b.addEventListener('click', () => {
      if (onLanguageChange) onLanguageChange(b.dataset.lang);
    });
  });
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const idx = SUPPORTED_LANGS.indexOf(currentLang);
      const next = SUPPORTED_LANGS[(idx + 1) % SUPPORTED_LANGS.length];
      if (onLanguageChange) onLanguageChange(next);
    });
  }
  if (musicBtn) musicBtn.addEventListener('click', openMusicDrawer);
  if (musicPrevBtn) musicPrevBtn.addEventListener('click', () => { if (onPrevTrack) onPrevTrack(); });
  if (musicPlayBtn) musicPlayBtn.addEventListener('click', () => { if (onToggleMusicPlay) onToggleMusicPlay(); });
  if (musicNextBtn) musicNextBtn.addEventListener('click', () => { if (onNextTrack) onNextTrack(); });

  if (keepsakeJournalBtn) keepsakeJournalBtn.addEventListener('click', () => { if (onSaveKeepsake) onSaveKeepsake(); });
  if (sanctuaryKeepsakeBtn) sanctuaryKeepsakeBtn.addEventListener('click', () => { if (onSaveKeepsake) onSaveKeepsake(); });

  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      if (!worldReady) return;
      hideWelcomeGate();
      if (onEnterWorld) onEnterWorld();
    });
  }

  if (followCatBtn) {
    followCatBtn.addEventListener('click', () => {
      setCatBarVisible(!catBarRequested);
    });
  }
  if (catPetBtn) catPetBtn.addEventListener('click', () => { if (onCatPet) onCatPet(); });
  if (catPlayBtn) catPlayBtn.addEventListener('click', () => { if (onCatPlay) onCatPlay(); });
  if (catTreatBtn) catTreatBtn.addEventListener('click', () => { if (onCatTreat) onCatTreat(); });
  if (catGuideBtn) {
    catGuideBtn.addEventListener('click', () => {
      setCatBarVisible(false);
      if (onCatGuide) onCatGuide();
      else if (onFollowCat) onFollowCat();
    });
  }

  if (quickGiftBtn) quickGiftBtn.addEventListener('click', () => { if (onQuickOpenGift) onQuickOpenGift(); });
  if (quickLetterBtn) quickLetterBtn.addEventListener('click', () => { if (onQuickOpenLetter) onQuickOpenLetter(); });
  if (summonMeteorBtn) summonMeteorBtn.addEventListener('click', () => { if (onSummonMeteor) onSummonMeteor(); });
  if (sanctuaryWishBtn) sanctuaryWishBtn.addEventListener('click', () => { if (onOpenWish) onOpenWish(); });

  if (noteHeartBtn) {
    noteHeartBtn.addEventListener('click', () => {
      if (currentNoteLiked) return;
      currentNoteLiked = true;
      noteHeartBtn.classList.add('is-liked');
      noteHeartBtn.setAttribute('aria-pressed', 'true');
      if (noteHeartLabel) noteHeartLabel.textContent = loc.ui.heartReactDone;
      if (onHeartNote) onHeartNote(currentNoteTitle);
    });
  }

  if (journalBtn) journalBtn.addEventListener('click', openJournal);

  if (micBtn) micBtn.addEventListener('click', () => { if (onBlowMic) onBlowMic(); });
  if (tapBlowBtn) tapBlowBtn.addEventListener('click', () => { if (onBlowTap) onBlowTap(); });
  if (cutCakeBtn) cutCakeBtn.addEventListener('click', () => { if (onCutCake) onCutCake(); });
  if (cutFireworksBtn) cutFireworksBtn.addEventListener('click', () => { if (onLaunchFireworks) onLaunchFireworks(); });
  if (relightBtn) relightBtn.addEventListener('click', () => { if (onRelightCandles) onRelightCandles(); });

  if (switchMelodyBtn) switchMelodyBtn.addEventListener('click', () => { if (onSwitchMelody) onSwitchMelody(); });
  if (closeGiftBtn) closeGiftBtn.addEventListener('click', () => { if (onCloseGift) onCloseGift(); });
  if (starMapBtn) starMapBtn.addEventListener('click', () => { if (onOpenStarMap) onOpenStarMap(); });
  if (launchFireworksBtn) launchFireworksBtn.addEventListener('click', () => { if (onLaunchFireworks) onLaunchFireworks(); });
  if (openWishBtn) openWishBtn.addEventListener('click', () => { if (onOpenWish) onOpenWish(); });

  carrierBtns.forEach((b) => b.addEventListener('click', () => setCarrier(b.dataset.carrier)));
  if (wishSubmit) wishSubmit.addEventListener('click', submitWish);
  if (wishInput) {
    wishInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitWish();
      }
    });
  }

  return {
    applyLanguage,
    setWorldReady,
    hideWelcomeGate,
    isWelcomeOpen: () => welcomeOpen,
    showWhisper,
    openNote,
    closeNote,
    setJournalProvider: (fn) => { getJournalSnapshot = fn; },
    updateDiscoveryCount,
    updateCatMood,
    setCatBarVisible,
    setTableBarVisible,
    setSanctuaryBarVisible,
    setCandleBarVisible,
    setCakeCutBarVisible,
    setGiftBarVisible,
    setStarMapBarVisible,
    setFireworksBarVisible,
    setCutsceneActive,
    setMicActive,
    setMicLevel,
    openWishDrawer,
    closeWishDrawer,
    openMusicDrawer,
    closeMusicDrawer,
    syncMusicState,
    isModalOpen: () => welcomeOpen || anyDialogOpen()
  };
}
