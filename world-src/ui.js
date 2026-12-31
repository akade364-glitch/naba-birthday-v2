import { toEasternDigits, UI_TEXT, MELODY_NAMES, WELCOME_COPY, CAT_MOOD_LABELS } from './messages.js';

/**
 * Stage C2 frosted RTL overlay controller using native <dialog> top-layer modals
 * (Modern Web Guidance: showModal/close, closedby="any" + Safari fallback, no manual Esc trap).
 */
export function createWorldUI({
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
  onOpenStarMap
}) {
  const welcomeGate = document.getElementById('welcome-gate');
  const enterBtn = document.getElementById('btn-enter-world');
  const zoomDock = document.getElementById('zoom-dock');

  const followCatBtn = document.getElementById('btn-follow-cat');
  const catPillLabel = document.getElementById('cat-pill-label');
  const catBar = document.getElementById('cat-bar');
  const catPetBtn = document.getElementById('btn-cat-pet');
  const catPlayBtn = document.getElementById('btn-cat-play');
  const catTreatBtn = document.getElementById('btn-cat-treat');
  const catGuideBtn = document.getElementById('btn-cat-guide');

  const tableBar = document.getElementById('table-bar');
  const quickGiftBtn = document.getElementById('btn-quick-gift');
  const quickLetterBtn = document.getElementById('btn-quick-letter');

  const sanctuaryBar = document.getElementById('sanctuary-bar');
  const summonMeteorBtn = document.getElementById('btn-summon-meteor');
  const sanctuaryWishBtn = document.getElementById('btn-sanctuary-wish');

  const whisperEl = document.getElementById('animal-whisper');
  const whisperBadge = document.getElementById('whisper-animal');
  const whisperText = document.getElementById('whisper-text');

  const journalBtn = document.getElementById('btn-journal');
  const journalCount = document.getElementById('journal-count');
  const journalModal = document.getElementById('journal-modal');
  const journalList = document.getElementById('journal-list');

  const noteModal = document.getElementById('note-modal');
  const noteBadge = document.getElementById('note-badge');
  const noteTitle = document.getElementById('note-title');
  const noteBody = document.getElementById('note-body');
  const noteHeartBtn = document.getElementById('note-heart-btn');
  const noteHeartLabel = document.getElementById('note-heart-label');

  const candleBar = document.getElementById('candle-bar');
  const micBtn = document.getElementById('btn-mic-blow');
  const micLabel = document.getElementById('mic-blow-label');
  const micFill = document.getElementById('mic-level-fill');
  const tapBlowBtn = document.getElementById('btn-tap-blow');

  const cakeCutBar = document.getElementById('cake-cut-bar');
  const cutCakeBtn = document.getElementById('btn-cut-cake');
  const cutFireworksBtn = document.getElementById('btn-cut-fireworks');
  const relightBtn = document.getElementById('btn-relight');

  const giftBar = document.getElementById('gift-bar');
  const switchMelodyBtn = document.getElementById('btn-switch-melody');
  const melodyLabel = document.getElementById('melody-label');
  const closeGiftBtn = document.getElementById('btn-close-gift');

  const starMapBar = document.getElementById('starmap-bar');
  const starMapBtn = document.getElementById('btn-open-starmap');
  const starMapLabel = document.getElementById('starmap-label');

  const fireworksBar = document.getElementById('fireworks-bar');
  const launchFireworksBtn = document.getElementById('btn-launch-fireworks');
  const openWishBtn = document.getElementById('btn-open-wish');

  const wishDrawer = document.getElementById('wish-drawer');
  const wishInput = document.getElementById('wish-input');
  const wishSubmit = document.getElementById('wish-submit');
  const carrierBtns = Array.from(document.querySelectorAll('[data-carrier]'));

  let whisperTimer = null;
  let carrierMode = 'lantern';
  let welcomeOpen = Boolean(welcomeGate && !welcomeGate.hidden);
  let worldReady = false;
  let cutsceneActive = false;
  let catBarRequested = false;
  let currentNoteLiked = false;
  let currentNoteTitle = '';
  let getJournalSnapshot = () => ({ secrets: [], discovered: new Set(), nextSecret: null });

  function anyDialogOpen() {
    return Boolean(noteModal?.open || journalModal?.open || wishDrawer?.open);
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
  [noteModal, journalModal, wishDrawer].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
      syncZoomDockVisibility();
      syncFollowCatVisibility();
    });
  });

  function setWorldReady(ready) {
    worldReady = !!ready;
    if (!enterBtn) return;
    enterBtn.disabled = !worldReady;
    enterBtn.dataset.ready = String(worldReady);
    enterBtn.textContent = worldReady ? WELCOME_COPY.enterBtn : WELCOME_COPY.loadingBtn;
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
    if (noteHeartLabel) noteHeartLabel.textContent = UI_TEXT.heartReactBtn;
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
    if (journalCount) {
      journalCount.textContent = `${toEasternDigits(done)}/${toEasternDigits(total)}`;
    }
  }

  function updateCatMood(mood = 'curious', _affection = 35) {
    if (!catPillLabel) return;
    const label = CAT_MOOD_LABELS[mood] || CAT_MOOD_LABELS.curious;
    catPillLabel.textContent = `القطة • ${label}`;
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
      hintBox.textContent = UI_TEXT.journalAllDone;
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
      st.textContent = discovered.has(s.id) ? 'مفتوح' : s.animalLabel;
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
    if (cakeCutBar) cakeCutBar.hidden = !vis;
    if (cutFireworksBtn) cutFireworksBtn.hidden = !alreadyCut;
    if (cutCakeBtn) cutCakeBtn.querySelector('span').textContent = alreadyCut ? 'أعيدي القطع' : UI_TEXT.cutCakeBtn;
    syncFollowCatVisibility();
  }

  function setGiftBarVisible(vis, melodyIdx = 0) {
    if (giftBar) giftBar.hidden = !vis;
    if (melodyLabel) melodyLabel.textContent = MELODY_NAMES[melodyIdx % MELODY_NAMES.length] || UI_TEXT.switchMelodyBtn;
    syncFollowCatVisibility();
  }

  function setStarMapBarVisible(vis, alreadyOpen = false) {
    if (starMapBar) starMapBar.hidden = !vis;
    if (starMapLabel) starMapLabel.textContent = alreadyOpen ? 'أعيدي عرض الخريطة' : 'افتحي خريطة سماء ١/١';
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
    if (!micBtn) return;
    micBtn.classList.toggle('is-active', !!on);
    micBtn.setAttribute('aria-pressed', String(!!on));
    if (micLabel) micLabel.textContent = on ? UI_TEXT.micListening : UI_TEXT.micBtn;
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

  // Event bindings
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
      if (noteHeartLabel) noteHeartLabel.textContent = UI_TEXT.heartReactDone;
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
    isModalOpen: () => welcomeOpen || anyDialogOpen()
  };
}
