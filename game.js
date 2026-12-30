import { TRACK_DEFS, createAudioEngine } from './audio-engine.js';
import {
  TULIP_PALETTES,
  BALLOON_THEMES_PAINTERLY,
  createPainterlyMoonCanvas,
  drawPainterlyMoon,
  drawPainterlyTulip,
  drawPainterlyButterfly,
  drawPainterlyBalloon
} from './painterly-canvas.js';

/* =========================================================
   STANDALONE STAGE 6 GAME MODULE (game.html)
   - All 39 previously untranslated labels translated (ar/ckb/en)
   - mixState re-translated on applyLanguage()
   - Fixed balloon theme lookup (BALLOON_THEMES_PAINTERLY[gState.balloonTheme])
   - Removed playBalloonPop() from inflate-balloon-btn
   - Unique suffix on cloned #custom-cake-svg (zero duplicate IDs!)
   - Clear balloons when entering Step 6 Butterfly Field
   - DPR + deltaTime on FX & Butterfly Field canvases
   ========================================================= */
const GAME_I18N = {
  ar: {
    dir: 'rtl',
    langChip: 'عربي',
    pageTitle: 'مغامرة الحفلة — هدية نبأ',
    back: 'رجوع',
    home: 'الهدية',
    muteAria: 'كتم الصوت',
    unmuteAria: 'تشغيل الصوت',
    playlistHeader: 'قائمة الموسيقى',
    autoMode: 'تلقائي',
    tracksShort: { warm: 'هادئة', joy: 'احتفال', kurdish: 'Pûş û Pelaş', english: 'Sweater Weather' },
    tracks: {
      warm: { text: 'ألحان هادئة', tag: '' },
      joy: { text: 'أجواء الاحتفال', tag: '' },
      kurdish: { latin: 'Pûş û Pelaş', tag: ' (كردي)' },
      english: { latin: 'Sweater Weather', tag: ' (إنجليزي)' }
    },
    guides: {
      1: 'اختاري مكونات الكعكة وزينة الحفلة وما يليق بالقطة',
      2: 'أضيفي المكونات للوعاء، ثم اخلطي العجينة وضعيها في الفرن',
      3: 'زيّني كعكتكِ بالنكهة والإضافات وشموع المتجر',
      4: 'اقطفي ٥ زهرات توليب لمزهرية الحفلة',
      5: 'المائدة جاهزة، انفخي البالونات واحتفلي مع القطة',
      6: 'المسي أي مكان لتقفز القطة وتصطاد الفراشات'
    },
    kittenShort: {
      1: 'ذوقكِ جميل يا نبأ',
      2: 'رائحتها ستكون شهية',
      3: 'لا تنسي الشموع',
      4: 'ما أجمل هذا الحقل',
      5: 'حفلة هادئة ومميزة'
    },
    ing: { flour: 'دقيق وبيض', cream: 'فراولة وكريمة', vanilla: 'فانيليا وسكر' },
    pour: { flour: 'أضيفي الدقيق', cream: 'أضيفي الكريمة', vanilla: 'أضيفي الفانيليا' },
    balloonsLbl: 'البالونات:',
    bthemes: { rose: 'وردي وذهبي', lavender: 'لافندر', peach: 'خوخي' },
    candlesLbl: 'الشموع:',
    cstyles: { gold: 'ذهبية', pink: 'وردية', pastel: 'ملوّنة' },
    outfitLbl: 'للقطة:',
    accs: { crown: 'تاج', bow: 'فيونكة', hat: 'قبعة' },
    basket: (n) => `السلة: ${n} / ٣ مكونات`,
    next1: 'إلى المطبخ',
    mixStates: {
      prompt: 'حرّكي إصبعكِ داخل الوعاء للخلط',
      done: 'العجينة جاهزة للفرن',
      baking: 'الكعكة في الفرن، لحظات وتجهز',
      ready: 'الكعكة جاهزة للتزيين'
    },
    stirBtn: 'اخلطي واعجني',
    bakeBtn: 'اخبزي الكعكة',
    next2: 'تزيين الكعكة',
    flavors: { pink: 'فراولة', vanilla: 'فانيليا', lavender: 'لافندر', choco: 'شوكولاتة' },
    toppings: { strawberries: 'فراولة', macarons: 'ماكرون', flowers: 'ورد', gold: 'رقائق ذهب', candles: 'شموع المتجر' },
    next3: 'إلى حقل التوليب',
    picked: (n) => `المقطوفة: ${n} / ٥`,
    next4: 'العودة لغرفة الحفلة',
    inflate: (n) => `انفخي بالونة (${n}/٥)`,
    cheer: 'احتفلي وأطعمي القطة',
    next5: 'الخروج لساحة الفراشات',
    winTitle: 'أحسنتِ يا نبأ',
    winSub: (n) => {
      if (n === 1) return 'اصطدنا فراشة واحدة معاً تحت القمر';
      if (n === 2) return 'اصطدنا فراشتين معاً تحت القمر';
      if (n >= 3 && n <= 10) return `اصطدنا ${fmtNum(n)} فراشات معاً تحت القمر`;
      return `اصطدنا ${fmtNum(n)} فراشة معاً تحت القمر`;
    },
    replayBtn: 'العبي مرة أخرى',
    finishBtn: 'العودة للهدية',
    needItems: 'اختاري مكوناً واحداً على الأقل',
    needTulips: 'اقطفي زهرة توليب واحدة على الأقل',
    secUnit: ' ث',
    langAria: 'تغيير اللغة',
    playAria: 'تشغيل أو إيقاف الموسيقى',
    playlistAria: 'قائمة الموسيقى',
    closeAria: 'إغلاق',
    stepsNavAria: 'خطوات الحفلة',
    stepNames: { 1: 'المتجر', 2: 'المطبخ', 3: 'التزيين', 4: 'الحقل', 5: 'الحفلة', 6: 'الفراشات' },
    bowlAria: 'وعاء الخلط',
    cakeAria: 'كعكة مزينة',
    tulipAria: (n) => `زهرة ${n}`,
    vaseAlt: 'مزهرية توليب',
    kittenAlt: 'القطة المرافقة',
    bfCanvasAria: 'ساحة اصطياد الفراشات',
    bfSectionAria: 'لعبة اصطياد الفراشات'
  },
  ckb: {
    dir: 'rtl',
    langChip: 'کوردی',
    pageTitle: 'یاریی ئاهەنگ — دیاریی نەبە',
    back: 'گەڕانەوە',
    home: 'دیاری',
    muteAria: 'بێدەنگکردن',
    unmuteAria: 'کردنەوەی دەنگ',
    playlistHeader: 'لیستی مۆسیقا',
    autoMode: 'خۆکار',
    tracksShort: { warm: 'ئارام', joy: 'ئاهەنگ', kurdish: 'Pûş û Pelaş', english: 'Sweater Weather' },
    tracks: {
      warm: { text: 'ئاوازی هێمن و ئارام', tag: '' },
      joy: { text: 'مۆسیقای ئاهەنگ', tag: '' },
      kurdish: { latin: 'Pûş û Pelaş', tag: ' (کوردی)' },
      english: { latin: 'Sweater Weather', tag: ' (ئینگلیزی)' }
    },
    guides: {
      1: 'لە دووکانی ڕۆژبوون کەرەستەی کێک و باڵۆن و مۆمەکان هەڵبژێرە',
      2: 'کەرەستەکان تێبکە، هەویرەکە تێکەڵ بکە و بیخەرە فڕنەوە',
      3: 'کێکەکەت بە تام و شلیک و مۆمەکانی دووکان بڕازێنەوە',
      4: '٥ گوڵی تولیپ بچنە بۆ گوڵدانی ئاهەنگەکەمان',
      5: 'فوو لە باڵۆنەکان بدە و پێکەوە ئاهەنگ بگێڕین',
      6: 'پەنجە بنێ بە هەر شوێنێک تا پشیلەکە پەپوولەکان بگرێت'
    },
    kittenShort: {
      1: 'هەڵبژاردنت زۆر جوانە نەبە',
      2: 'بۆنی خۆشی دێت',
      3: 'مۆمەکان لەبیر مەکە',
      4: 'ئەم کێڵگەیە زۆر ئارامە',
      5: 'ئاهەنگێکی جوان و تایبەتە'
    },
    ing: { flour: 'ئارد و هێلکە', cream: 'شلیک و کرێم', vanilla: 'ڤانێلا و شەکر' },
    pour: { flour: 'ئاردەکە تێبکە', cream: 'کرێمەکە تێبکە', vanilla: 'ڤانێلاکە تێبکە' },
    balloonsLbl: 'باڵۆنەکان:',
    bthemes: { rose: 'پەمەیی و زێڕین', lavender: 'لاڤێندەر', peach: 'خۆخی' },
    candlesLbl: 'مۆمەکان:',
    cstyles: { gold: 'زێڕین', pink: 'پەمەیی', pastel: 'ڕەنگاوڕەنگ' },
    outfitLbl: 'بۆ پشیلەکە:',
    accs: { crown: 'تاج', bow: 'پاپییۆن', hat: 'کڵاو' },
    basket: (n) => `سەبەتە: ${n} / ٣ کەرەستە`,
    next1: 'بۆ چێشتخانە',
    mixStates: {
      prompt: 'هەویرەکە تێکەڵ بکە',
      done: 'ئامادەیە بۆ فڕن',
      baking: 'کێکەکە لە فڕندایە، کەمێکی تر ئامادەیە',
      ready: 'کێکەکە ئامادەیە بۆ ڕازاندنەوە'
    },
    stirBtn: 'تێکەڵی بکە',
    bakeBtn: 'بیخەرە فڕنەوە',
    next2: 'ڕازاندنەوەی کێک',
    flavors: { pink: 'شلیک', vanilla: 'ڤانێلا', lavender: 'لاڤێندەر', choco: 'شۆکۆلاتە' },
    toppings: { strawberries: 'شلیک', macarons: 'ماکرۆن', flowers: 'گوڵ', gold: 'پەڕەی زێڕ', candles: 'مۆمەکانی دووکان' },
    next3: 'بۆ کێڵگەی تولیپ',
    picked: (n) => `چنراو: ${n} / ٥`,
    next4: 'گەڕانەوە بۆ ژووری ئاهەنگ',
    inflate: (n) => `فوو لە باڵۆنێک بکە (${n}/٥)`,
    cheer: 'کێک بدە بە پشیلەکە',
    next5: 'دەرچوون بۆ گرتنی پەپوولە',
    winTitle: 'ئافەرین نەبە',
    winSub: (n) => `پێکەوە ${fmtNum(n)} پەپوولەمان گرت لەژێر مانگدا`,
    replayBtn: 'دیسان یاری بکە',
    finishBtn: 'گەڕانەوە بۆ دیاری',
    needItems: 'بە لایەنی کەمەوە یەک کەرەستە هەڵبژێرە',
    needTulips: 'بە لایەنی کەمەوە یەک گوڵی تولیپ بچنە',
    secUnit: ' چ',
    langAria: 'گۆڕینی زمان',
    playAria: 'کارپێکردن یان وەستاندنی مۆسیقا',
    playlistAria: 'لیستی مۆسیقا',
    closeAria: 'داخستن',
    stepsNavAria: 'هەنگاوەکانی ئاهەنگ',
    stepNames: { 1: 'دووکان', 2: 'چێشتخانە', 3: 'ڕازاندنەوە', 4: 'کێڵگە', 5: 'ئاهەنگ', 6: 'پەپوولەکان' },
    bowlAria: 'قاپی تێکەڵکردن',
    cakeAria: 'کێکی ڕازاوە',
    tulipAria: (n) => `گوڵی ${n}`,
    vaseAlt: 'گوڵدانی تولیپ',
    kittenAlt: 'پشیلە هاوڕێکە',
    bfCanvasAria: 'گۆڕەپانی گرتنی پەپوولە',
    bfSectionAria: 'یاریی گرتنی پەپوولە'
  },
  en: {
    dir: 'ltr',
    langChip: 'EN',
    pageTitle: 'Party Adventure — Gift for Naba',
    back: 'Back',
    home: 'Gift',
    muteAria: 'Mute sound',
    unmuteAria: 'Unmute sound',
    playlistHeader: 'Music playlist',
    autoMode: 'Auto',
    tracksShort: { warm: 'Piano', joy: 'Party', kurdish: 'Pûş û Pelaş', english: 'Sweater Weather' },
    tracks: {
      warm: { text: 'Warm piano', tag: '' },
      joy: { text: 'Birthday room', tag: '' },
      kurdish: { latin: 'Pûş û Pelaş', tag: ' (Kurdish)' },
      english: { latin: 'Sweater Weather', tag: ' (English)' }
    },
    guides: {
      1: 'Choose cake ingredients, balloons, candles and a kitten accessory',
      2: 'Pour the ingredients, stir the batter and bake the cake',
      3: 'Frost and decorate your cake with toppings and shop candles',
      4: 'Pick 5 tulips for the party vase',
      5: 'Inflate your chosen balloons and celebrate with the kitten',
      6: 'Tap anywhere to guide the kitten and catch butterflies'
    },
    kittenShort: {
      1: 'Lovely picks, Naba',
      2: 'This will smell wonderful',
      3: 'Do not forget the candles',
      4: 'Such a calm meadow',
      5: 'Our quiet little party'
    },
    ing: { flour: 'Flour & eggs', cream: 'Strawberries & cream', vanilla: 'Vanilla & sugar' },
    pour: { flour: 'Add flour', cream: 'Add cream', vanilla: 'Add vanilla' },
    balloonsLbl: 'Balloons:',
    bthemes: { rose: 'Rose & gold', lavender: 'Lavender', peach: 'Peach' },
    candlesLbl: 'Candles:',
    cstyles: { gold: 'Gold', pink: 'Pink', pastel: 'Pastel' },
    outfitLbl: 'For kitten:',
    accs: { crown: 'Crown', bow: 'Bow', hat: 'Hat' },
    basket: (n) => `Basket: ${n} / 3 items`,
    next1: 'To the kitchen',
    mixStates: {
      prompt: 'Swirl inside the bowl to mix',
      done: 'Batter is ready for the oven',
      baking: 'Baking in the oven, almost ready',
      ready: 'Cake is ready to decorate'
    },
    stirBtn: 'Mix batter',
    bakeBtn: 'Bake cake',
    next2: 'Decorate cake',
    flavors: { pink: 'Strawberry', vanilla: 'Vanilla', lavender: 'Lavender', choco: 'Chocolate' },
    toppings: { strawberries: 'Strawberries', macarons: 'Macarons', flowers: 'Flowers', gold: 'Gold leaf', candles: 'Shop candles' },
    next3: 'Go pick tulips',
    picked: (n) => `Picked: ${n} / 5`,
    next4: 'Return to party room',
    inflate: (n) => `Inflate balloon (${n}/5)`,
    cheer: 'Celebrate & feed kitten',
    next5: 'Catch butterflies',
    winTitle: 'Well done, Naba',
    winSub: (n) => `We caught ${n} ${n === 1 ? 'butterfly' : 'butterflies'} under the moon`,
    replayBtn: 'Play again',
    finishBtn: 'Back to gift',
    needItems: 'Pick at least one item first',
    needTulips: 'Pick at least one tulip first',
    secUnit: 's',
    langAria: 'Change language',
    playAria: 'Play or pause music',
    playlistAria: 'Music playlist',
    closeAria: 'Close',
    stepsNavAria: 'Party steps',
    stepNames: { 1: 'Shop', 2: 'Kitchen', 3: 'Decorate', 4: 'Meadow', 5: 'Party', 6: 'Butterflies' },
    bowlAria: 'Mixing bowl',
    cakeAria: 'Decorated cake',
    tulipAria: (n) => `Tulip ${n}`,
    vaseAlt: 'Tulip vase',
    kittenAlt: 'Companion kitten',
    bfCanvasAria: 'Butterfly catching field',
    bfSectionAria: 'Butterfly catching game'
  }
};

function toEastern(str) {
  return String(str).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}
function fmtNum(n) {
  return currentLang === 'en' ? String(n) : toEastern(n);
}

let currentLang = 'ar';
let mixState = 'prompt';

const gState = {
  step: 1,
  boughtIngs: new Set(),
  pouredIngs: new Set(),
  mixPct: 0,
  baked: false,
  accessory: '',
  candleStyle: 'gold',
  flavor: 'pink',
  toppings: new Set(),
  balloonTheme: 'rose',
  balloonsInflated: 0,
  pickedTulips: []
};

const FLAVOR_COLORS = {
  pink: { b: '#d99aa6', t: '#c97d8d', s: '#964c5c', d: '#fbf6ee' },
  vanilla: { b: '#efe2c2', t: '#e3cfa0', s: '#b08b49', d: '#fbf6ee' },
  lavender: { b: '#c4b1cf', t: '#ad94ba', s: '#765c84', d: '#f7f2fa' },
  choco: { b: '#785040', t: '#5d3b2d', s: '#3e251b', d: '#e6c5cd' }
};
const CANDLE_STYLES = {
  gold: ['#d4a359', '#ebd29b', '#c68f45'],
  pink: ['#d99aa6', '#c96a7b', '#e8c0c7'],
  pastel: ['#c96a7b', '#d4a359', '#9b83ab']
};

const audio = createAudioEngine(() => updateMusicUI(), 'joy');
let firstAudioGestureDone = false;
document.addEventListener('pointerdown', (e) => {
  if (firstAudioGestureDone) return;
  if (e.target && e.target.closest && e.target.closest('#music-play-btn, #audio-mute-btn, #music-drawer-toggle, #music-dialog')) {
    firstAudioGestureDone = true;
    return;
  }
  firstAudioGestureDone = true;
  audio.syncSceneAutoMusic('joy');
}, { capture: true });

// ---- Global FX Canvas (Balloons using selected theme!) ----
const fxCanvas = document.getElementById('fx-canvas');
const fCtx = fxCanvas.getContext('2d');
let fW = 0, fH = 0, fDpr = 1;
const balloons = [], confetti = [], hearts = [];

function resizeFx() {
  fDpr = Math.min(window.devicePixelRatio || 1, 2);
  fW = window.innerWidth;
  fH = window.innerHeight;
  fxCanvas.width = Math.round(fW * fDpr);
  fxCanvas.height = Math.round(fH * fDpr);
  fCtx.setTransform(fDpr, 0, 0, fDpr, 0, 0);
}

function spawnFestiveBalloon(fromBottom = true) {
  if (balloons.length >= 6) return;
  const palSet = BALLOON_THEMES_PAINTERLY[gState.balloonTheme] || BALLOON_THEMES_PAINTERLY.rose;
  const pal = palSet[Math.floor(Math.random() * palSet.length)];
  const rx = 17 + Math.random() * 9;
  balloons.push({
    x: Math.random() < 0.5 ? (22 + Math.random() * Math.max(30, fW * 0.16)) : (fW - 22 - Math.random() * Math.max(30, fW * 0.16)),
    y: fromBottom ? fH + rx * 2 + Math.random() * 36 : fH * 0.5,
    rx, ry: rx * 1.24,
    vy: -(34 + Math.random() * 28),
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: 12 + Math.random() * 14,
    pal
  });
}

function spawnBalloonBurst(n = 4) { for (let i = 0; i < n; i++) spawnFestiveBalloon(true); }

function launchConfetti(n = 48) {
  const cols = ['#d4a359', '#c96a7b', '#ead0d5', '#ad829d', '#7da38c'];
  for (let i = 0; i < n; i++) {
    confetti.push({
      x: fW * 0.5 + (Math.random() - 0.5) * 140,
      y: fH * 0.4 + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 320,
      vy: -(160 + Math.random() * 240),
      w: 5 + Math.random() * 4, h: 3 + Math.random() * 3,
      rot: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 8,
      color: cols[i % cols.length], life: 1
    });
  }
}

function spawnHearts(x, y, n = 5) {
  for (let i = 0; i < n; i++) {
    hearts.push({ x: x + (Math.random() - 0.5) * 36, y, vx: (Math.random() - 0.5) * 48, vy: -(52 + Math.random() * 58), size: 6 + Math.random() * 4, color: i % 2 ? '#d4a359' : '#c96a7b', life: 1 });
  }
}

function renderFx(time, dt) {
  fCtx.clearRect(0, 0, fW, fH);
  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    b.y += b.vy * dt;
    b.x += Math.sin(time * 0.0014 + b.swayPhase) * b.swayAmp * dt;
    if (b.y < -b.ry * 3) { balloons.splice(i, 1); continue; }
    drawPainterlyBalloon(fCtx, b, time);
  }
  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 450 * dt; c.rot += c.vRot * dt; c.life -= 0.48 * dt;
    if (c.life <= 0 || c.y > fH + 30) { confetti.splice(i, 1); continue; }
    fCtx.save(); fCtx.translate(c.x, c.y); fCtx.rotate(c.rot);
    fCtx.globalAlpha = Math.min(1, c.life * 1.4); fCtx.fillStyle = c.color;
    fCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); fCtx.restore();
  }
  for (let i = hearts.length - 1; i >= 0; i--) {
    const h = hearts[i]; h.x += h.vx * dt; h.y += h.vy * dt; h.life -= 0.9 * dt;
    if (h.life <= 0) { hearts.splice(i, 1); continue; }
    fCtx.save(); fCtx.translate(h.x, h.y); fCtx.globalAlpha = Math.max(0, h.life); fCtx.fillStyle = h.color;
    fCtx.beginPath(); fCtx.moveTo(0, h.size * 0.4);
    fCtx.bezierCurveTo(-h.size, -h.size * 0.25, -h.size * 0.9, -h.size * 1.15, 0, -h.size * 0.45);
    fCtx.bezierCurveTo(h.size * 0.9, -h.size * 1.15, h.size, -h.size * 0.25, 0, h.size * 0.4);
    fCtx.fill(); fCtx.restore();
  }
}

// ---- Toast & Music Dialog ----
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast-banner');
  el.textContent = msg;
  el.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
}

const musicDialog = document.getElementById('music-dialog');
let downOut = false;
const isOutside = (e) => {
  const r = musicDialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
};
musicDialog.addEventListener('pointerdown', (e) => { downOut = e.target === musicDialog && isOutside(e); });
musicDialog.addEventListener('pointerup', (e) => { if (downOut && e.target === musicDialog && isOutside(e)) musicDialog.close(); downOut = false; });

function appendTrackLabel(el, meta) {
  el.textContent = '';
  if (meta.latin) { const b = document.createElement('bdi'); b.dir = 'ltr'; b.textContent = meta.latin; el.appendChild(b); }
  if (meta.text) el.appendChild(document.createTextNode(meta.text));
  if (meta.tag) el.appendChild(document.createTextNode(meta.tag));
}

function updateMusicUI() {
  const t = GAME_I18N[currentLang];
  const labelEl = document.getElementById('current-track-label');
  const short = t.tracksShort[audio.activeTrackId] || t.tracksShort.joy;
  if (audio.activeTrackId === 'kurdish' || audio.activeTrackId === 'english') {
    labelEl.textContent = '';
    const b = document.createElement('bdi'); b.dir = 'ltr'; b.textContent = short; labelEl.appendChild(b);
  } else labelEl.textContent = short;

  const pUse = document.querySelector('#music-play-icon use');
  if (pUse) pUse.setAttribute('href', audio.isPlaying && !audio.isMuted ? '#ic-pause' : '#ic-play');
  document.getElementById('eq-indicator').classList.toggle('eq-paused', !audio.isPlaying || audio.isMuted);

  const muteBtn = document.getElementById('audio-mute-btn');
  const mUse = document.querySelector('#audio-mute-icon use');
  muteBtn.setAttribute('aria-pressed', String(audio.isMuted));
  muteBtn.setAttribute('aria-label', audio.isMuted ? t.unmuteAria : t.muteAria);
  if (mUse) mUse.setAttribute('href', audio.isMuted ? '#ic-volume-off' : '#ic-volume-on');

  document.getElementById('playlist-header').textContent = t.playlistHeader;
  const autoBtn = document.getElementById('music-auto-btn');
  autoBtn.textContent = t.autoMode;
  autoBtn.classList.toggle('selected', !audio.manualTrackLock);

  const list = document.getElementById('playlist-items');
  list.textContent = '';
  TRACK_DEFS.forEach((tr) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const act = audio.activeTrackId === tr.id;
    btn.className = `track-row${act ? ' is-active' : ''}`;
    const sp = document.createElement('span');
    appendTrackLabel(sp, t.tracks[tr.id]);
    const ic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    ic.setAttribute('class', 'ic ic-sm'); ic.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', act && audio.isPlaying ? '#ic-volume-on' : '#ic-music');
    ic.appendChild(use);
    btn.append(sp, ic);
    btn.addEventListener('click', () => { audio.switchTrack(tr.id, true); musicDialog.close(); });
    list.appendChild(btn);
  });
}

// ---- Kitten Companion (translate3d + short non-duplicate bubble) ----
const KITTEN_POSES = {
  idle: 'assets/kitten.webp',
  walk: 'assets/kitten_walk.webp',
  surprised: 'assets/kitten_surprised.webp',
  eat: 'assets/kitten_eat.webp',
  jump: 'assets/kitten_jump.webp'
};
const kittenActor = document.getElementById('kitten-actor');
const kittenImg = document.getElementById('kitten-img');
const kittenSpeech = document.getElementById('kitten-speech');
const kittenAccBadge = document.getElementById('kitten-acc-badge');
let kX = 12, kY = window.innerHeight - 128, kEmotionUntil = 0, speechTimer = null, cachedSW = 0;

function placeKitten(x, y) {
  kX = Math.max(8, Math.min(window.innerWidth - 104, x));
  kY = Math.max(70, Math.min(window.innerHeight - 110, y));
  kittenActor.style.transform = `translate3d(${Math.round(kX)}px, ${Math.round(kY)}px, 0)`;
  if (!kittenSpeech.classList.contains('hidden') && cachedSW > 0) {
    const cx = kX + 46, half = cachedSW / 2;
    let shift = 0;
    if (cx - half < 10) shift = 10 - (cx - half);
    else if (cx + half > window.innerWidth - 10) shift = (window.innerWidth - 10) - (cx + half);
    kittenSpeech.style.transform = `translate3d(calc(-50% + ${Math.round(shift)}px), 0, 0)`;
  }
}

function showKittenLine(msg, dur = 3200) {
  if (!msg) return;
  kittenSpeech.textContent = msg;
  kittenSpeech.classList.remove('hidden');
  cachedSW = kittenSpeech.offsetWidth || 160;
  placeKitten(kX, kY);
  if (speechTimer) clearTimeout(speechTimer);
  speechTimer = setTimeout(() => kittenSpeech.classList.add('hidden'), dur);
}

function pulseKitten(pose = 'surprised', dur = 1600) {
  kittenImg.src = KITTEN_POSES[pose] || KITTEN_POSES.idle;
  kEmotionUntil = performance.now() + dur;
}

function updateMixPctEl() {
  const pctEl = document.getElementById('kitchen-mix-pct');
  if (!pctEl) return;
  if (currentLang === 'en') {
    pctEl.dir = 'ltr';
    pctEl.textContent = `${gState.mixPct}%`;
  } else {
    pctEl.dir = 'rtl';
    pctEl.textContent = `${fmtNum(gState.mixPct)}٪`;
  }
}

function updateBfTimerEl() {
  const t = GAME_I18N[currentLang];
  const timerEl = document.getElementById('bf-timer-label');
  if (!timerEl) return;
  timerEl.dir = currentLang === 'en' ? 'ltr' : 'rtl';
  timerEl.textContent = `${fmtNum(bfTimeLeft)}${t.secUnit}`;
}

// ---- Sync All 39+ Translations ----
function applyLanguage(lang) {
  currentLang = lang === 'ku' ? 'ckb' : (GAME_I18N[lang] ? lang : 'ar');
  const t = GAME_I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = t.dir;
  document.body.setAttribute('data-lang', currentLang);
  document.title = t.pageTitle;

  document.getElementById('quick-lang-label').textContent = t.langChip;
  document.getElementById('quick-lang-btn').setAttribute('aria-label', t.langAria);
  document.getElementById('music-play-btn').setAttribute('aria-label', t.playAria);
  document.getElementById('music-drawer-toggle').setAttribute('aria-label', t.playlistAria);
  document.getElementById('music-close-btn').setAttribute('aria-label', t.closeAria);
  document.getElementById('game-back-label').textContent = t.back;
  document.getElementById('game-back-btn').setAttribute('aria-label', t.back);
  document.getElementById('home-gift-label').textContent = t.home;
  document.getElementById('home-gift-link').setAttribute('aria-label', t.home);
  document.getElementById('game-guide-text').textContent = t.guides[gState.step] || t.guides[1];

  const stepsNav = document.querySelector('[role="navigation"]');
  if (stepsNav) stepsNav.setAttribute('aria-label', t.stepsNavAria);
  document.querySelectorAll('.game-step-pill').forEach((pill) => {
    const s = Number(pill.dataset.gstep);
    if (t.stepNames[s]) pill.setAttribute('aria-label', t.stepNames[s]);
  });

  const bowlSvg = document.querySelector('#mixing-bowl-zone svg');
  if (bowlSvg) bowlSvg.setAttribute('aria-label', t.bowlAria);
  document.getElementById('custom-cake-svg').setAttribute('aria-label', t.cakeAria);
  document.querySelectorAll('[data-pick-tulip]').forEach((btn) => {
    const idx = Number(btn.dataset.pickTulip) + 1;
    btn.setAttribute('aria-label', t.tulipAria(fmtNum(idx)));
  });
  const vaseImg = document.querySelector('img[src="assets/tulip_vase.webp"]');
  if (vaseImg) vaseImg.setAttribute('alt', t.vaseAlt);
  kittenImg.setAttribute('alt', t.kittenAlt);
  document.getElementById('butterfly-game-canvas').setAttribute('aria-label', t.bfCanvasAria);
  document.getElementById('gstep-6').setAttribute('aria-label', t.bfSectionAria);

  document.getElementById('ing-flour-lbl').textContent = t.ing.flour;
  document.getElementById('ing-cream-lbl').textContent = t.ing.cream;
  document.getElementById('ing-vanilla-lbl').textContent = t.ing.vanilla;
  document.getElementById('pour-flour-btn').textContent = t.pour.flour;
  document.getElementById('pour-cream-btn').textContent = t.pour.cream;
  document.getElementById('pour-vanilla-btn').textContent = t.pour.vanilla;

  document.getElementById('sh-balloons-lbl').textContent = t.balloonsLbl;
  document.getElementById('bt-rose').textContent = t.bthemes.rose;
  document.getElementById('bt-lavender').textContent = t.bthemes.lavender;
  document.getElementById('bt-peach').textContent = t.bthemes.peach;
  document.getElementById('sh-candles-lbl').textContent = t.candlesLbl;
  document.getElementById('cs-gold').textContent = t.cstyles.gold;
  document.getElementById('cs-pink').textContent = t.cstyles.pink;
  document.getElementById('cs-pastel').textContent = t.cstyles.pastel;
  document.getElementById('sh-outfit-lbl').textContent = t.outfitLbl;
  document.getElementById('acc-crown-lbl').textContent = t.accs.crown;
  document.getElementById('acc-bow-lbl').textContent = t.accs.bow;
  document.getElementById('acc-hat-lbl').textContent = t.accs.hat;

  document.getElementById('shop-basket-status').textContent = t.basket(fmtNum(gState.boughtIngs.size));
  document.getElementById('g-next-1').textContent = t.next1;
  document.getElementById('kitchen-mix-label').textContent = t.mixStates[mixState] || t.mixStates.prompt;
  updateMixPctEl();
  document.getElementById('kitchen-stir-btn').textContent = t.stirBtn;
  document.getElementById('kitchen-bake-btn').textContent = t.bakeBtn;
  document.getElementById('g-next-2').textContent = t.next2;

  document.getElementById('fl-pink').textContent = t.flavors.pink;
  document.getElementById('fl-vanilla').textContent = t.flavors.vanilla;
  document.getElementById('fl-lavender').textContent = t.flavors.lavender;
  document.getElementById('fl-choco').textContent = t.flavors.choco;
  document.getElementById('tp-strawberries').textContent = t.toppings.strawberries;
  document.getElementById('tp-macarons').textContent = t.toppings.macarons;
  document.getElementById('tp-flowers').textContent = t.toppings.flowers;
  document.getElementById('tp-gold').textContent = t.toppings.gold;
  document.getElementById('tp-candles').textContent = t.toppings.candles;
  document.getElementById('g-next-3').textContent = t.next3;

  document.getElementById('meadow-basket-lbl').textContent = t.picked(fmtNum(gState.pickedTulips.length));
  document.getElementById('g-next-4').textContent = t.next4;
  document.getElementById('inflate-balloon-btn').textContent = t.inflate(fmtNum(gState.balloonsInflated));
  document.getElementById('g-party-cheer-btn').textContent = t.cheer;
  document.getElementById('g-next-5').textContent = t.next5;
  document.getElementById('bf-score-num').textContent = fmtNum(bfScore);
  updateBfTimerEl();
  document.getElementById('bf-replay-btn').textContent = t.replayBtn;
  document.getElementById('bf-finish-link').textContent = t.finishBtn;
  document.getElementById('bf-win-title').textContent = t.winTitle;
  document.getElementById('bf-win-sub').textContent = t.winSub(bfScore);

  if (!kittenSpeech.classList.contains('hidden') && gState.step < 6) {
    kittenSpeech.textContent = t.kittenShort[gState.step] || '';
    cachedSW = kittenSpeech.offsetWidth || 160;
    placeKitten(kX, kY);
  }
  updateMusicUI();
}

// ---- Step Navigation ----
function enterStep(stepNum) {
  gState.step = stepNum;
  if (stepNum !== 5) {
    balloons.length = 0; // Zero balloon leakage outside Step 5 (Steps 1-4 & Step 6)
  }
  const root = document.getElementById('game-root');
  root.classList.remove('shop-scene-bg', 'kitchen-scene-bg', 'meadow-scene-bg', 'luxury-room-bg', 'field-scene-bg');
  if (stepNum === 1) root.classList.add('shop-scene-bg');
  else if (stepNum === 2 || stepNum === 3) root.classList.add('kitchen-scene-bg');
  else if (stepNum === 4) root.classList.add('meadow-scene-bg');
  else if (stepNum === 5) root.classList.add('luxury-room-bg');
  else root.classList.add('field-scene-bg');

  for (let i = 1; i <= 6; i++) {
    const p = document.getElementById(`gstep-${i}`);
    if (p) p.classList.toggle('hidden', i !== stepNum);
    const pill = document.querySelector(`.game-step-pill[data-gstep="${i}"]`);
    if (pill) {
      pill.classList.toggle('active', i === stepNum);
      pill.classList.toggle('done', i < stepNum);
    }
  }

  const bfCanvas = document.getElementById('butterfly-game-canvas');
  const bfHud = document.getElementById('bf-live-hud');
  if (stepNum === 6) {
    kittenActor.classList.add('is-hidden');
    bfCanvas.classList.remove('hidden');
    bfHud.classList.remove('hidden');
    startButterflyGame();
  } else {
    stopButterflyGame();
    bfCanvas.classList.add('hidden');
    bfHud.classList.add('hidden');
    document.getElementById('bf-result-overlay').classList.add('hidden');
    kittenActor.classList.remove('is-hidden');
    placeKitten(12, window.innerHeight - 126);
    showKittenLine(GAME_I18N[currentLang].kittenShort[stepNum], 2800);
  }

  if (stepNum === 3) applyBoughtCandleColors();
  if (stepNum === 5) renderCustomPartyCake();
  applyLanguage(currentLang);
}

// Clickable done step pills!
document.querySelectorAll('.game-step-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const target = Number(pill.dataset.gstep);
    if (target < gState.step) { audio.playSoftChime(); enterStep(target); }
  });
});

// Back button steps inside Stage 6 before returning to index.html!
document.getElementById('game-back-btn').addEventListener('click', () => {
  audio.playSoftChime();
  if (gState.step > 1) enterStep(gState.step - 1);
  else window.location.href = 'index.html';
});

document.getElementById('quick-lang-btn').addEventListener('click', () => {
  const order = ['ar', 'ckb', 'en'];
  audio.playSoftChime();
  applyLanguage(order[(order.indexOf(currentLang) + 1) % order.length]);
});
document.getElementById('audio-mute-btn').addEventListener('click', () => audio.toggleMute());
document.getElementById('music-play-btn').addEventListener('click', () => audio.togglePlayPause());
document.getElementById('music-drawer-toggle').addEventListener('click', () => musicDialog.showModal());
document.getElementById('music-close-btn').addEventListener('click', () => musicDialog.close());
document.getElementById('music-auto-btn').addEventListener('click', () => { audio.setAutoMusic(); audio.syncSceneAutoMusic('joy'); musicDialog.close(); });

// ---- Step 1: Shop ----
document.querySelectorAll('[data-shop-ing]').forEach((btn) => {
  btn.addEventListener('click', () => {
    audio.ensureContext();
    gState.boughtIngs.add(btn.dataset.shopIng);
    btn.classList.add('bought');
    audio.playButterflyChime();
    const r = btn.getBoundingClientRect();
    spawnHearts(r.left + r.width / 2, r.top, 4);
    pulseKitten('surprised', 1100);
    applyLanguage(currentLang);
  });
});
document.querySelectorAll('[data-btheme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-btheme]').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    gState.balloonTheme = btn.dataset.btheme;
    spawnFestiveBalloon(true);
    audio.playSoftChime();
  });
});
document.querySelectorAll('[data-candle-style]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-candle-style]').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    gState.candleStyle = btn.dataset.candleStyle;
    audio.playSoftChime();
  });
});
document.querySelectorAll('[data-acc]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-acc]').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    gState.accessory = btn.dataset.acc;
    kittenAccBadge.classList.remove('hidden');
    kittenAccBadge.innerHTML = `<svg class="ic ic-sm" aria-hidden="true"><use href="#ic-${gState.accessory}" /></svg>`;
    audio.playCatPurr();
    pulseKitten('surprised', 1300);
  });
});

// ---- Step 2: Kitchen ----
document.querySelectorAll('[data-pour]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.pour;
    if (gState.pouredIngs.has(id)) return;
    gState.pouredIngs.add(id);
    btn.classList.add('selected', 'is-poured');
    audio.playButterflyChime();
    const batter = document.getElementById('bowl-batter');
    batter.setAttribute('opacity', String(0.35 + gState.pouredIngs.size * 0.2));
    if (id === 'cream') batter.setAttribute('fill', '#e8c0c7');
  });
});

function doMixStep() {
  if (gState.baked || gState.mixPct >= 100) return;
  gState.mixPct = Math.min(100, gState.mixPct + 10);
  updateMixPctEl();
  document.getElementById('kitchen-mix-fill').style.width = `${gState.mixPct}%`;
  audio.playSoftChime();
  if (gState.mixPct >= 100) {
    mixState = 'done';
    document.getElementById('kitchen-stir-btn').classList.add('hidden');
    document.getElementById('kitchen-bake-btn').classList.remove('hidden');
    pulseKitten('surprised', 1400);
    applyLanguage(currentLang);
  }
}
document.getElementById('kitchen-stir-btn').addEventListener('click', doMixStep);
const bowlZone = document.getElementById('mixing-bowl-zone');
let lastMix = 0;
bowlZone.addEventListener('pointerdown', (e) => { e.stopPropagation(); doMixStep(); });
bowlZone.addEventListener('pointermove', (e) => {
  if (!e.buttons) return;
  const now = performance.now();
  if (now - lastMix > 160) { lastMix = now; doMixStep(); }
});
document.getElementById('kitchen-bake-btn').addEventListener('click', () => {
  if (gState.baked) return;
  gState.baked = true;
  mixState = 'baking';
  document.getElementById('kitchen-bake-btn').classList.add('hidden');
  audio.playBreathSound();
  applyLanguage(currentLang);
  setTimeout(() => {
    mixState = 'ready';
    audio.playButterflyChime();
    launchConfetti(40);
    document.getElementById('g-next-2').classList.remove('hidden');
    pulseKitten('surprised', 1600);
    applyLanguage(currentLang);
  }, 1100);
});

// ---- Step 3: Decorate (data-ck selectors, zero duplicate IDs on clone!) ----
const customCakeSvg = document.getElementById('custom-cake-svg');
function applyBoughtCandleColors() {
  const cols = CANDLE_STYLES[gState.candleStyle] || CANDLE_STYLES.gold;
  customCakeSvg.querySelector('[data-ck="c1"]').setAttribute('fill', cols[0]);
  customCakeSvg.querySelector('[data-ck="c2"]').setAttribute('fill', cols[1]);
  customCakeSvg.querySelector('[data-ck="c3"]').setAttribute('fill', cols[2]);
}
document.querySelectorAll('[data-flavor]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-flavor]').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    const fl = FLAVOR_COLORS[btn.dataset.flavor] || FLAVOR_COLORS.pink;
    gState.flavor = btn.dataset.flavor;
    customCakeSvg.querySelector('[data-ck="bottom-tier"]').setAttribute('fill', fl.b);
    customCakeSvg.querySelector('[data-ck="bottom-tier"]').setAttribute('stroke', fl.s);
    customCakeSvg.querySelector('[data-ck="top-tier"]').setAttribute('fill', fl.t);
    customCakeSvg.querySelector('[data-ck="top-tier"]').setAttribute('stroke', fl.s);
    customCakeSvg.querySelector('[data-ck="bottom-drip"]').setAttribute('fill', fl.d);
    customCakeSvg.querySelector('[data-ck="top-drip"]').setAttribute('fill', fl.d);
    audio.playSoftChime();
  });
});
document.querySelectorAll('[data-topping]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tp = btn.dataset.topping;
    const layer = customCakeSvg.querySelector(`[data-ck="layer-${tp}"]`);
    if (gState.toppings.has(tp)) {
      gState.toppings.delete(tp);
      btn.classList.remove('selected');
      layer.setAttribute('opacity', '0');
    } else {
      gState.toppings.add(tp);
      btn.classList.add('selected');
      layer.setAttribute('opacity', '1');
      audio.playButterflyChime();
    }
  });
});

// ---- Step 4: Meadow Pick ----
document.querySelectorAll('[data-pick-tulip]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('picked')) return;
    btn.classList.add('picked');
    gState.pickedTulips.push(Number(btn.dataset.pickTulip));
    audio.playButterflyChime();
    const r = btn.getBoundingClientRect();
    spawnHearts(r.left + r.width / 2, r.top, 4);
    applyLanguage(currentLang);
    if (gState.pickedTulips.length >= 5) { launchConfetti(36); pulseKitten('surprised', 1500); }
  });
});

// ---- Step 5: Party Room ----
function renderCustomPartyCake() {
  applyBoughtCandleColors();
  const slot = document.getElementById('party-cake-slot');
  const clone = customCakeSvg.cloneNode(true);
  clone.removeAttribute('id');
  clone.querySelectorAll('[id]').forEach((el) => el.setAttribute('id', `${el.id}-party`));
  clone.style.width = '100%';
  clone.style.height = 'auto';
  slot.textContent = '';
  slot.appendChild(clone);
  spawnBalloonBurst(3);
}

// Fixed: NO playBalloonPop() during inflation!
document.getElementById('inflate-balloon-btn').addEventListener('click', () => {
  audio.playBreathSound();
  gState.balloonsInflated = Math.min(5, gState.balloonsInflated + 1);
  spawnFestiveBalloon(true);
  applyLanguage(currentLang);
  pulseKitten('jump', 1200);
});
document.getElementById('g-party-cheer-btn').addEventListener('click', () => {
  launchConfetti(48);
  spawnBalloonBurst(3);
  audio.playCatEatSound();
  pulseKitten('eat', 1800);
});

document.getElementById('g-next-1').addEventListener('click', () => {
  if (gState.boughtIngs.size === 0) { showToast(GAME_I18N[currentLang].needItems); return; }
  audio.playSoftChime(); enterStep(2);
});
document.getElementById('g-next-2').addEventListener('click', () => { audio.playSoftChime(); enterStep(3); });
document.getElementById('g-next-3').addEventListener('click', () => { audio.playSoftChime(); enterStep(4); });
document.getElementById('g-next-4').addEventListener('click', () => {
  if (gState.pickedTulips.length === 0) { showToast(GAME_I18N[currentLang].needTulips); return; }
  audio.playSoftChime(); enterStep(5);
});
document.getElementById('g-next-5').addEventListener('click', () => { audio.playSoftChime(); enterStep(6); });

// ---- Step 6: Butterfly Field (DPR + deltaTime + Painterly Canvas!) ----
const bfCanvas = document.getElementById('butterfly-game-canvas');
const bfCtx = bfCanvas.getContext('2d');
const moonSprite = createPainterlyMoonCanvas(200);
const bfWalkImg = new Image(); bfWalkImg.src = KITTEN_POSES.walk;
const bfJumpImg = new Image(); bfJumpImg.src = KITTEN_POSES.jump;

let bfRaf = null, bfTimerInt = null, bfRunning = false, bfScore = 0, bfTimeLeft = 30;
let bfW = 0, bfH = 0, bfTargets = [], bfSparkles = [], bfStars = [], bfLast = 0;
let bfCat = { x: 200, y: 400, tx: 200, ty: 400, jumpT: 0, facingLeft: false };

function stopButterflyGame() {
  bfRunning = false;
  if (bfRaf) { cancelAnimationFrame(bfRaf); bfRaf = null; }
  if (bfTimerInt) { clearInterval(bfTimerInt); bfTimerInt = null; }
}

function spawnTarget() {
  const cols = ['#d4a359', '#c96a7b', '#ad829d', '#b8cbd9', '#dda594'];
  return {
    x: 34 + Math.random() * Math.max(60, bfW - 68),
    y: 120 + Math.random() * Math.max(80, bfH - 220),
    vx: (Math.random() - 0.5) * 115,
    vy: (Math.random() - 0.5) * 78,
    phase: Math.random() * Math.PI * 2,
    color: cols[Math.floor(Math.random() * cols.length)],
    size: 13 + Math.random() * 5
  };
}

function resizeButterflyCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  bfW = window.innerWidth;
  bfH = window.innerHeight;
  bfCanvas.width = Math.round(bfW * dpr);
  bfCanvas.height = Math.round(bfH * dpr);
  bfCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  bfCat.x = Math.max(44, Math.min(bfW - 44, bfCat.x));
  bfCat.y = Math.max(120, Math.min(bfH - 64, bfCat.y));
  bfCat.tx = Math.max(44, Math.min(bfW - 44, bfCat.tx));
  bfCat.ty = Math.max(120, Math.min(bfH - 64, bfCat.ty));
  bfTargets.forEach((b) => {
    b.x = Math.max(22, Math.min(bfW - 22, b.x));
    b.y = Math.max(115, Math.min(bfH - 78, b.y));
  });
  bfStars = Array.from({ length: 85 }, () => ({ x: Math.random() * bfW, y: Math.random() * bfH * 0.72, r: 0.6 + Math.random() * 1.4, p: Math.random() * 6 }));
}

function startButterflyGame() {
  stopButterflyGame();
  bfW = window.innerWidth;
  bfH = window.innerHeight;
  bfRunning = true; bfScore = 0; bfTimeLeft = 30; bfLast = performance.now();
  bfCat = { x: bfW / 2, y: bfH * 0.72, tx: bfW / 2, ty: bfH * 0.72, jumpT: 0, facingLeft: false };
  bfTargets = Array.from({ length: 7 }, spawnTarget);
  bfSparkles = [];
  resizeButterflyCanvas();
  document.getElementById('bf-result-overlay').classList.add('hidden');
  document.getElementById('bf-score-num').textContent = fmtNum(0);
  updateBfTimerEl();

  bfTimerInt = setInterval(() => {
    if (!bfRunning) return;
    bfTimeLeft--;
    updateBfTimerEl();
    if (bfTimeLeft <= 0) {
      stopButterflyGame();
      document.getElementById('bf-win-sub').textContent = GAME_I18N[currentLang].winSub(bfScore);
      document.getElementById('bf-result-overlay').classList.remove('hidden');
      launchConfetti(60);
      audio.playCatPurr();
    }
  }, 1000);

  function loop(t) {
    if (!bfRunning) return;
    const dt = Math.min((t - bfLast) / 1000, 0.05);
    bfLast = t;

    const g = bfCtx.createLinearGradient(0, 0, 0, bfH);
    g.addColorStop(0, '#091020'); g.addColorStop(0.55, '#0f172a'); g.addColorStop(1, '#12211e');
    bfCtx.fillStyle = g; bfCtx.fillRect(0, 0, bfW, bfH);

    for (const st of bfStars) {
      bfCtx.fillStyle = `rgba(251,246,238,${(0.3 + 0.55 * Math.abs(Math.sin(t * 0.002 + st.p))).toFixed(3)})`;
      bfCtx.beginPath(); bfCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2); bfCtx.fill();
    }
    drawPainterlyMoon(bfCtx, moonSprite, bfW * 0.8, bfH * 0.22, 34);

    const tc = Math.max(16, Math.floor(bfW / 24));
    for (let i = 0; i < tc; i++) {
      const tx = (i + 0.5) * (bfW / tc);
      const h = 50 + (i % 4) * 16;
      const pal = TULIP_PALETTES[i % TULIP_PALETTES.length];
      drawPainterlyTulip(bfCtx, tx, bfH, h, 0.85, pal, Math.sin(t * 0.0018 + i) * 5, 0.15);
    }

    const dx = bfCat.tx - bfCat.x, dy = bfCat.ty - bfCat.y;
    if (Math.abs(dx) > 2) bfCat.facingLeft = dx < 0;
    const f = 1 - Math.exp(-6.5 * dt);
    bfCat.x += dx * f; bfCat.y += dy * f;
    if (bfCat.jumpT > 0) bfCat.jumpT = Math.max(0, bfCat.jumpT - dt);

    for (let i = bfTargets.length - 1; i >= 0; i--) {
      const b = bfTargets[i];
      b.x += b.vx * dt; b.y += (b.vy + Math.sin(t * 0.004 + b.phase) * 28) * dt; b.phase += 11 * dt;
      if (b.x < 22 || b.x > bfW - 22) b.vx *= -1;
      if (b.y < 115 || b.y > bfH - 78) b.vy *= -1;
      drawPainterlyButterfly(bfCtx, b.x, b.y, b.size, b.phase, b.color, 0.94, 0);
      if (Math.hypot(b.x - bfCat.x, b.y - bfCat.y) < 52) {
        bfScore++; bfCat.jumpT = 0.34; audio.playButterflyChime();
        for (let k = 0; k < 10; k++) {
          bfSparkles.push({ x: b.x, y: b.y, vx: (Math.random() - 0.5) * 190, vy: (Math.random() - 0.5) * 190, life: 1, color: b.color });
        }
        bfTargets.splice(i, 1); bfTargets.push(spawnTarget());
        document.getElementById('bf-score-num').textContent = fmtNum(bfScore);
      }
    }

    const img = bfCat.jumpT > 0 ? bfJumpImg : bfWalkImg;
    bfCtx.save(); bfCtx.translate(bfCat.x, bfCat.y);
    if (bfCat.facingLeft) bfCtx.scale(-1, 1);
    if (img.complete && img.naturalWidth > 0) bfCtx.drawImage(img, -46, -46, 92, 92);
    bfCtx.restore();

    for (let i = bfSparkles.length - 1; i >= 0; i--) {
      const sp = bfSparkles[i]; sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.life -= 1.8 * dt;
      if (sp.life <= 0) { bfSparkles.splice(i, 1); continue; }
      bfCtx.save(); bfCtx.globalAlpha = sp.life; bfCtx.fillStyle = sp.color;
      bfCtx.beginPath(); bfCtx.arc(sp.x, sp.y, 3, 0, Math.PI * 2); bfCtx.fill(); bfCtx.restore();
    }

    bfRaf = requestAnimationFrame(loop);
  }
  bfRaf = requestAnimationFrame(loop);
}

function aim(e) {
  if (!bfRunning) return;
  bfCat.tx = Math.max(44, Math.min(bfW - 44, e.clientX));
  bfCat.ty = Math.max(120, Math.min(bfH - 64, e.clientY));
}
bfCanvas.addEventListener('pointerdown', (e) => { e.stopPropagation(); aim(e); });
bfCanvas.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') { e.stopPropagation(); aim(e); } });
document.getElementById('bf-replay-btn').addEventListener('click', () => { audio.playSoftChime(); startButterflyGame(); });

// ---- Main Loop ----
let lastFrame = performance.now();
function tick(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  if (now > kEmotionUntil && kittenImg.src.indexOf('kitten.webp') === -1) kittenImg.src = KITTEN_POSES.idle;
  renderFx(now, dt);
  requestAnimationFrame(tick);
}

window.addEventListener('resize', () => {
  resizeFx();
  placeKitten(kX, kY);
  if (bfRunning) resizeButterflyCanvas();
});
resizeFx();
enterStep(1);
requestAnimationFrame(tick);
