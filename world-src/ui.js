import { toEasternDigits, UI_TEXT } from './messages.js';

/**
 * Lightweight, zero-crowding RTL frosted HUD overlay controller for Stage B.
 */
export function createWorldUI({ onBlowMic, onBlowTap, onLaunchWish, onOpenSecretFromJournal, onOpenStarMap }) {
  const whisperEl = document.getElementById('animal-whisper');
  const whisperBadge = document.getElementById('whisper-animal');
  const whisperText = document.getElementById('whisper-text');

  const journalBtn = document.getElementById('btn-journal');
  const journalCount = document.getElementById('journal-count');
  const journalModal = document.getElementById('journal-modal');
  const journalList = document.getElementById('journal-list');
  const journalClose = document.getElementById('journal-close');

  const noteModal = document.getElementById('note-modal');
  const noteBadge = document.getElementById('note-badge');
  const noteTitle = document.getElementById('note-title');
  const noteBody = document.getElementById('note-body');
  const noteClose = document.getElementById('note-close');

  const candleBar = document.getElementById('candle-bar');
  const micBtn = document.getElementById('btn-mic-blow');
  const micLabel = document.getElementById('mic-blow-label');
  const micFill = document.getElementById('mic-level-fill');
  const tapBlowBtn = document.getElementById('btn-tap-blow');

  const starMapBar = document.getElementById('starmap-bar');
  const starMapBtn = document.getElementById('btn-open-starmap');
  const starMapLabel = document.getElementById('starmap-label');

  const wishDrawer = document.getElementById('wish-drawer');
  const wishInput = document.getElementById('wish-input');
  const wishClose = document.getElementById('wish-close');
  const wishSubmit = document.getElementById('wish-submit');
  const carrierBtns = Array.from(document.querySelectorAll('[data-carrier]'));

  let whisperTimer = null;
  let carrierMode = 'lantern';
  let getJournalSnapshot = () => ({ secrets: [], discovered: new Set(), nextSecret: null });

  function showWhisper(label, text, durationMs = 5600) {
    if (!whisperEl) return;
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

  function openNote({ badge = '', title = '', body = '' }) {
    if (!noteModal) return;
    noteBadge.textContent = badge;
    noteBadge.hidden = !badge;
    noteTitle.textContent = title;
    noteBody.textContent = body;
    noteModal.hidden = false;
    requestAnimationFrame(() => noteModal.classList.add('is-open'));
  }

  function closeNote() {
    if (!noteModal) return;
    noteModal.classList.remove('is-open');
    setTimeout(() => {
      if (!noteModal.classList.contains('is-open')) noteModal.hidden = true;
    }, 220);
  }

  function updateDiscoveryCount(done, total = 6) {
    if (journalCount) {
      journalCount.textContent = `${toEasternDigits(done)}/${toEasternDigits(total)}`;
    }
  }

  function renderJournal() {
    if (!journalList) return;
    const { secrets, discovered, nextSecret } = getJournalSnapshot();
    journalList.innerHTML = '';

    if (nextSecret) {
      const hintBox = document.createElement('div');
      hintBox.className = 'journal-next-hint';
      const lbl = document.createElement('strong');
      lbl.textContent = `${nextSecret.animalLabel}: `;
      hintBox.appendChild(lbl);
      hintBox.appendChild(document.createTextNode(nextSecret.hint));
      journalList.appendChild(hintBox);
    } else {
      const doneBox = document.createElement('div');
      doneBox.className = 'journal-next-hint';
      doneBox.textContent = UI_TEXT.journalAllDone;
      journalList.appendChild(doneBox);
    }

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
    journalModal.hidden = false;
    requestAnimationFrame(() => journalModal.classList.add('is-open'));
  }

  function closeJournal() {
    if (!journalModal) return;
    journalModal.classList.remove('is-open');
    setTimeout(() => {
      if (!journalModal.classList.contains('is-open')) journalModal.hidden = true;
    }, 220);
  }

  function setCandleBarVisible(vis) {
    if (candleBar) candleBar.hidden = !vis;
  }

  function setStarMapBarVisible(vis, alreadyOpen = false) {
    if (!starMapBar) return;
    starMapBar.hidden = !vis;
    if (starMapLabel) {
      starMapLabel.textContent = alreadyOpen ? 'أعيدي عرض الخريطة' : 'افتحي خريطة سماء ١/١';
    }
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
    wishDrawer.hidden = false;
    requestAnimationFrame(() => {
      wishDrawer.classList.add('is-open');
      if (wishInput) wishInput.focus({ preventScroll: true });
    });
  }

  function closeWishDrawer() {
    if (!wishDrawer) return;
    wishDrawer.classList.remove('is-open');
    setTimeout(() => {
      if (!wishDrawer.classList.contains('is-open')) wishDrawer.hidden = true;
    }, 220);
  }

  function submitWish() {
    const val = wishInput ? wishInput.value.trim() : '';
    if (onLaunchWish) onLaunchWish({ text: val, mode: carrierMode });
    if (wishInput) wishInput.value = '';
    closeWishDrawer();
  }

  // Bind listeners
  if (journalBtn) journalBtn.addEventListener('click', openJournal);
  if (journalClose) journalClose.addEventListener('click', closeJournal);
  if (journalModal) journalModal.addEventListener('click', (e) => { if (e.target === journalModal) closeJournal(); });

  if (noteClose) noteClose.addEventListener('click', closeNote);
  if (noteModal) noteModal.addEventListener('click', (e) => { if (e.target === noteModal) closeNote(); });

  if (micBtn) micBtn.addEventListener('click', () => { if (onBlowMic) onBlowMic(); });
  if (tapBlowBtn) tapBlowBtn.addEventListener('click', () => { if (onBlowTap) onBlowTap(); });
  if (starMapBtn) starMapBtn.addEventListener('click', () => { if (onOpenStarMap) onOpenStarMap(); });

  carrierBtns.forEach((b) => b.addEventListener('click', () => setCarrier(b.dataset.carrier)));
  if (wishSubmit) wishSubmit.addEventListener('click', submitWish);
  if (wishClose) wishClose.addEventListener('click', closeWishDrawer);
  if (wishInput) {
    wishInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitWish();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNote();
      closeJournal();
      closeWishDrawer();
    }
  });

  return {
    showWhisper,
    openNote,
    closeNote,
    setJournalProvider: (fn) => { getJournalSnapshot = fn; },
    updateDiscoveryCount,
    setCandleBarVisible,
    setStarMapBarVisible,
    setMicActive,
    setMicLevel,
    openWishDrawer,
    closeWishDrawer,
    isModalOpen: () => (!noteModal?.hidden) || (!journalModal?.hidden) || (!wishDrawer?.hidden)
  };
}
