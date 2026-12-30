import { TRACK_DEFS, createAudioEngine } from './audio-engine.js';
import {
  BALLOON_THEMES_PAINTERLY,
  createPainterlyMoonCanvas,
  drawPainterlyButterfly,
  drawPainterlyBalloon,
  drawSkyLantern,
  computeCoverRect,
  drawBreathingMoonCorona,
  drawNocturnalMist,
  createBokehParticles,
  updateAndDrawBokeh,
  drawLanternTulipReflection,
  renderMidnightKeepsakeCard
} from './painterly-canvas.js';

/* =========================================================
   1. MULTILINGUAL COPY (ar / ckb / en — Audit §4 Applied)
   - Strict ckb Sorani Unicode (zero ك ي ى ة ـ)
   - Unified digits: Eastern in ar/ckb, Western in en
   - Warm human tone, zero AI cliché or sparkle spam
   - Latin titles isolated via <bdi dir="ltr"> in DOM builder
   ========================================================= */
const I18N = {
  ar: {
    dir: 'rtl',
    langChip: 'عربي',
    pageTitle: 'هدية نبأ — ١/١',
    back: 'رجوع',
    muteAria: 'كتم الصوت',
    unmuteAria: 'تشغيل الصوت',
    dateSeal: '١/١',
    hint: 'اضغطي على اسمكِ للدخول. يمكنكِ سحب القطة لأي مكان، أو لمسها ولمس الفراشة للعب والحديث معهما.',
    hintOk: 'هيا نبدأ',
    welcomeSub: 'ليلة هادئة تحت القمر لكِ',
    name: 'نبأ',
    introTapSub: 'اضغطي على اسمكِ للدخول',
    roomBanner: '١/١ — يحتفل العالم بعام جديد، ونحتفل بكِ أنتِ',
    micBlow: 'انفخي بالميكروفون',
    micListening: 'انفخي بهدوء نحو الميكروفون',
    tapBlow: 'أطفئي الشموع باللمس',
    knifeHint: 'مرّري السكين فوق الكعكة، أو اضغطي عليها لتقطعي قطعة',
    slicedBadge: 'جاهزة',
    feedKitten: 'أطعمي القطة قطعة كيك',
    toTable: 'إلى الطاولة والرسالة',
    relight: 'إعادة إشعال الشموع',
    tabLetter: 'الرسالة',
    tabJar: 'جرة السعادة',
    tabGift: 'هديتكِ',
    envelopeLabel: 'افتحي رسالة المعايدة',
    cardTitle: 'رسالة معايدة',
    cardBody: `عيد ميلاد مبارك نبأ،
كل عام وأنتِ بألف خير،
كل عام وأنتِ موجودة معنا، ومبتسمة دائماً،
وكل عام وأنتِ تعيشين أجمل لحظات حياتكِ.
عيد ميلاد سعيد، وعمر طويل،
وأتمنى لكِ عاماً جميلاً وسعيداً يشبهكِ.`,
    closeCard: 'الانتقال إلى هديتكِ',
    jarHint: 'اضغطي على الجرة لسحب ورقة جديدة',
    jarAria: 'سحب رسالة من جرة السعادة',
    jarNotes: [
      'أتمنى أن يحمل لكِ هذا العام أياماً دافئة تشبه لطف قلبكِ',
      'ابتسامتكِ تجعل أبسط اللحظات أجمل، لا تغيبيها أبداً',
      'في كل بداية عام (١/١)، أنتِ أجمل ما يُحتفل به',
      'هدوؤكِ وصوتكِ الجميل نعمة لكل من حولكِ',
      'تستحقين راحة البال، وكل الدلال، وأجمل المفاجآت السعيدة',
      'ليكن عامكِ الجديد مليئاً بالطمأنينة، والضحك الصادق، والأمنيات المحققة',
      'أنتِ نادرة بلطفكِ وحضوركِ، كل عام وأنتِ بخير يا نبأ'
    ],
    giftLabel: 'افتحي هديتكِ',
    tulipsTapPrompt: 'اضغطي على كل زهرة توليب لتقرئي ما تخبّئه',
    becauseTitle: 'لأنكِ نبأ',
    becauseLines: [
      'رقتكِ وأصالتكِ الكردية لا تشبه أحداً',
      'دفء قلبكِ يسبقكِ إلى كل مكان',
      'حضوركِ وحده يملأ المكان هدوءاً وجمالاً',
      'هادئة، لكن صوتكِ يترك أثراً جميلاً في المكان',
      'وتستحقين كل الدلال والاهتمام، اليوم وكل يوم'
    ],
    revealAll: 'اقرئيها كلها',
    toFinale: 'إلى حقل التوليب والفوانيس',
    tableCakeBadge: 'شاركي القطة قطعة كيك',
    finaleTitle: 'أطلقي أمنية ١/١ في السماء',
    wishPlaceholder: 'اكتبي أمنيتكِ هنا',
    launchLantern: 'أطلقي',
    openWishBtn: 'أطلقي أمنية',
    playButterflies: 'الفراشات',
    saveKeepsake: 'بطاقة ذكرى',
    playlistHeader: 'قائمة الموسيقى',
    autoMode: 'تلقائي',
    tracksShort: {
      warm: 'هادئة',
      joy: 'احتفال',
      kurdish: 'Pûş û Pelaş',
      english: 'Sweater Weather'
    },
    tracks: {
      warm: { text: 'ألحان هادئة', tag: '' },
      joy: { text: 'أجواء الاحتفال', tag: '' },
      kurdish: { latin: 'Pûş û Pelaş', tag: ' (كردي)' },
      english: { latin: 'Sweater Weather', tag: ' (إنجليزي)' }
    },
    kittenTalk: {
      2: [
        'مياو، أهلاً بكِ يا نبأ في حقل التوليب',
        'اسحبيني لأي مكان، أو المسِي الفراشة لنلعب معاً',
        'كل عام وأنتِ بخير يا نبأ'
      ],
      3: [
        'تمنّي أمنية للعام الجديد ثم أطفئي الشموع',
        'هذه الكعكة تبدو شهية، مياو',
        'أنتظر قطعتي الصغيرة من الكعكة يا نبأ'
      ],
      4: [
        'افتحي الرسالة، وجرّبي جرة السعادة أيضاً',
        'كل زهرة توليب تخبّئ سطراً لكِ',
        'هل أشارككِ قطعة صغيرة من الكيك؟'
      ],
      5: [
        'انظري إلى السماء، أطلقي فانوس أمنيتكِ',
        'الفراشات تطير حولنا تحت القمر',
        'عام جديد سعيد يا نبأ'
      ],
      eat: [
        'أطيب كيك تذوقته، شكراً يا نبأ',
        'مياو، أسعدني أنكِ شاركتِني كعكتكِ',
        'لذيذة جداً، عامكِ حلو مثلها'
      ],
      butterfly: [
        'هاها، الفراشة لامست أنفي',
        'طيري يا فراشتي الصغيرة',
        'ما أجمل اللعب تحت القمر'
      ],
      drag: [
        'أحلق معكِ يا نبأ',
        'ضعيني قرب أزهار التوليب'
      ]
    },
    kittenExpr: {
      cakeSurprised: [
        'ما أجمل هذه الكعكة يا نبأ، أطفئي الشموع واحفظي لي أول قطعة',
        'عيني على الكعكة، هل لي بقطعة منها؟'
      ],
      windBlow: [
        'وووه، نفختكِ طيّرتني مع وشاحي. لنقطع الكعكة الآن',
        'يا قوة هذه النفخة، طرتُ في الهواء'
      ],
      cakeSliced: [
        'تقطّعت الكعكة، أنا جاهزة لقطعتي يا نبأ'
      ],
      eatMore: [
        'يا سلام، هل تعطيني قطعة أخرى يا نبأ؟',
        'لذيذة حقاً، عامكِ مليء بالفرح'
      ],
      jealousLetter: [
        'هممف، رسالة طويلة لنبأ، وأنا أين حصتي من الدلال؟',
        'أغار قليلاً من هذه الرسالة، لا تنسي مرافقتكِ الصغيرة'
      ],
      happyJar: [
        'كلمات تملأ القلب هدوءاً وسعادة',
        'حسناً، تستحقين كل هذه الكلمات الجميلة يا نبأ'
      ],
      giftSurprised: [
        'أزهار توليب تضيء لكِ، كم هي جميلة'
      ],
      jumpLantern: [
        'انتظر يا فانوس، أريد أن أرى أمنية نبأ',
        'سأقفز وأقرأ أمنيتكِ قبل أن تصل للقمر'
      ],
      balloonPop: [
        'بووب، أحب فرقعة البالونات',
        'واحدة أخرى يا نبأ'
      ]
    },
    toastKeepsake: 'تم حفظ بطاقة الذكرى',
    toastMicDenied: 'الميكروفون غير متاح، استخدمي زر اللمس',
    defaultWish: 'عام هادئ ومليء بالطمأنينة يا نبأ',
    a11y: {
      navStagesAria: 'مراحل الهدية',
      stageDotLabels: ['حقل التوليب', 'غرفة الكعكة', 'الطاولة والرسالة', 'الفوانيس والذكرى'],
      langSwitchAria: 'تغيير اللغة',
      playPauseAria: 'تشغيل أو إيقاف الموسيقى',
      playlistAria: 'قائمة الموسيقى',
      closeAria: 'إغلاق',
      hintHeading: 'تلميح سريع',
      stage1Aria: 'اختيار اللغة',
      stage2Aria: 'مدخل حقل التوليب',
      stage3Aria: 'غرفة الكعكة والشموع',
      stage4Aria: 'الطاولة والرسالة والهدية',
      stage5Aria: 'حقل التوليب والفوانيس',
      kittenAlt: 'القطة المرافقة',
      cakeHitAria: 'كعكة عيد الميلاد',
      cakeImgAlt: 'كعكة عيد الميلاد بالشموع',
      knifeAria: 'تقطيع الكعكة بالسكين',
      tableTabsAria: 'محتويات الطاولة',
      tulipAria: ['زهرة توليب ١', 'زهرة توليب ٢', 'زهرة توليب ٣', 'زهرة توليب ٤', 'زهرة توليب ٥'],
      wishInputAria: 'أمنية العام الجديد',
      butterflyAria: 'اللعب مع الفراشة'
    }
  },
  ckb: {
    dir: 'rtl',
    langChip: 'کوردی',
    pageTitle: 'دیاریی نەبە — ١/١',
    back: 'گەڕانەوە',
    muteAria: 'بێدەنگکردن',
    unmuteAria: 'کردنەوەی دەنگ',
    dateSeal: '١/١',
    hint: 'پەنجە بنێ بە ناوەکەتدا بۆ چوونە ژوورەوە. دەتوانیت پشیلەکە بۆ هەر شوێنێک ڕابکێشیت و لەگەڵ پەپوولەکە یاری بکەیت.',
    hintOk: 'با دەست پێ بکەین',
    welcomeSub: 'شەوێکی ئارام لەژێر مانگدا بۆ تۆ',
    name: 'نەبە',
    introTapSub: 'پەنجە بنێ بە ناوەکەتدا',
    roomBanner: '١/١ — جیهان ئاهەنگی سەری ساڵ دەگێڕێت، ئێمەش ئاهەنگی تۆ دەگێڕین',
    micBlow: 'بە مایکرۆفۆن فوو بکە',
    micListening: 'بە نەرمی فوو لە مایکرۆفۆنەکە بکە',
    tapBlow: 'مۆمەکان بکوژێنەوە',
    knifeHint: 'چەقۆکە بەسەر کێکەکەدا ببە، یان دەستی لێ بدە بۆ بڕینی پارچەیەک',
    slicedBadge: 'ئامادەیە',
    feedKitten: 'پارچەیەک کێک بدە بە پشیلەکە',
    toTable: 'دانیشتن لای مێزەکە و نامەکە',
    relight: 'داگیرساندنەوەی مۆمەکان',
    tabLetter: 'نامە',
    tabJar: 'شووشەی خۆشی',
    tabGift: 'دیاری',
    envelopeLabel: 'نامەی پیرۆزبایی بکەرەوە',
    cardTitle: 'نامەی پیرۆزبایی',
    cardBody: `ڕۆژبوونت پیرۆز بێت نەبە،
هەموو ساڵێکت بە خێر و خۆشی بێت،
هەموو ساڵێک لەگەڵمان بیت و هەمیشە دەم بە خەندە بیت،
هەموو ساڵێک جوانترین ساتەکانی ژیانت بژیت.
ڕۆژبوونت پیرۆز و تەمەن درێژ بیت،
هیوای ساڵێکی جوان و خۆشت بۆ دەخوازم کە لە خۆت بچێت.`,
    closeCard: 'بەرەو دیارییەکەت',
    jarHint: 'پەنجە بنێ بە شووشەکەدا بۆ ڕاکێشانی نامەیەکی نوێ',
    jarAria: 'ڕاکێشانی نامە لە شووشەی خۆشی',
    jarNotes: [
      'هیوادارم ئەم ساڵە پڕ بێت لە ڕۆژی گەرم وەک میهرەبانی دڵت',
      'خەندەکەت سادەترین ساتەکان دەکاتە جوانترین یادگاری',
      'لە هەموو سەری ساڵێکدا (١/١)، تۆ جوانترین هۆکاری ئاهەنگگێڕانیت',
      'ئارامی و دەنگە خۆشەکەت نیعمەتێکە بۆ هەموو دەوروبەرت',
      'تۆ شایەنی هەموو ئارامی و ناز و خۆشییەکی دونیایت',
      'ساڵی نوێت پڕ بێت لە ئاسوودەیی و بەدیهاتنی خەونەکانت',
      'تۆ زۆر تایبەت و میهرەبانیت، ڕۆژبوونت پیرۆز بێت نەبە'
    ],
    giftLabel: 'دیارییەکەت بکەرەوە',
    tulipsTapPrompt: 'پەنجە بنێ بە هەر گوڵی تولیپێکدا بۆ خوێندنەوەی نهێنییەکەی',
    becauseTitle: 'چونکە تۆ نەبەیت',
    becauseLines: [
      'ناسکی و ڕەسەنایەتییە کوردییەکەت لە هیچ کەس ناچێت',
      'گەرمی دڵت پێش ئامادەبوونت لە هەموو شوێنێک هەست پێ دەکرێت',
      'تەنها ئامادەبوونت شوێنەکە پڕ دەکات لە هێمنی و جوانی',
      'بێدەنگیت، بەڵام دەنگە خۆشەکەت شوێنەوارێکی شیرین جێ دەهێڵێت',
      'نەبەش شایەنی هەموو ناز و گرنگیپێدانێکە، ئەمڕۆ و هەموو ڕۆژێک'
    ],
    revealAll: 'هەموویان بخوێنەوە',
    toFinale: 'بەرەو باخچەی تولیپ و فانۆسەکان',
    tableCakeBadge: 'کێک بدە بە پشیلەکە',
    finaleTitle: 'خۆزگەی ١/١ هەڵبدە بۆ ئاسمان',
    wishPlaceholder: 'خۆزگە جوانەکەت لێرە بنووسە',
    launchLantern: 'هەڵیدە',
    openWishBtn: 'خۆزگەیەک',
    playButterflies: 'پەپوولەکان',
    saveKeepsake: 'کارتی یادگاری',
    playlistHeader: 'لیستی مۆسیقا',
    autoMode: 'خۆکار',
    tracksShort: {
      warm: 'ئارام',
      joy: 'ئاهەنگ',
      kurdish: 'Pûş û Pelaş',
      english: 'Sweater Weather'
    },
    tracks: {
      warm: { text: 'ئاوازی هێمن و ئارام', tag: '' },
      joy: { text: 'مۆسیقای ئاهەنگ', tag: '' },
      kurdish: { latin: 'Pûş û Pelaş', tag: ' (کوردی)' },
      english: { latin: 'Sweater Weather', tag: ' (ئینگلیزی)' }
    },
    kittenTalk: {
      2: [
        'میاو، بەخێربێیت نەبە بۆ باخچەی تولیپ',
        'ڕامبکێشە بۆ هەر شوێنێک، یان دەست لە پەپوولەکە بدە',
        'ڕۆژبوونت پیرۆز بێت نەبە'
      ],
      3: [
        'خۆزگەیەک بخوازە پاشان مۆمەکان بکوژێنەوە',
        'کێکەکە زۆر جوان و بەتامە، میاو',
        'چاوەڕێی پارچە کێکەکەی خۆمم نەبە'
      ],
      4: [
        'نامەکە بکەرەوە و کاغەزێک لە شووشەی خۆشی ڕابکێشە',
        'هەر گوڵی تولیپێک نهێنییەکی جوانی تێدایە',
        'دەکرێت پارچەیەک کێکم پێ بدەیت؟'
      ],
      5: [
        'سەیری ئاسمان بکە، فانۆسی خۆزگەکەت هەڵبدە',
        'پەپوولەکان لە دەورمان دەفڕن لەژێر مانگدا',
        'ساڵی نوێت پیرۆز بێت نەبە'
      ],
      eat: [
        'ئۆۆۆ خۆشترین کێکە نەبە، سوپاس',
        'میاو، سوپاس کە کێکەکەت لەگەڵم بەش کرد',
        'بەتامە، هەموو ساڵێکت شیرین بێت'
      ],
      butterfly: [
        'هاها، پەپوولەکە لووتم ختوکە دەدات',
        'بفڕە پەپوولە بچکۆلانەکەم',
        'چەند خۆشە یاریکردن لەژێر مانگدا'
      ],
      drag: [
        'لەگەڵ تۆ دەفڕم نەبە',
        'بمخە لای گوڵە تولیپەکان'
      ]
    },
    kittenExpr: {
      cakeSurprised: [
        'ئەم کێکە چەند جوانە نەبە، مۆمەکان بکوژێنەوە و یەکەم پارچەم بۆ هەڵبگرە'
      ],
      windBlow: [
        'ئۆۆۆه، فووەکەت زۆر بەهێز بوو، منیش فڕیم. کوا پارچە کێکەکەم؟'
      ],
      cakeSliced: [
        'کێکەکە بڕدرا، من ئامادەم، پارچەیەکی خۆشم پێ بدە نەبە'
      ],
      eatMore: [
        'ئممم زۆر بەتامە، پارچەیەکی تریشم پێ دەدەیت؟'
      ],
      jealousLetter: [
        'هممف، نامەیەکی زۆر جوانە بۆ نەبە، ئەی من چی؟ منیش لەلاتم'
      ],
      happyJar: [
        'چەند وشەیەکی شیرینن، کەمێک ئیرەییم پێ دێت'
      ],
      giftSurprised: [
        'گوڵە تولیپەکان دەدرەوشێنەوە بۆ تۆ، چەند جوانن'
      ],
      jumpLantern: [
        'بوەستە فانۆس، دەمەوێت بزانم خۆزگەی نەبە چییە لە ناویدا'
      ],
      balloonPop: [
        'بووپ، حەزم لە تەقاندنی باڵۆنەکانە'
      ]
    },
    toastKeepsake: 'کارتی یادگارییەکە هەڵگیرا',
    toastMicDenied: 'مایکرۆفۆن کارا نەبوو، دوگمەی دەست بەکاربهێنە',
    defaultWish: 'ساڵێکی پڕ لە خۆشی و ئارامی بۆ تۆ نەبە',
    a11y: {
      navStagesAria: 'قۆناغەکانی دیارییەکە',
      stageDotLabels: ['باخچەی تولیپ', 'ژووری کێک', 'مێز و نامە', 'فانۆس و یادگاری'],
      langSwitchAria: 'گۆڕینی زمان',
      playPauseAria: 'لێدان یان ڕاگرتنی مۆسیقا',
      playlistAria: 'لیستی مۆسیقا',
      closeAria: 'داخستن',
      hintHeading: 'ڕێنماییی خێرا',
      stage1Aria: 'هەڵبژاردنی زمان',
      stage2Aria: 'دەروازەی باخچەی تولیپ',
      stage3Aria: 'ژووری کێک و مۆمەکان',
      stage4Aria: 'مێز و نامە و دیاری',
      stage5Aria: 'باخچەی تولیپ و فانۆسەکان',
      kittenAlt: 'پشیلە هاوڕێکە',
      cakeHitAria: 'کێکی ڕۆژبوون',
      cakeImgAlt: 'کێکی ڕۆژبوون بە مۆمەکانەوە',
      knifeAria: 'بڕینی کێک بە چەقۆ',
      tableTabsAria: 'بەشەکانی مێزەکە',
      tulipAria: ['گوڵی تولیپی ١', 'گوڵی تولیپی ٢', 'گوڵی تولیپی ٣', 'گوڵی تولیپی ٤', 'گوڵی تولیپی ٥'],
      wishInputAria: 'خۆزگەی ساڵی نوێ',
      butterflyAria: 'یاریکردن لەگەڵ پەپوولەکە'
    }
  },
  en: {
    dir: 'ltr',
    langChip: 'EN',
    pageTitle: 'A Gift for Naba — 1/1',
    back: 'Back',
    muteAria: 'Mute sound',
    unmuteAria: 'Unmute sound',
    dateSeal: '1/1',
    hint: 'Tap your name to enter. You can drag the kitten anywhere, or tap her and the butterfly to play.',
    hintOk: 'Let us begin',
    welcomeSub: 'A quiet night under the moon for you',
    name: 'Naba',
    introTapSub: 'Tap your name to step inside',
    roomBanner: '1/1 — The world rings in a new year, and we celebrate you',
    micBlow: 'Blow into mic',
    micListening: 'Blow gently toward your microphone',
    tapBlow: 'Tap to blow candles',
    knifeHint: 'Drag the knife across the cake, or tap it to cut a slice',
    slicedBadge: 'Sliced',
    feedKitten: 'Share a slice with kitten',
    toTable: 'Sit at the table and card',
    relight: 'Relight candles',
    tabLetter: 'Letter',
    tabJar: 'Joy jar',
    tabGift: 'Your gift',
    envelopeLabel: 'Open your birthday letter',
    cardTitle: 'Birthday Letter',
    cardBody: `Happy Birthday, Naba,
Wishing you a wonderful year ahead,
May you always be with us, smiling gently,
And living the most beautiful moments of your life.
Happy birthday and a long, peaceful life,
I wish you a year as lovely and bright as you are.`,
    closeCard: 'Continue to your gift',
    jarHint: 'Tap the jar to pull another little note',
    jarAria: 'Pull a note from the joy jar',
    jarNotes: [
      'May this year bring days as warm as your kind heart',
      'Your smile turns quiet evenings into memories worth keeping',
      'Every 1/1, you are the loveliest reason to celebrate',
      'Your calm presence and lovely voice are a gift to everyone around you',
      'You deserve peace of mind, gentle care, and happy surprises',
      'May your year hold laughter, quiet rest, and wishes kept',
      'Rare in grace and kindness — Happy Birthday, Naba'
    ],
    giftLabel: 'Open your gift',
    tulipsTapPrompt: 'Tap each tulip to read what it holds',
    becauseTitle: 'Because You Are Naba',
    becauseLines: [
      'Your grace and Kurdish roots are one of a kind',
      'The warmth of your heart reaches everyone before you speak',
      'Your presence alone softens and brightens the room',
      'Quiet by nature, yet your voice leaves a lasting mark',
      'And you deserve all the care and affection, today and always'
    ],
    revealAll: 'Read all lines',
    toFinale: 'To the tulip field',
    tableCakeBadge: 'Share cake with kitten',
    finaleTitle: 'Release a 1/1 wish',
    wishPlaceholder: 'Write your wish here',
    launchLantern: 'Release',
    openWishBtn: 'Make a wish',
    playButterflies: 'Butterflies',
    saveKeepsake: 'Keepsake card',
    playlistHeader: 'Music playlist',
    autoMode: 'Auto',
    tracksShort: {
      warm: 'Piano',
      joy: 'Party',
      kurdish: 'Pûş û Pelaş',
      english: 'Sweater Weather'
    },
    tracks: {
      warm: { text: 'Warm piano', tag: '' },
      joy: { text: 'Birthday room', tag: '' },
      kurdish: { latin: 'Pûş û Pelaş', tag: ' (Kurdish)' },
      english: { latin: 'Sweater Weather', tag: ' (English)' }
    },
    kittenTalk: {
      2: [
        'Meow, welcome to the tulip field, Naba',
        'Drag me anywhere, or tap my butterfly to play',
        'Happy Birthday, Naba'
      ],
      3: [
        'Make a wish for the new year, then blow out the candles',
        'That cake looks lovely, meow',
        'Saving room for my tiny slice'
      ],
      4: [
        'Open your letter, and try the joy jar too',
        'Each tulip holds a quiet note for you',
        'Could I share a bite of cake?'
      ],
      5: [
        'Look up at the sky — send up a wish lantern',
        'Butterflies are drifting under the moon',
        'Happy New Year, Naba'
      ],
      eat: [
        'The best cake, thank you Naba',
        'Meow, thank you for sharing with me',
        'So sweet — may your year be just as kind'
      ],
      butterfly: [
        'Hehe, the butterfly brushed my nose',
        'Flutter away, little friend',
        'Such a calm night under the moon'
      ],
      drag: [
        'Up we go, Naba',
        'Set me down near the tulips'
      ]
    },
    kittenExpr: {
      cakeSurprised: [
        'What a lovely cake, Naba — blow out the candles and save me the first slice'
      ],
      windBlow: [
        'Whoa, that birthday blow lifted my scarf right off. Cake time now?'
      ],
      cakeSliced: [
        'Sliced and ready — may I have a small piece, Naba?'
      ],
      eatMore: [
        'Mmm, may I have one more tiny bite, Naba?'
      ],
      jealousLetter: [
        'Hmph, such a long letter for Naba — do not forget your little companion'
      ],
      happyJar: [
        'Kind words — okay, I am only a little jealous'
      ],
      giftSurprised: [
        'Tulips blooming softly just for you'
      ],
      jumpLantern: [
        'Wait up, lantern — I want to read Naba’s wish'
      ],
      balloonPop: [
        'Pop — I love party balloons'
      ]
    },
    toastKeepsake: 'Keepsake card saved',
    toastMicDenied: 'Microphone unavailable — use the tap button',
    defaultWish: 'A quiet wish for a gentle year ahead, Naba',
    a11y: {
      navStagesAria: 'Gift stages',
      stageDotLabels: ['Tulip field', 'Cake room', 'Table and letter', 'Lanterns and keepsake'],
      langSwitchAria: 'Change language',
      playPauseAria: 'Play or pause music',
      playlistAria: 'Music playlist',
      closeAria: 'Close',
      hintHeading: 'Quick hint',
      stage1Aria: 'Language selection',
      stage2Aria: 'Tulip field entrance',
      stage3Aria: 'Cake and candles room',
      stage4Aria: 'Table, letter, and gift',
      stage5Aria: 'Tulip field and lanterns',
      kittenAlt: 'Companion kitten',
      cakeHitAria: 'Birthday cake',
      cakeImgAlt: 'Birthday cake with candles',
      knifeAria: 'Slice the cake with the knife',
      tableTabsAria: 'Table contents',
      tulipAria: ['Tulip 1', 'Tulip 2', 'Tulip 3', 'Tulip 4', 'Tulip 5'],
      wishInputAria: 'New year wish',
      butterflyAria: 'Play with the butterfly'
    }
  }
};

/* =========================================================
   2. STATE & SHARED AUDIO ENGINE
   ========================================================= */
let currentLang = 'ar';
let currentStage = 1;
let isFinaleMode = false;
let lastSavedWish = '';
let jarNoteIdx = 0;
let activeTulipIdx = 0;
let allTulipsShown = false;
let giftOpened = false;
let candlesBlown = false;
let cakeSliced = false;
let posesPreloaded = false;
let activeSpeechRef = null; // { kind: 'talk'|'expr', key, idx }

const audio = createAudioEngine(() => updateMusicUI());

function normalizeLang(lang) {
  if (lang === 'ku') return 'ckb';
  return I18N[lang] ? lang : 'ar';
}

/* =========================================================
   3. PHOTOREALISTIC MIDNIGHT ATMOSPHERE CANVAS (Transparent!)
   - Composites live corona, mist, bokeh, fireflies, lanterns &
     butterflies over #field-bg-img (assets/field_bg.webp)
   ========================================================= */
const fieldBgLayer = document.getElementById('field-bg-layer');
const fieldBgImg = document.getElementById('field-bg-img');
const nightCanvas = document.getElementById('night-canvas');
const nCtx = nightCanvas.getContext('2d');
const moonSprite = createPainterlyMoonCanvas(256);

const FIELD_IMG_W = 1080;
const FIELD_IMG_H = 1920;
const FIELD_MOON_POS = { cx: 0.4968, cy: 0.2126, r_w: 0.116, r_h: 0.0653 };
const KEEPSAKE_MOON_POS = { nx: FIELD_MOON_POS.cx, ny: FIELD_MOON_POS.cy, nr: FIELD_MOON_POS.r_w };

let nW = 0, nH = 0, nDpr = 1;
let bokehParticles = [], shootingStars = [], ambientButterflies = [];
let skyLanterns = [], fireworks = [];

function resizeNightCanvas() {
  nDpr = Math.min(window.devicePixelRatio || 1, 2);
  nW = window.innerWidth;
  nH = window.innerHeight;
  nightCanvas.width = Math.round(nW * nDpr);
  nightCanvas.height = Math.round(nH * nDpr);
  nCtx.setTransform(nDpr, 0, 0, nDpr, 0, 0);

  bokehParticles = createBokehParticles(nW, nH);

  ambientButterflies = Array.from({ length: 7 }, () => ({
    x: Math.random() * nW,
    y: nH * 0.2 + Math.random() * nH * 0.54,
    vx: (Math.random() - 0.5) * 44,
    vy: (Math.random() - 0.5) * 22,
    wingPhase: Math.random() * Math.PI * 2,
    color: ['#6ec6ff', '#dceeff', '#9ec5f2', '#f2c97d'][Math.floor(Math.random() * 4)],
    size: 7.5 + Math.random() * 4.5
  }));
}

function getScreenMoonPos() {
  const cover = computeCoverRect(FIELD_IMG_W, FIELD_IMG_H, nW, nH);
  return {
    x: cover.offsetX + FIELD_MOON_POS.cx * FIELD_IMG_W * cover.scale,
    y: cover.offsetY + FIELD_MOON_POS.cy * FIELD_IMG_H * cover.scale,
    r: FIELD_MOON_POS.r_w * FIELD_IMG_W * cover.scale
  };
}

function spawnSkyLantern(wishText) {
  skyLanterns.push({
    x: nW * (0.26 + Math.random() * 0.48),
    y: nH * 0.79,
    vx: (Math.random() - 0.5) * 14,
    vy: -(42 + Math.random() * 18),
    wobble: Math.random() * Math.PI * 2,
    scale: 0.94 + Math.random() * 0.24,
    seed: Math.random() * 100,
    text: wishText || ''
  });
}

function spawnFireworkBurst(x, y) {
  const palette = ['#f2c97d', '#eef6ff', '#6ec6ff', '#d4a359', '#9ec5f2'];
  for (let i = 0; i < 32; i++) {
    const ang = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.16;
    const spd = 68 + Math.random() * 136;
    fireworks.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 1,
      r: 1.5 + Math.random() * 1.4
    });
  }
}

function getCanvasFontFamily() {
  if (currentLang === 'ckb') return 'Vazirmatn, sans-serif';
  if (currentLang === 'en') return '"Plus Jakarta Sans", sans-serif';
  return '"Readex Pro", sans-serif';
}

function renderNightScene(time, dt) {
  nCtx.clearRect(0, 0, nW, nH);

  // Breathing moon corona aligned precisely over photographic moon disc
  const moon = getScreenMoonPos();
  drawBreathingMoonCorona(nCtx, moon.x, moon.y, moon.r, time);

  // Delicate silver-blue shooting stars (dt-scaled probability)
  const shootProb = (isFinaleMode ? 0.58 : 0.24) * dt;
  if (Math.random() < shootProb) {
    shootingStars.push({
      x: Math.random() * nW * 0.78 + nW * 0.12,
      y: Math.random() * nH * 0.24,
      vx: -(360 + Math.random() * 220),
      vy: 145 + Math.random() * 105,
      life: 1
    });
  }
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const st = shootingStars[i];
    st.x += st.vx * dt;
    st.y += st.vy * dt;
    st.life -= 1.25 * dt;
    if (st.life <= 0) { shootingStars.splice(i, 1); continue; }
    const sg = nCtx.createLinearGradient(st.x, st.y, st.x - st.vx * 0.14, st.y - st.vy * 0.14);
    sg.addColorStop(0, `rgba(220, 238, 255, ${st.life})`);
    sg.addColorStop(1, 'rgba(110, 198, 255, 0)');
    nCtx.strokeStyle = sg;
    nCtx.lineWidth = 1.6;
    nCtx.beginPath();
    nCtx.moveTo(st.x, st.y);
    nCtx.lineTo(st.x - st.vx * 0.14, st.y - st.vy * 0.14);
    nCtx.stroke();
  }

  // Restrained midnight fireworks in Stage 5
  if (isFinaleMode && Math.random() < 0.62 * dt) {
    spawnFireworkBurst(nW * (0.16 + Math.random() * 0.68), nH * (0.14 + Math.random() * 0.28));
  }
  for (let i = fireworks.length - 1; i >= 0; i--) {
    const fw = fireworks[i];
    fw.x += fw.vx * dt;
    fw.y += fw.vy * dt;
    fw.vy += 86 * dt;
    fw.vx *= Math.pow(0.45, dt);
    fw.life -= 0.78 * dt;
    if (fw.life <= 0) { fireworks.splice(i, 1); continue; }
    nCtx.save();
    nCtx.globalAlpha = Math.max(0, fw.life);
    nCtx.fillStyle = fw.color;
    nCtx.beginPath();
    nCtx.arc(fw.x, fw.y, fw.r, 0, Math.PI * 2);
    nCtx.fill();
    nCtx.restore();
  }

  // Drifting nocturnal mist ribbons above the tulip horizon
  drawNocturnalMist(nCtx, nW, nH, time);

  // Warm golden reflection cast down onto royal-blue tulips from rising wish lanterns
  drawLanternTulipReflection(nCtx, skyLanterns, nW, nH);

  // Golden #F2C97D rice-paper wish lanterns
  const lanternFont = getCanvasFontFamily();
  for (let i = skyLanterns.length - 1; i >= 0; i--) {
    const l = skyLanterns[i];
    l.x += (l.vx + Math.sin(time * 0.0018 + l.wobble) * 16) * dt;
    l.y += l.vy * dt;
    if (l.y < -80) { skyLanterns.splice(i, 1); continue; }
    drawSkyLantern(nCtx, l, lanternFont);
  }

  // 3 depth layers of bokeh circles, cyan/silver starlight motes & golden fireflies
  updateAndDrawBokeh(nCtx, bokehParticles, nW, nH, time, dt);

  // Translucent glass-silk butterflies reflecting blue moonlight
  for (const b of ambientButterflies) {
    b.x += b.vx * dt;
    b.y += (b.vy + Math.sin(time * 0.0026 + b.wingPhase) * 18) * dt;
    b.wingPhase += 7.5 * dt;
    if (b.x < -30) b.x = nW + 30;
    if (b.x > nW + 30) b.x = -30;
    if (b.y < 60 || b.y > nH * 0.8) b.vy *= -1;
    drawPainterlyButterfly(nCtx, b.x, b.y, b.size, b.wingPhase, b.color, 0.86, Math.atan2(b.vy, b.vx) * 0.16);
  }
}

/* =========================================================
   4. GLOBAL FX CANVAS (DPR + deltaTime + Auto Balloon Clear)
   ========================================================= */
const fxCanvas = document.getElementById('fx-canvas');
const fCtx = fxCanvas.getContext('2d');
let fW = 0, fH = 0, fDpr = 1;
const fxButterflies = [], stardust = [], confetti = [], hearts = [], balloons = [];
let isPointerDown = false, pointerX = 0, pointerY = 0, lastSpawnTime = 0;

function resizeFxCanvas() {
  fDpr = Math.min(window.devicePixelRatio || 1, 2);
  fW = window.innerWidth;
  fH = window.innerHeight;
  fxCanvas.width = Math.round(fW * fDpr);
  fxCanvas.height = Math.round(fH * fDpr);
  fCtx.setTransform(fDpr, 0, 0, fDpr, 0, 0);
}

function spawnFestiveBalloon(fromBottom = true) {
  if (balloons.length >= 6) return;
  const theme = BALLOON_THEMES_PAINTERLY.rose;
  const pal = theme[Math.floor(Math.random() * theme.length)];
  const rx = 17 + Math.random() * 9;
  balloons.push({
    x: Math.random() < 0.5 ? (20 + Math.random() * Math.max(32, fW * 0.16)) : (fW - 20 - Math.random() * Math.max(32, fW * 0.16)),
    y: fromBottom ? fH + rx * 2 + Math.random() * 40 : fH * (0.28 + Math.random() * 0.6),
    rx,
    ry: rx * 1.24,
    vy: -(32 + Math.random() * 28),
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: 14 + Math.random() * 14,
    pal
  });
}

function spawnBalloonBurst(count = 5) {
  for (let i = 0; i < count; i++) spawnFestiveBalloon(true);
}

function tryPopBalloon(px, py) {
  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    if (Math.hypot((px - b.x) / b.rx, (py - b.y) / b.ry) <= 1.25) {
      balloons.splice(i, 1);
      audio.playBalloonPop();
      for (let k = 0; k < 14; k++) {
        confetti.push({
          x: b.x, y: b.y,
          vx: (Math.random() - 0.5) * 280,
          vy: (Math.random() - 0.65) * 280,
          w: 5 + Math.random() * 4,
          h: 3.5 + Math.random() * 3.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          color: k % 2 === 0 ? b.pal.main : '#f2c97d',
          life: 1
        });
      }
      spawnFloatingHearts(b.x, b.y, 3);
      if (currentStage >= 2) {
        setKittenEmotion('surprised', 2000, 'kitten-surprised-pop');
        showExpressiveSpeech('balloonPop', 2600);
      }
      return true;
    }
  }
  return false;
}

function spawnFxButterfly(x, y, burst = false) {
  const colors = ['#6ec6ff', '#dceeff', '#9ec5f2', '#f2c97d', '#eef6ff'];
  const speed = burst ? 110 + Math.random() * 170 : 48 + Math.random() * 88;
  const angle = Math.random() * Math.PI * 2;
  fxButterflies.push({
    x, y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - (burst ? 52 : 36),
    size: 7.5 + Math.random() * 5,
    wingPhase: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1,
    decay: burst ? 0.48 : 0.62
  });
}

function spawnFloatingHearts(x, y, count = 6) {
  for (let i = 0; i < count; i++) {
    hearts.push({
      x: x + (Math.random() - 0.5) * 40,
      y: y + (Math.random() - 0.5) * 16,
      vx: (Math.random() - 0.5) * 56,
      vy: -(58 + Math.random() * 68),
      size: 6 + Math.random() * 5,
      color: i % 2 === 0 ? '#6ec6ff' : '#f2c97d',
      life: 1
    });
  }
}

function drawCanvasHeart(ctx, x, y, s, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(-s, -s * 0.25, -s * 0.9, -s * 1.15, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.9, -s * 1.15, s, -s * 0.25, 0, s * 0.4);
  ctx.fill();
  ctx.restore();
}

function spawnStardust(x, y) {
  stardust.push({
    x: x + (Math.random() - 0.5) * 14,
    y: y + (Math.random() - 0.5) * 14,
    vx: (Math.random() - 0.5) * 42,
    vy: -(18 + Math.random() * 44),
    r: Math.random() * 2 + 0.9,
    color: Math.random() > 0.35 ? '#dceeff' : '#f2c97d',
    life: 1
  });
}

function launchButterflyBurst(count = 24, cx = window.innerWidth / 2, cy = window.innerHeight / 2) {
  for (let i = 0; i < count; i++) {
    spawnFxButterfly(cx + (Math.random() - 0.5) * 90, cy + (Math.random() - 0.5) * 55, true);
  }
}

function launchConfetti(count = 64) {
  const colors = ['#f2c97d', '#6ec6ff', '#dceeff', '#2b6e63', '#eef6ff'];
  for (let i = 0; i < count; i++) {
    confetti.push({
      x: fW * 0.5 + (Math.random() - 0.5) * 160,
      y: fH * 0.38 + (Math.random() - 0.5) * 50,
      vx: (Math.random() - 0.5) * 340,
      vy: -(180 + Math.random() * 280),
      w: 5.5 + Math.random() * 4.5,
      h: 3.5 + Math.random() * 3,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  }
}

function isInteractiveTarget(target) {
  return !!(target && target.closest && target.closest('button, a, input, dialog, #draggable-knife, #top-nav-bar, #kitten-actor, .parchment-card, #wish-sheet'));
}

window.addEventListener('pointerdown', (e) => {
  if (isInteractiveTarget(e.target)) return;
  isPointerDown = true;
  pointerX = e.clientX;
  pointerY = e.clientY;
  if (!tryPopBalloon(pointerX, pointerY)) {
    spawnFxButterfly(pointerX, pointerY, false);
    spawnStardust(pointerX, pointerY);
    if (currentStage >= 2) chaseKittenToward(pointerX, pointerY);
  }
});
window.addEventListener('pointermove', (e) => {
  if (!isPointerDown) return;
  pointerX = e.clientX;
  pointerY = e.clientY;
  spawnStardust(pointerX, pointerY);
  const now = performance.now();
  if (now - lastSpawnTime > 95) {
    spawnFxButterfly(pointerX, pointerY, false);
    lastSpawnTime = now;
  }
});
window.addEventListener('pointerup', () => { isPointerDown = false; });
window.addEventListener('pointercancel', () => { isPointerDown = false; });

function renderFxScene(time, dt) {
  fCtx.clearRect(0, 0, fW, fH);
  if (isPointerDown) {
    if (time - lastSpawnTime > 150) {
      spawnFxButterfly(pointerX, pointerY, false);
      spawnStardust(pointerX, pointerY);
      lastSpawnTime = time;
    }
    const halo = fCtx.createRadialGradient(pointerX, pointerY, 3, pointerX, pointerY, 40);
    halo.addColorStop(0, 'rgba(220, 238, 255, 0.34)');
    halo.addColorStop(0.55, 'rgba(110, 198, 255, 0.14)');
    halo.addColorStop(1, 'rgba(110, 198, 255, 0)');
    fCtx.fillStyle = halo;
    fCtx.beginPath();
    fCtx.arc(pointerX, pointerY, 40, 0, Math.PI * 2);
    fCtx.fill();
  }

  for (let i = stardust.length - 1; i >= 0; i--) {
    const p = stardust[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= 1.45 * dt;
    if (p.life <= 0) { stardust.splice(i, 1); continue; }
    fCtx.fillStyle = p.color;
    fCtx.globalAlpha = Math.max(0, p.life);
    fCtx.beginPath();
    fCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    fCtx.fill();
  }
  fCtx.globalAlpha = 1;

  for (let i = fxButterflies.length - 1; i >= 0; i--) {
    const b = fxButterflies[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vx *= Math.pow(0.62, dt);
    b.vy -= 42 * dt;
    b.wingPhase += 13.5 * dt;
    b.life -= b.decay * dt;
    if (b.life <= 0) { fxButterflies.splice(i, 1); continue; }
    drawPainterlyButterfly(fCtx, b.x, b.y, b.size, b.wingPhase, b.color, Math.min(1, b.life * 1.35), Math.atan2(b.vy, b.vx) * 0.14);
  }

  for (let i = hearts.length - 1; i >= 0; i--) {
    const h = hearts[i];
    h.x += h.vx * dt;
    h.y += h.vy * dt;
    h.life -= 0.9 * dt;
    if (h.life <= 0) { hearts.splice(i, 1); continue; }
    drawCanvasHeart(fCtx, h.x, h.y, h.size, h.color, h.life);
  }

  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.vy += 460 * dt;
    c.rot += c.vRot * dt;
    c.life -= 0.45 * dt;
    if (c.life <= 0 || c.y > fH + 30) { confetti.splice(i, 1); continue; }
    fCtx.save();
    fCtx.translate(c.x, c.y);
    fCtx.rotate(c.rot);
    fCtx.globalAlpha = Math.min(1, c.life * 1.5);
    fCtx.fillStyle = c.color;
    fCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    fCtx.restore();
  }

  // Balloons ONLY in Stages 3 & 4 (cleared automatically on leaving!)
  if ((currentStage === 3 || currentStage === 4) && balloons.length < 5 && Math.random() < 0.72 * dt) {
    spawnFestiveBalloon(true);
  }
  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    b.y += b.vy * dt;
    b.x += Math.sin(time * 0.0014 + b.swayPhase) * b.swayAmp * dt;
    if (b.y < -b.ry * 3) { balloons.splice(i, 1); continue; }
    drawPainterlyBalloon(fCtx, b, time);
  }
}

/* =========================================================
   5. STANDARD 7-POSE KITTEN (translate3d + dt + safeZones!)
   - Zero Forced Reflow inside rAF
   - Cached speechWidth updated only on text change / resize
   - Re-translates open speech bubble in applyLanguage()
   ========================================================= */
const KITTEN_POSES = {
  idle: 'assets/kitten.webp',
  walk: 'assets/kitten_walk.webp',
  surprised: 'assets/kitten_surprised.webp',
  eat: 'assets/kitten_eat.webp',
  wind: 'assets/kitten_wind.webp',
  jealous: 'assets/kitten_jealous.webp',
  jump: 'assets/kitten_jump.webp'
};

function preloadKittenPoses() {
  if (posesPreloaded) return;
  posesPreloaded = true;
  Object.values(KITTEN_POSES).forEach((src) => {
    const im = new Image();
    im.src = src;
  });
}

const kittenActor = document.getElementById('kitten-actor');
const kittenSpriteWrap = document.getElementById('kitten-sprite-wrap');
const kittenImg = document.getElementById('kitten-img');
const kittenSpeech = document.getElementById('kitten-speech');

let kX = 20, kY = window.innerHeight - 140;
let kTargetX = 20, kTargetY = window.innerHeight - 140;
let kActorW = 92, kActorH = 96;
let kFacingLeft = false;
let kDragging = false, kDragMoved = false, kDragOffX = 0, kDragOffY = 0;
let speechHideTimer = null, speechDelayTimer = null, kittenTalkIdx = 0, nextRoamTime = 0;
let kEmotionPose = null, kEmotionUntil = 0, kCurrentSrcKey = 'idle';
let cachedSpeechWidth = 0;
let safeZones = [];

function measureActorSize() {
  kActorW = kittenActor.offsetWidth || 92;
  kActorH = kittenActor.offsetHeight || 96;
}

function computeSafeZones() {
  const selectors = [
    '#stage3-room .action-card',
    '#stage3-room .room-banner-card',
    '#stage4-table .table-tabs',
    '#stage4-table .parchment-card',
    '#stage4-table .because-card',
    '#stage4-table .jar-note-box',
    '#stage4-table #table-cake-share-btn',
    '#stage5-finale .finale-dock',
    '#stage5-finale #wish-sheet',
    '#stage2-intro .intro-content'
  ];
  const zones = [];
  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (!el || el.classList.contains('hidden')) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      zones.push({ left: r.left - 8, top: r.top - 8, right: r.right + 8, bottom: r.bottom + 8 });
    }
  }
  safeZones = zones;
}

function overlapsSafeZone(x, y) {
  const r = { left: x, top: y, right: x + kActorW, bottom: y + kActorH };
  return safeZones.some((z) => !(r.right < z.left || r.left > z.right || r.bottom < z.top || r.top > z.bottom));
}

function setKittenSprite(poseKey) {
  if (kCurrentSrcKey === poseKey) return;
  kCurrentSrcKey = poseKey;
  kittenImg.src = KITTEN_POSES[poseKey] || KITTEN_POSES.idle;
}

const ANIM_CLASSES = ['kitten-idle', 'kitten-walking', 'kitten-hop', 'kitten-eat', 'kitten-wind-fly', 'kitten-jump-high', 'kitten-pout', 'kitten-surprised-pop'];
let kAnimTimer = null;

function setKittenEmotion(poseKey, durationMs = 2600, animClass = '') {
  kEmotionPose = poseKey;
  kEmotionUntil = performance.now() + durationMs;
  if (kAnimTimer) { clearTimeout(kAnimTimer); kAnimTimer = null; }
  setKittenSprite(poseKey);
  if (animClass) {
    kittenImg.classList.remove(...ANIM_CLASSES);
    void kittenImg.offsetWidth;
    kittenImg.classList.add(animClass);
    kAnimTimer = setTimeout(() => {
      kAnimTimer = null;
      kittenImg.classList.remove(animClass);
      if (performance.now() >= kEmotionUntil) {
        kEmotionPose = null;
        setKittenSprite('idle');
        kittenImg.classList.add('kitten-idle');
      }
    }, Math.min(durationMs, 1750));
  }
}

function updateSpeechClamp() {
  if (kittenSpeech.classList.contains('hidden') || cachedSpeechWidth <= 0) return;
  const pad = 10;
  const vw = window.innerWidth;
  const rightSpace = vw - (kX + kActorW + 10) - pad;
  const leftSpace = kX - 10 - pad;
  const fitsBesideRight = rightSpace >= Math.min(cachedSpeechWidth, 168);
  const fitsBesideLeft = leftSpace >= Math.min(cachedSpeechWidth, 168);
  const wantsBeside = (currentStage === 3 || currentStage === 4) && kY > window.innerHeight - 170;
  const beside = wantsBeside && (fitsBesideRight || fitsBesideLeft);

  kittenSpeech.classList.toggle('speech-beside', beside);
  if (beside) {
    const placeRight = fitsBesideRight && (!fitsBesideLeft || rightSpace >= leftSpace);
    kittenSpeech.classList.toggle('beside-left', !placeRight);
    kittenSpeech.style.transform = 'none';
    return;
  }
  kittenSpeech.classList.remove('beside-left');
  const centerX = kX + kActorW / 2;
  const half = cachedSpeechWidth / 2;
  let shift = 0;
  if (centerX - half < pad) shift = pad - (centerX - half);
  else if (centerX + half > vw - pad) shift = (vw - pad) - (centerX + half);
  kittenSpeech.style.transform = `translate3d(calc(-50% + ${Math.round(shift)}px), 0, 0)`;
}

function applyKittenTransform() {
  kittenActor.style.transform = `translate3d(${Math.round(kX)}px, ${Math.round(kY)}px, 0)`;
  updateSpeechClamp();
}

function placeKitten(x, y) {
  kX = Math.max(8, Math.min(window.innerWidth - kActorW - 8, x));
  kY = Math.max(66, Math.min(window.innerHeight - kActorH - 12, y));
  applyKittenTransform();
}

function chaseKittenToward(targetX, targetY) {
  if (kDragging) return;
  kTargetX = Math.max(8, Math.min(window.innerWidth - kActorW - 8, targetX - kActorW / 2));
  if (typeof targetY === 'number') {
    kTargetY = Math.max(76, Math.min(window.innerHeight - kActorH - 14, targetY - kActorH / 2));
  } else {
    kTargetY = window.innerHeight - (currentStage === 5 ? 176 : 108);
  }
  nextRoamTime = performance.now() + 5500;
}

function pickRoamTarget() {
  const margin = 12;
  const maxX = Math.max(margin + 10, window.innerWidth - kActorW - margin);
  const maxY = Math.max(82, window.innerHeight - kActorH - (currentStage === 5 ? 88 : 10));
  const minY = currentStage === 3 || currentStage === 4 ? Math.max(maxY - 22, window.innerHeight - 130) : window.innerHeight * 0.5;

  for (let attempt = 0; attempt < 8; attempt++) {
    let tx, ty;
    if (currentStage === 3 || currentStage === 4) {
      tx = Math.random() < 0.5 ? margin + Math.random() * 20 : maxX - Math.random() * 20;
      ty = maxY;
    } else {
      tx = margin + Math.random() * (maxX - margin);
      ty = minY + Math.random() * Math.max(20, maxY - minY);
    }
    if (!overlapsSafeZone(tx, ty)) {
      kTargetX = tx;
      kTargetY = ty;
      return;
    }
  }
  const fallbacks = [
    { x: maxX, y: maxY },
    { x: margin, y: maxY },
    { x: margin, y: Math.max(72, window.innerHeight * 0.72) },
    { x: maxX, y: Math.max(72, window.innerHeight * 0.72) }
  ];
  const safeFallback = fallbacks.find((p) => !overlapsSafeZone(p.x, p.y)) || fallbacks[0];
  kTargetX = safeFallback.x;
  kTargetY = safeFallback.y;
}

function updateKittenMotion(now, dt) {
  if (currentStage === 1 || kDragging) return;

  if (kEmotionPose && now > kEmotionUntil) {
    kEmotionPose = null;
    setKittenSprite('idle');
    kittenImg.classList.remove(...ANIM_CLASSES);
    kittenImg.classList.add('kitten-idle');
  }

  if (now > nextRoamTime && !kEmotionPose) {
    nextRoamTime = now + 4200 + Math.random() * 3000;
    pickRoamTarget();
  }

  const dx = kTargetX - kX;
  const dy = kTargetY - kY;
  const dist = Math.hypot(dx, dy);
  if (dist > 4) {
    // Frame-rate independent smooth exponential damping (matches 60Hz & 120Hz!)
    const factor = 1 - Math.exp(-2.3 * dt);
    kX += dx * factor;
    kY += dy * factor;
    applyKittenTransform();
    kFacingLeft = dx < -1;
    kittenSpriteWrap.style.transform = kFacingLeft ? 'scaleX(-1)' : 'scaleX(1)';
    if (!kEmotionPose) {
      setKittenSprite('walk');
      kittenImg.classList.remove('kitten-idle');
      kittenImg.classList.add('kitten-walking');
    }
  } else if (!kEmotionPose) {
    setKittenSprite('idle');
    kittenImg.classList.remove('kitten-walking');
    kittenImg.classList.add('kitten-idle');
  }
}

function renderSpeechText(text, duration = 3800) {
  if (!text) return;
  kittenSpeech.textContent = text;
  kittenSpeech.classList.remove('hidden');
  cachedSpeechWidth = kittenSpeech.offsetWidth || 180;
  updateSpeechClamp();
  if (speechHideTimer) clearTimeout(speechHideTimer);
  speechHideTimer = setTimeout(() => {
    kittenSpeech.classList.add('hidden');
    activeSpeechRef = null;
  }, duration);
}

function showTalkSpeech(key, idx, duration = 3800) {
  const bank = (I18N[currentLang].kittenTalk || {})[key] || [];
  if (!bank.length) return;
  const safeIdx = idx % bank.length;
  activeSpeechRef = { kind: 'talk', key, idx: safeIdx };
  renderSpeechText(bank[safeIdx], duration);
}

function showExpressiveSpeech(key, duration = 3800) {
  const bank = (I18N[currentLang].kittenExpr || {})[key] || [];
  if (!bank.length) return;
  const safeIdx = Math.floor(Math.random() * bank.length);
  activeSpeechRef = { kind: 'expr', key, idx: safeIdx };
  renderSpeechText(bank[safeIdx], duration);
}

function refreshActiveSpeechLang() {
  if (!activeSpeechRef || kittenSpeech.classList.contains('hidden')) return;
  const t = I18N[currentLang];
  const bank = activeSpeechRef.kind === 'talk'
    ? (t.kittenTalk || {})[activeSpeechRef.key]
    : (t.kittenExpr || {})[activeSpeechRef.key];
  if (bank && bank.length) {
    kittenSpeech.textContent = bank[activeSpeechRef.idx % bank.length];
    cachedSpeechWidth = kittenSpeech.offsetWidth || 180;
    updateSpeechClamp();
  }
}

function animateKitten(cls) {
  if (kAnimTimer) { clearTimeout(kAnimTimer); kAnimTimer = null; }
  kittenImg.classList.remove(...ANIM_CLASSES);
  void kittenImg.offsetWidth;
  kittenImg.classList.add(cls);
  kAnimTimer = setTimeout(() => {
    kAnimTimer = null;
    kittenImg.classList.remove(cls);
    if (!kEmotionPose) kittenImg.classList.add('kitten-idle');
  }, 820);
}

function triggerKittenChat() {
  const stageKey = I18N[currentLang].kittenTalk[currentStage] ? currentStage : 2;
  const idx = kittenTalkIdx++;
  if (kittenTalkIdx % 3 === 0) {
    audio.playCatSurprised();
    setKittenEmotion('surprised', 2200, 'kitten-surprised-pop');
  } else {
    if (kittenTalkIdx % 2 === 0) audio.playCatPurr();
    else audio.playCatMeow();
    animateKitten('kitten-hop');
  }
  spawnFloatingHearts(kX + kActorW / 2, kY + 8, 6);
  showTalkSpeech(stageKey, idx, 3800);
}

function triggerButterflyPlay() {
  audio.playButterflyChime();
  setTimeout(() => audio.playCatCuriousJump(), 140);
  setKittenEmotion('jump', 2000, 'kitten-jump-high');
  launchButterflyBurst(22, kX + kActorW / 2, kY + kActorH * 0.3);
  const bank = I18N[currentLang].kittenTalk.butterfly;
  showTalkSpeech('butterfly', Math.floor(Math.random() * bank.length), 3600);
}

function feedKittenCake(sourceBtn) {
  const srcRect = sourceBtn ? sourceBtn.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
  const cakeEl = document.createElement('div');
  cakeEl.className = 'flying-cake';
  cakeEl.innerHTML = '<svg class="ic ic-sm" aria-hidden="true"><use href="#ic-cake" /></svg>';
  const startX = srcRect.left + (srcRect.width || 0) / 2 - 19;
  const startY = srcRect.top;
  cakeEl.style.left = '0';
  cakeEl.style.top = '0';
  cakeEl.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1)`;
  document.body.appendChild(cakeEl);

  requestAnimationFrame(() => {
    const endX = kX + kActorW / 2 - 19;
    const endY = kY + kActorH * 0.36;
    cakeEl.style.transform = `translate3d(${endX}px, ${endY}px, 0) scale(0.62) rotate(16deg)`;
    cakeEl.style.opacity = '0.88';
  });

  setTimeout(() => {
    cakeEl.remove();
    if (currentStage === 1) return;
    audio.playCatEatSound();
    setKittenEmotion('eat', 3400, 'kitten-eat');
    spawnFloatingHearts(kX + kActorW / 2, kY + 8, 9);
    showExpressiveSpeech('eatMore', 4000);
  }, 740);
}

kittenActor.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#companion-butterfly-btn')) return;
  e.stopPropagation();
  kDragging = true;
  kDragMoved = false;
  kittenActor.classList.add('dragging');
  kDragOffX = e.clientX - kX;
  kDragOffY = e.clientY - kY;
  kittenActor.setPointerCapture(e.pointerId);
});

kittenActor.addEventListener('pointermove', (e) => {
  if (!kDragging) return;
  const nx = e.clientX - kDragOffX;
  const ny = e.clientY - kDragOffY;
  if (Math.hypot(nx - kX, ny - kY) > 6) {
    kDragMoved = true;
    setKittenSprite('wind');
  }
  placeKitten(nx, ny);
  kTargetX = kX;
  kTargetY = kY;
  if (Math.random() < 0.25) spawnStardust(e.clientX, e.clientY);
});

kittenActor.addEventListener('pointerup', () => {
  if (!kDragging) return;
  kDragging = false;
  kittenActor.classList.remove('dragging');
  if (kDragMoved) {
    audio.playCatPurr();
    setKittenEmotion('idle', 1200, 'kitten-hop');
    const bank = I18N[currentLang].kittenTalk.drag;
    showTalkSpeech('drag', Math.floor(Math.random() * bank.length), 2800);
    nextRoamTime = performance.now() + 6500;
  } else {
    triggerKittenChat();
  }
});

kittenActor.addEventListener('pointercancel', () => {
  if (!kDragging) return;
  kDragging = false;
  kittenActor.classList.remove('dragging');
  if (!kEmotionPose) setKittenSprite('idle');
});

document.getElementById('companion-butterfly-btn').addEventListener('click', (e) => {
  e.stopPropagation();
  triggerButterflyPlay();
});

/* =========================================================
   6. DIALOGS (Native <dialog> + Safari closedby Fallback)
   ========================================================= */
function wireDialogBackdropDismiss(dialogEl) {
  let downOutside = false;
  const isOutside = (e) => {
    const r = dialogEl.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  dialogEl.addEventListener('pointerdown', (e) => {
    downOutside = e.target === dialogEl && isOutside(e);
  });
  dialogEl.addEventListener('pointerup', (e) => {
    if (downOutside && e.target === dialogEl && isOutside(e)) dialogEl.close();
    downOutside = false;
  });
}

const musicDialog = document.getElementById('music-dialog');
const hintDialog = document.getElementById('hint-dialog');
wireDialogBackdropDismiss(musicDialog);
wireDialogBackdropDismiss(hintDialog);

/* =========================================================
   7. NAVIGATION, LANGUAGE & MUSIC UI
   ========================================================= */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast-banner');
  el.textContent = msg;
  el.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3000);
}

function showLayer(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('layer-hidden'); el.classList.add('layer-visible'); }
}
function hideLayer(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('layer-visible'); el.classList.add('layer-hidden'); }
}

const roomBgLayer = document.getElementById('room-bg-layer');
let candleDimTimer = null, candleRevealTimer = null, envelopeDelayTimer = null, jarSwapTimer = null, hintOpenTimer = null;

function goToStage(stageNum) {
  const clamped = Math.max(1, Math.min(5, Number(stageNum) || 1));
  stopMicListening();
  if (speechDelayTimer) { clearTimeout(speechDelayTimer); speechDelayTimer = null; }
  if (speechHideTimer) { clearTimeout(speechHideTimer); speechHideTimer = null; }
  if (candleDimTimer) { clearTimeout(candleDimTimer); candleDimTimer = null; }
  if (candleRevealTimer) { clearTimeout(candleRevealTimer); candleRevealTimer = null; }
  if (envelopeDelayTimer) { clearTimeout(envelopeDelayTimer); envelopeDelayTimer = null; }
  kittenSpeech.classList.add('hidden');
  activeSpeechRef = null;

  if (clamped !== 3 && clamped !== 4) {
    balloons.length = 0; // Prevent balloon leaks across scenes
  }
  if (clamped !== 5) {
    skyLanterns.length = 0; // Prevent Stage 5 wish lanterns leaking to Stage 2/3/4
    fireworks.length = 0;
  }
  currentStage = clamped;
  isFinaleMode = (clamped === 5);

  fieldBgLayer.classList.toggle('is-hidden', clamped === 3 || clamped === 4);
  roomBgLayer.classList.toggle('is-visible', clamped === 3 || clamped === 4);
  roomBgLayer.classList.toggle('candles-out', clamped === 3 && candlesBlown);
  document.body.classList.toggle('stage3-candles-lit', clamped === 3 && !candlesBlown);

  ['stage1-welcome', 'stage2-intro', 'stage3-room', 'stage4-table', 'stage5-finale'].forEach(hideLayer);
  const topBar = document.getElementById('top-nav-bar');

  if (clamped === 1) {
    showLayer('stage1-welcome');
    topBar.classList.add('is-hidden');
    kittenActor.classList.add('is-hidden');
  } else {
    preloadKittenPoses();
    topBar.classList.remove('is-hidden');
    kittenActor.classList.remove('is-hidden');
    measureActorSize();
    placeKitten(
      clamped === 3 || clamped === 4 ? 10 : window.innerWidth * 0.14,
      window.innerHeight - (clamped === 5 ? 176 : (kActorH + 10))
    );
    kTargetX = kX;
    kTargetY = kY;
    nextRoamTime = performance.now() + 3600;

    if (clamped === 2) showLayer('stage2-intro');
    if (clamped === 3) {
      showLayer('stage3-room');
      spawnBalloonBurst(4);
      speechDelayTimer = setTimeout(() => {
        if (currentStage !== 3) return;
        audio.playCatSurprised();
        setKittenEmotion('surprised', 3600, 'kitten-surprised-pop');
        showExpressiveSpeech('cakeSurprised', 4200);
      }, 520);
    }
    if (clamped === 4) {
      showLayer('stage4-table');
      spawnBalloonBurst(3);
    }
    if (clamped === 5) {
      showLayer('stage5-finale');
      document.getElementById('wish-sheet').classList.add('hidden');
      spawnFireworkBurst(nW * 0.32, nH * 0.24);
      setTimeout(() => { if (currentStage === 5) spawnFireworkBurst(nW * 0.68, nH * 0.2); }, 480);
    }

    audio.syncSceneAutoMusic((clamped === 3 || clamped === 4) ? 'joy' : 'warm');
    // Guard against overwriting Stage 3's cakeSurprised speech 50ms later!
    if (clamped !== 3 && (I18N[currentLang].kittenTalk[clamped] || []).length) {
      speechDelayTimer = setTimeout(() => {
        if (currentStage === clamped) showTalkSpeech(clamped, 0, 3500);
      }, 580);
    }
    requestAnimationFrame(computeSafeZones);
  }

  document.querySelectorAll('.stage-dot').forEach((d) => {
    const active = Number(d.dataset.jumpStage) === clamped;
    d.classList.toggle('active', active);
    if (active) d.setAttribute('aria-current', 'step');
    else d.removeAttribute('aria-current');
  });
}

function appendTrackLabel(container, trMeta) {
  container.textContent = '';
  if (trMeta.latin) {
    const bdi = document.createElement('bdi');
    bdi.dir = 'ltr';
    bdi.textContent = trMeta.latin;
    container.appendChild(bdi);
  }
  if (trMeta.text) container.appendChild(document.createTextNode(trMeta.text));
  if (trMeta.tag) container.appendChild(document.createTextNode(trMeta.tag));
}

function updateMusicUI() {
  const t = I18N[currentLang];
  const shortLabel = t.tracksShort[audio.activeTrackId] || t.tracksShort.warm;
  const labelEl = document.getElementById('current-track-label');
  if (audio.activeTrackId === 'kurdish' || audio.activeTrackId === 'english') {
    labelEl.textContent = '';
    const bdi = document.createElement('bdi');
    bdi.dir = 'ltr';
    bdi.textContent = shortLabel;
    labelEl.appendChild(bdi);
  } else {
    labelEl.textContent = shortLabel;
  }

  const playIconUse = document.querySelector('#music-play-icon use');
  if (playIconUse) playIconUse.setAttribute('href', audio.isPlaying && !audio.isMuted ? '#ic-pause' : '#ic-play');
  document.getElementById('eq-indicator').classList.toggle('eq-paused', !audio.isPlaying || audio.isMuted);

  const muteBtn = document.getElementById('audio-mute-btn');
  const muteUse = document.querySelector('#audio-mute-icon use');
  muteBtn.setAttribute('aria-pressed', String(audio.isMuted));
  muteBtn.setAttribute('aria-label', audio.isMuted ? t.unmuteAria : t.muteAria);
  if (muteUse) muteUse.setAttribute('href', audio.isMuted ? '#ic-volume-off' : '#ic-volume-on');

  document.getElementById('playlist-header').textContent = t.playlistHeader;
  const autoBtn = document.getElementById('music-auto-btn');
  autoBtn.textContent = t.autoMode;
  autoBtn.classList.toggle('selected', !audio.manualTrackLock);

  const list = document.getElementById('playlist-items');
  list.textContent = '';
  TRACK_DEFS.forEach((tr) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isAct = audio.activeTrackId === tr.id;
    btn.className = `track-row${isAct ? ' is-active' : ''}`;
    const span = document.createElement('span');
    appendTrackLabel(span, t.tracks[tr.id]);
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('class', 'ic ic-sm');
    icon.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', isAct && audio.isPlaying ? '#ic-volume-on' : '#ic-music');
    icon.appendChild(use);
    btn.append(span, icon);
    btn.addEventListener('click', () => {
      audio.switchTrack(tr.id, true);
      musicDialog.close();
    });
    list.appendChild(btn);
  });
}

function applyBecauseLine() {
  const t = I18N[currentLang];
  const lineEl = document.getElementById('because-active-line');
  if (allTulipsShown) {
    lineEl.textContent = t.becauseLines.join('\n');
    lineEl.classList.add('is-all');
  } else {
    lineEl.textContent = t.becauseLines[activeTulipIdx % t.becauseLines.length];
    lineEl.classList.remove('is-all');
  }
}

function applyLanguage(lang) {
  currentLang = normalizeLang(lang);
  const t = I18N[currentLang];
  const a = t.a11y;
  document.documentElement.lang = currentLang;
  document.documentElement.dir = t.dir;
  document.body.setAttribute('data-lang', currentLang);
  document.title = t.pageTitle;

  document.getElementById('quick-lang-label').textContent = t.langChip;
  document.getElementById('nav-back-label').textContent = t.back;
  document.getElementById('nav-back-btn').setAttribute('aria-label', t.back);
  document.getElementById('hint-text').textContent = t.hint;
  document.getElementById('hint-ok-btn').textContent = t.hintOk;
  document.getElementById('intro-date-seal').textContent = t.dateSeal;
  document.getElementById('intro-welcome-sub').textContent = t.welcomeSub;
  document.getElementById('enter-room-btn').textContent = t.name;
  document.getElementById('intro-tap-sub').textContent = t.introTapSub;
  document.getElementById('room-banner-text').textContent = t.roomBanner;
  document.getElementById('mic-blow-text').textContent = t.micBlow;
  document.getElementById('mic-meter-label').textContent = t.micListening;
  document.getElementById('blow-btn-text').textContent = t.tapBlow;
  document.getElementById('knife-instruction').textContent = t.knifeHint;
  document.getElementById('sliced-badge-label').textContent = t.slicedBadge;
  document.getElementById('feed-kitten-room-text').textContent = t.feedKitten;
  document.getElementById('to-table-text').textContent = t.toTable;
  document.getElementById('relight-text').textContent = t.relight;
  document.getElementById('tab-letter-text').textContent = t.tabLetter;
  document.getElementById('tab-jar-text').textContent = t.tabJar;
  document.getElementById('tab-gift-text').textContent = t.tabGift;
  document.getElementById('envelope-label').textContent = t.envelopeLabel;
  document.getElementById('card-date-seal').textContent = t.dateSeal;
  document.getElementById('card-title').textContent = t.cardTitle;
  document.getElementById('card-body').textContent = t.cardBody;
  document.getElementById('close-card-text').textContent = t.closeCard;
  document.getElementById('jar-hint').textContent = t.jarHint;
  document.getElementById('jar-tap-btn').setAttribute('aria-label', t.jarAria);
  document.getElementById('jar-note-text').textContent = t.jarNotes[jarNoteIdx % t.jarNotes.length];
  document.getElementById('gift-label').textContent = t.giftLabel;
  document.getElementById('tulips-tap-prompt').textContent = t.tulipsTapPrompt;
  document.getElementById('because-title').textContent = t.becauseTitle;
  applyBecauseLine();
  document.getElementById('reveal-all-text').textContent = t.revealAll;
  document.getElementById('to-finale-text').textContent = t.toFinale;
  document.getElementById('table-cake-badge').textContent = t.tableCakeBadge;
  document.getElementById('finale-title').textContent = t.finaleTitle;
  document.getElementById('wish-input').placeholder = t.wishPlaceholder;
  document.getElementById('launch-lantern-text').textContent = t.launchLantern;
  document.getElementById('open-wish-text').textContent = t.openWishBtn;
  document.getElementById('play-butterflies-text').textContent = t.playButterflies;
  document.getElementById('save-keepsake-text').textContent = t.saveKeepsake;

  if (a) {
    document.getElementById('stage-dots-nav').setAttribute('aria-label', a.navStagesAria);
    document.querySelectorAll('.stage-dot').forEach((d, idx) => {
      if (a.stageDotLabels[idx]) d.setAttribute('aria-label', a.stageDotLabels[idx]);
    });
    document.getElementById('quick-lang-btn').setAttribute('aria-label', a.langSwitchAria);
    document.getElementById('music-play-btn').setAttribute('aria-label', a.playPauseAria);
    document.getElementById('music-drawer-toggle').setAttribute('aria-label', a.playlistAria);
    document.getElementById('music-close-btn').setAttribute('aria-label', a.closeAria);
    document.getElementById('close-wish-sheet-btn').setAttribute('aria-label', a.closeAria);
    document.getElementById('hint-heading').textContent = a.hintHeading;
    document.getElementById('stage1-welcome').setAttribute('aria-label', a.stage1Aria);
    document.getElementById('stage2-intro').setAttribute('aria-label', a.stage2Aria);
    document.getElementById('stage3-room').setAttribute('aria-label', a.stage3Aria);
    document.getElementById('stage4-table').setAttribute('aria-label', a.stage4Aria);
    document.getElementById('stage5-finale').setAttribute('aria-label', a.stage5Aria);
    const welcomeKitten = document.querySelector('.welcome-kitten');
    if (welcomeKitten) welcomeKitten.setAttribute('alt', a.kittenAlt);
    document.getElementById('kitten-img').setAttribute('alt', a.kittenAlt);
    document.getElementById('birthday-cake-hit').setAttribute('aria-label', a.cakeHitAria);
    document.getElementById('luxury-cake-img').setAttribute('alt', a.cakeImgAlt);
    document.getElementById('draggable-knife').setAttribute('aria-label', a.knifeAria);
    document.querySelector('.table-tabs').setAttribute('aria-label', a.tableTabsAria);
    document.querySelectorAll('.secret-tulip-btn').forEach((btn, idx) => {
      if (a.tulipAria[idx]) btn.setAttribute('aria-label', a.tulipAria[idx]);
    });
    document.getElementById('wish-input').setAttribute('aria-label', a.wishInputAria);
    document.getElementById('companion-butterfly-btn').setAttribute('aria-label', a.butterflyAria);
  }

  updateMusicUI();
  refreshActiveSpeechLang();
  requestAnimationFrame(computeSafeZones);
}

document.getElementById('nav-back-btn').addEventListener('click', () => {
  audio.playSoftChime();
  if (currentStage > 1) goToStage(currentStage - 1);
});
document.querySelectorAll('.stage-dot').forEach((d) => {
  d.addEventListener('click', () => {
    audio.playSoftChime();
    goToStage(Number(d.dataset.jumpStage));
  });
});
document.getElementById('quick-lang-btn').addEventListener('click', () => {
  const order = ['ar', 'ckb', 'en'];
  audio.playSoftChime();
  applyLanguage(order[(order.indexOf(currentLang) + 1) % order.length]);
});
document.getElementById('audio-mute-btn').addEventListener('click', () => {
  audio.toggleMute();
});
document.getElementById('music-play-btn').addEventListener('click', () => audio.togglePlayPause());
document.getElementById('music-drawer-toggle').addEventListener('click', () => musicDialog.showModal());
document.getElementById('music-close-btn').addEventListener('click', () => musicDialog.close());
document.getElementById('music-auto-btn').addEventListener('click', () => {
  audio.setAutoMusic();
  audio.syncSceneAutoMusic((currentStage === 3 || currentStage === 4) ? 'joy' : 'warm');
  musicDialog.close();
});

document.querySelectorAll('[data-select-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    audio.ensureContext();
    audio.playSoftChime();
    applyLanguage(btn.getAttribute('data-select-lang'));
    audio.switchTrack('warm', false);
    launchButterflyBurst(28);
    hideLayer('stage1-welcome');
    preloadKittenPoses();
    if (hintOpenTimer) clearTimeout(hintOpenTimer);
    hintOpenTimer = setTimeout(() => {
      hintOpenTimer = null;
      if (currentStage === 1 && !hintDialog.open) hintDialog.showModal();
    }, 340);
  });
});
hintDialog.addEventListener('close', () => {
  if (currentStage === 1) goToStage(2);
});
document.getElementById('hint-ok-btn').addEventListener('click', () => {
  audio.playSoftChime();
  hintDialog.close();
});
document.getElementById('enter-room-btn').addEventListener('click', () => {
  launchButterflyBurst(26);
  audio.playSoftChime();
  goToStage(3);
});

/* =========================================================
   8. STAGE 3: MIC BLOWING, DYNAMIC CANDLELIGHT & SLICING
   ========================================================= */
let micStream = null, micSrc = null, micAnalyser = null, micRaf = null, micLastTime = 0, micRequesting = false, blowAccum = 0;

const stage3Room = document.getElementById('stage3-room');
const micMeterWrap = document.getElementById('mic-meter-wrap');
const micMeterFill = document.getElementById('mic-meter-fill');
const windSwoosh = document.getElementById('wind-swoosh');
const candleControls = document.getElementById('candle-controls');
const knifeEl = document.getElementById('draggable-knife');
const knifeInstr = document.getElementById('knife-instruction');
const postSliceControls = document.getElementById('post-slice-controls');
const slicedPlateBadge = document.getElementById('sliced-plate-badge');
const relightBtn = document.getElementById('relight-btn');

function stopMicListening() {
  micRequesting = false;
  if (micRaf) { cancelAnimationFrame(micRaf); micRaf = null; }
  if (micSrc) { try { micSrc.disconnect(); } catch {} micSrc = null; }
  if (micAnalyser) { try { micAnalyser.disconnect(); } catch {} micAnalyser = null; }
  if (micStream) { micStream.getTracks().forEach((tr) => tr.stop()); micStream = null; }
  micLastTime = 0;
  micMeterWrap.classList.add('hidden');
  micMeterFill.style.width = '0%';
  blowAccum = 0;
  // Reset any lingering flame skewX if mic stopped before extinguishing!
  if (!candlesBlown) {
    document.querySelectorAll('.candle-flame').forEach((fl) => { fl.style.transform = ''; });
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopMicListening();
});

function extinguishCandles() {
  if (candlesBlown) return;
  candlesBlown = true;
  stopMicListening();
  audio.playBreathSound();
  windSwoosh.classList.remove('active');
  void windSwoosh.offsetWidth;
  windSwoosh.classList.add('active');

  if (candleDimTimer) clearTimeout(candleDimTimer);
  if (candleRevealTimer) clearTimeout(candleRevealTimer);

  candleDimTimer = setTimeout(() => {
    candleDimTimer = null;
    if (!candlesBlown) return;
    stage3Room.classList.add('candles-out'); // Real ambient room dimming!
    roomBgLayer.classList.add('candles-out');
    document.body.classList.remove('stage3-candles-lit');
    document.querySelectorAll('.candle-flame').forEach((fl) => {
      fl.style.opacity = '0';
      fl.style.transform = 'scale(0.1)';
    });
    document.querySelectorAll('.candle-smoke').forEach((sm) => sm.classList.add('smoke-rise'));
    if (currentStage !== 3) return;
    launchConfetti(84);
    launchButterflyBurst(20);
    spawnBalloonBurst(4);
    audio.playCatWindWhee();
    setKittenEmotion('wind', 3100, 'kitten-wind-fly');
    showExpressiveSpeech('windBlow', 4200);
  }, 260);

  candleRevealTimer = setTimeout(() => {
    candleRevealTimer = null;
    if (!candlesBlown) return;
    candleControls.classList.add('hidden');
    knifeInstr.classList.remove('hidden');
    knifeEl.classList.remove('hidden');
    relightBtn.classList.remove('hidden');
    requestAnimationFrame(computeSafeZones);
  }, 1100);
}

function resetCandlesAndCake() {
  candlesBlown = false;
  cakeSliced = false;
  if (candleDimTimer) { clearTimeout(candleDimTimer); candleDimTimer = null; }
  if (candleRevealTimer) { clearTimeout(candleRevealTimer); candleRevealTimer = null; }
  stopMicListening();
  stage3Room.classList.remove('candles-out');
  roomBgLayer.classList.remove('candles-out');
  document.body.classList.toggle('stage3-candles-lit', currentStage === 3);
  document.querySelectorAll('.candle-flame').forEach((fl) => { fl.style.opacity = '1'; fl.style.transform = ''; });
  document.querySelectorAll('.candle-smoke').forEach((sm) => sm.classList.remove('smoke-rise'));
  slicedPlateBadge.classList.add('hidden');
  knifeEl.classList.add('hidden');
  knifeEl.style.left = '';
  knifeEl.style.insetInlineEnd = '0';
  knifeEl.style.top = '44%';
  knifeEl.classList.add('knife-bob');
  knifeInstr.classList.add('hidden');
  postSliceControls.classList.add('hidden');
  candleControls.classList.remove('hidden');
  relightBtn.classList.add('hidden');
  requestAnimationFrame(computeSafeZones);
}

document.getElementById('blow-btn').addEventListener('click', extinguishCandles);
relightBtn.addEventListener('click', () => { audio.playSoftChime(); resetCandlesAndCake(); });

document.getElementById('mic-blow-btn').addEventListener('click', async () => {
  if (candlesBlown) return;
  if (micStream || micRequesting) { stopMicListening(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast(I18N[currentLang].toastMicDenied);
    return;
  }
  micRequesting = true;
  try {
    const ctx = audio.ensureContext();
    if (!ctx) { micRequesting = false; showToast(I18N[currentLang].toastMicDenied); return; }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!micRequesting || candlesBlown || currentStage !== 3) {
      stream.getTracks().forEach((tr) => tr.stop());
      micRequesting = false;
      return;
    }
    micStream = stream;
    micRequesting = false;
    micSrc = ctx.createMediaStreamSource(micStream);
    micAnalyser = ctx.createAnalyser();
    micAnalyser.fftSize = 256;
    micSrc.connect(micAnalyser);
    const dataArr = new Uint8Array(micAnalyser.frequencyBinCount);
    micMeterWrap.classList.remove('hidden');
    blowAccum = 0;
    micLastTime = performance.now();

    const detectWind = (now) => {
      if (!micStream || !micAnalyser || candlesBlown) return;
      const dt = Math.min(Math.max((now - micLastTime) / 1000, 0), 0.05);
      micLastTime = now;
      micAnalyser.getByteFrequencyData(dataArr);
      let sum = 0;
      for (let i = 0; i < 36; i++) sum += dataArr[i];
      const avg = sum / 36;
      micMeterFill.style.width = `${Math.min(100, Math.round((avg / 92) * 100))}%`;
      const skew = Math.min(28, avg * 0.35);
      const scaleY = Math.max(0.55, 1 - avg * 0.004);
      document.querySelectorAll('.candle-flame').forEach((fl) => {
        fl.style.transform = `skewX(${skew}deg) scaleY(${scaleY})`;
      });
      if (avg > 42) {
        blowAccum += dt;
        if (blowAccum >= 0.24) { extinguishCandles(); return; }
      } else {
        blowAccum = Math.max(0, blowAccum - dt * 0.5);
      }
      micRaf = requestAnimationFrame(detectWind);
    };
    micRaf = requestAnimationFrame(detectWind);
  } catch {
    micRequesting = false;
    showToast(I18N[currentLang].toastMicDenied);
  }
});

let isDraggingKnife = false;
function completeCakeSlice() {
  if (cakeSliced) return;
  cakeSliced = true;
  audio.playSoftChime();
  knifeEl.classList.add('hidden');
  knifeInstr.classList.add('hidden');
  slicedPlateBadge.classList.remove('hidden');
  launchConfetti(42);
  postSliceControls.classList.remove('hidden');
  audio.playCatSurprised();
  setKittenEmotion('surprised', 3200, 'kitten-surprised-pop');
  showExpressiveSpeech('cakeSliced', 3900);
  requestAnimationFrame(computeSafeZones);
}

knifeEl.addEventListener('pointerdown', (e) => {
  if (cakeSliced) return;
  e.stopPropagation();
  isDraggingKnife = true;
  knifeEl.classList.remove('knife-bob');
  knifeEl.setPointerCapture(e.pointerId);
});
knifeEl.addEventListener('pointermove', (e) => {
  if (!isDraggingKnife || cakeSliced) return;
  const stageRect = document.getElementById('cake-stage-area').getBoundingClientRect();
  knifeEl.style.insetInlineEnd = 'auto';
  knifeEl.style.left = `${e.clientX - stageRect.left - knifeEl.offsetWidth * 0.5}px`;
  knifeEl.style.top = `${e.clientY - stageRect.top - knifeEl.offsetHeight * 0.5}px`;
  const cakeRect = document.getElementById('birthday-cake-hit').getBoundingClientRect();
  if (
    e.clientX > cakeRect.left + cakeRect.width * 0.18 &&
    e.clientX < cakeRect.right - cakeRect.width * 0.18 &&
    e.clientY > cakeRect.top + cakeRect.height * 0.18 &&
    e.clientY < cakeRect.bottom - cakeRect.height * 0.12
  ) {
    isDraggingKnife = false;
    completeCakeSlice();
  }
});
knifeEl.addEventListener('pointerup', () => { isDraggingKnife = false; });
knifeEl.addEventListener('pointercancel', () => { isDraggingKnife = false; });
knifeEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); completeCakeSlice(); }
});
document.getElementById('birthday-cake-hit').addEventListener('click', () => {
  if (candlesBlown && !cakeSliced) completeCakeSlice();
});
document.getElementById('feed-kitten-room-btn').addEventListener('click', (e) => feedKittenCake(e.currentTarget));
document.getElementById('to-table-btn').addEventListener('click', () => { audio.playSoftChime(); goToStage(4); });

/* =========================================================
   9. STAGE 4: TABLE — LETTER, JOY JAR & 5 SECRET TULIPS
   ========================================================= */
const panelLetter = document.getElementById('panel-letter');
const panelGift = document.getElementById('panel-gift');
const envelopeWrap = document.getElementById('envelope-wrap');
const cardModal = document.getElementById('birthday-card-modal');
const jarPanel = document.getElementById('jar-panel');
const giftBoxWrap = document.getElementById('gift-box-wrap');
const bouquetReveal = document.getElementById('bouquet-reveal');
const TAB_ORDER = ['letter', 'jar', 'gift'];

function setTableTab(tabName) {
  if (envelopeDelayTimer) { clearTimeout(envelopeDelayTimer); envelopeDelayTimer = null; }
  [panelLetter, envelopeWrap, cardModal, jarPanel, panelGift, giftBoxWrap, bouquetReveal].forEach((el) => el.classList.add('hidden'));
  TAB_ORDER.forEach((name) => {
    const btn = document.getElementById(`tab-${name}`);
    const sel = name === tabName;
    btn.setAttribute('aria-selected', String(sel));
    btn.setAttribute('tabindex', sel ? '0' : '-1');
  });
  if (tabName === 'letter') {
    panelLetter.classList.remove('hidden');
    envelopeWrap.classList.remove('hidden');
  } else if (tabName === 'jar') {
    jarPanel.classList.remove('hidden');
  } else if (tabName === 'gift') {
    panelGift.classList.remove('hidden');
    (giftOpened ? bouquetReveal : giftBoxWrap).classList.remove('hidden');
  }
  requestAnimationFrame(computeSafeZones);
}

document.getElementById('tab-letter').addEventListener('click', () => { audio.playSoftChime(); setTableTab('letter'); });
document.getElementById('tab-jar').addEventListener('click', () => { audio.playSoftChime(); setTableTab('jar'); });
document.getElementById('tab-gift').addEventListener('click', () => { audio.playSoftChime(); setTableTab('gift'); });

document.querySelector('.table-tabs').addEventListener('keydown', (e) => {
  const activeIdx = TAB_ORDER.findIndex((n) => document.getElementById(`tab-${n}`) === document.activeElement);
  if (activeIdx === -1) return;
  const isRtl = I18N[currentLang].dir === 'rtl';
  let nextIdx = -1;
  if (e.key === 'ArrowRight') nextIdx = (activeIdx + (isRtl ? -1 : 1) + TAB_ORDER.length) % TAB_ORDER.length;
  else if (e.key === 'ArrowLeft') nextIdx = (activeIdx + (isRtl ? 1 : -1) + TAB_ORDER.length) % TAB_ORDER.length;
  else if (e.key === 'Home') nextIdx = 0;
  else if (e.key === 'End') nextIdx = TAB_ORDER.length - 1;
  if (nextIdx >= 0) {
    e.preventDefault();
    const nextName = TAB_ORDER[nextIdx];
    audio.playSoftChime();
    setTableTab(nextName);
    document.getElementById(`tab-${nextName}`).focus();
  }
});

envelopeWrap.addEventListener('click', () => {
  audio.playSoftChime();
  envelopeWrap.classList.add('hidden');
  cardModal.classList.remove('hidden');
  requestAnimationFrame(computeSafeZones);
  if (envelopeDelayTimer) clearTimeout(envelopeDelayTimer);
  envelopeDelayTimer = setTimeout(() => {
    envelopeDelayTimer = null;
    if (currentStage !== 4 || cardModal.classList.contains('hidden')) return;
    audio.playCatJealousPout();
    setKittenEmotion('jealous', 3800, 'kitten-pout');
    showExpressiveSpeech('jealousLetter', 4200);
  }, 420);
});

document.getElementById('close-card-btn').addEventListener('click', () => {
  audio.playSoftChime();
  setTableTab('gift');
});

document.getElementById('jar-tap-btn').addEventListener('click', () => {
  audio.playGlassChime();
  const notes = I18N[currentLang].jarNotes;
  jarNoteIdx = (jarNoteIdx + 1) % notes.length;
  const txt = document.getElementById('jar-note-text');
  txt.style.opacity = '0';
  if (jarSwapTimer) clearTimeout(jarSwapTimer);
  jarSwapTimer = setTimeout(() => {
    jarSwapTimer = null;
    const freshNotes = I18N[currentLang].jarNotes;
    txt.textContent = freshNotes[jarNoteIdx % freshNotes.length];
    txt.style.opacity = '1';
  }, 130);
  launchButterflyBurst(8, window.innerWidth / 2, window.innerHeight * 0.44);
  if (jarNoteIdx % 2 === 1) {
    audio.playCatJealousPout();
    setKittenEmotion('jealous', 2800, 'kitten-pout');
  } else {
    audio.playCatPurr();
    setKittenEmotion('surprised', 2200, 'kitten-surprised-pop');
  }
  showExpressiveSpeech('happyJar', 3300);
});

function openGiftBox() {
  giftOpened = true;
  audio.playSoftChime();
  launchButterflyBurst(24);
  launchConfetti(48);
  panelGift.classList.remove('hidden');
  giftBoxWrap.classList.add('hidden');
  bouquetReveal.classList.remove('hidden');
  document.querySelectorAll('.secret-tulip-btn')[0].classList.add('bloomed');
  spawnBalloonBurst(3);
  audio.playCatSurprised();
  setKittenEmotion('surprised', 3200, 'kitten-surprised-pop');
  showExpressiveSpeech('giftSurprised', 3600);
  requestAnimationFrame(computeSafeZones);
}

giftBoxWrap.addEventListener('click', openGiftBox);

document.querySelectorAll('.secret-tulip-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTulipIdx = Number(btn.dataset.tulipIdx);
    allTulipsShown = false;
    audio.playButterflyChime();
    btn.classList.add('bloomed');
    applyBecauseLine();
    const r = btn.getBoundingClientRect();
    spawnFloatingHearts(r.left + r.width / 2, r.top, 4);
  });
});

function revealAllTulips() {
  audio.playSoftChime();
  allTulipsShown = true;
  document.querySelectorAll('.secret-tulip-btn').forEach((b) => b.classList.add('bloomed'));
  applyBecauseLine();
  requestAnimationFrame(computeSafeZones);
}

document.getElementById('reveal-all-tulips-btn').addEventListener('click', revealAllTulips);
document.getElementById('table-cake-share-btn').addEventListener('click', (e) => feedKittenCake(e.currentTarget));
document.getElementById('to-finale-btn').addEventListener('click', () => {
  audio.playSoftChime();
  launchButterflyBurst(26);
  goToStage(5);
});

/* =========================================================
   10. STAGE 5: LANTERNS & PHOTOREALISTIC KEEPSAKE CARD (1080×1440)
   - Locked idle high-res kitten pose
   - Photographic moon + blue tulips + golden wish lantern
   - Unified digits, ZERO Arabic italic, RTL-safe wrapCanvasText
   ========================================================= */
const wishSheet = document.getElementById('wish-sheet');
document.getElementById('open-wish-sheet-btn').addEventListener('click', () => {
  audio.playSoftChime();
  wishSheet.classList.toggle('hidden');
  if (!wishSheet.classList.contains('hidden')) {
    document.getElementById('wish-input').focus();
    if (kY > window.innerHeight - 250) {
      kTargetY = Math.max(96, window.innerHeight - 265);
    }
  }
  requestAnimationFrame(computeSafeZones);
});
document.getElementById('close-wish-sheet-btn').addEventListener('click', () => {
  wishSheet.classList.add('hidden');
  requestAnimationFrame(computeSafeZones);
});

document.getElementById('wish-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault();
    document.getElementById('launch-lantern-btn').click();
  }
});

document.getElementById('launch-lantern-btn').addEventListener('click', () => {
  const inp = document.getElementById('wish-input');
  const wish = inp.value.trim();
  if (wish) lastSavedWish = wish;
  audio.playGlassChime();
  spawnSkyLantern(wish || I18N[currentLang].dateSeal);
  spawnFireworkBurst(nW * (0.24 + Math.random() * 0.52), nH * (0.16 + Math.random() * 0.24));
  inp.value = '';
  wishSheet.classList.add('hidden');
  const lastL = skyLanterns[skyLanterns.length - 1];
  if (lastL) chaseKittenToward(lastL.x, window.innerHeight * 0.64);
  audio.playCatCuriousJump();
  setKittenEmotion('jump', 2900, 'kitten-jump-high');
  showExpressiveSpeech('jumpLantern', 4000);
  requestAnimationFrame(computeSafeZones);
});

document.getElementById('play-butterflies-btn').addEventListener('click', triggerButterflyPlay);

const idleKittenImg = new Image();
idleKittenImg.src = KITTEN_POSES.idle;

function renderKeepsakeDataUrl() {
  const t = I18N[currentLang];
  const displayFont = currentLang === 'en'
    ? '"Cormorant Garamond", Georgia, serif'
    : (currentLang === 'ckb' ? 'Vazirmatn, Amiri, serif' : 'Amiri, serif');
  return renderMidnightKeepsakeCard({
    fieldBgImg,
    moonPos: KEEPSAKE_MOON_POS,
    moonCanvas: moonSprite,
    idleKittenImg,
    lang: currentLang,
    dir: t.dir,
    name: t.name,
    roomBanner: t.roomBanner,
    wishText: lastSavedWish || t.defaultWish,
    dateSeal: currentLang === 'en' ? '1 / 1' : '١ / ١',
    displayFont,
    bodyFont: getCanvasFontFamily()
  });
}

document.getElementById('save-keepsake-btn').addEventListener('click', () => {
  audio.playSoftChime();
  const dataUrl = renderKeepsakeDataUrl();
  try {
    const link = document.createElement('a');
    link.download = 'Naba-Birthday-1-1.png';
    link.href = dataUrl;
    link.click();
  } catch {}
  showToast(I18N[currentLang].toastKeepsake);
});

/* =========================================================
   11. MAIN ANIMATION LOOP (dt clamped <= 0.05s for 60/120Hz)
   ========================================================= */
let lastFrameTime = performance.now();
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function animate(now) {
  const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
  lastFrameTime = now;
  const effDt = reducedMotionQuery.matches ? dt * 0.15 : dt;

  if (currentStage === 1 || currentStage === 2 || currentStage === 5) {
    renderNightScene(now, effDt);
  }
  updateKittenMotion(now, dt);
  renderFxScene(now, effDt);
  requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
  resizeNightCanvas();
  resizeFxCanvas();
  measureActorSize();
  placeKitten(kX, kY);
  if (!kittenSpeech.classList.contains('hidden')) {
    cachedSpeechWidth = kittenSpeech.offsetWidth || 180;
    updateSpeechClamp();
  }
  computeSafeZones();
});

// Expose QA inspection handle (read-only metrics & stage triggers)
window.__nabaDebug = {
  getMetrics: () => ({
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    stage: currentStage,
    balloons: balloons.length,
    skyLanterns: skyLanterns.length,
    fieldBgLoaded: Boolean(fieldBgImg && fieldBgImg.complete && fieldBgImg.naturalWidth > 0),
    cakeLoaded: Boolean(document.getElementById('luxury-cake-img').complete && document.getElementById('luxury-cake-img').naturalWidth > 0),
    candlesBlown,
    cakeSliced,
    allTulipsShown,
    giftOpened,
    isMuted: audio.isMuted,
    isPlaying: audio.isPlaying,
    activeTrack: audio.activeTrackId,
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    speechText: kittenSpeech.classList.contains('hidden') ? '' : kittenSpeech.textContent,
    safeZonesCount: safeZones.length
  }),
  getMoonPos: getScreenMoonPos,
  spawnSkyLantern,
  goToStage,
  applyLanguage,
  setTableTab,
  openGift: openGiftBox,
  revealAllTulips,
  extinguishCandles,
  setWish: (txt) => { lastSavedWish = txt; },
  renderKeepsakeDataUrl,
  showToast
};

resizeNightCanvas();
resizeFxCanvas();
applyLanguage('ar');
requestAnimationFrame(animate);
