/**
 * Complete Trilingual Dictionary (ar / ckb / en) for Naba's 1/1/2027 Gift.
 * - Strict Sorani Kurdish (ckb) Unicode: ZERO ك ي ى ة ـ
 * - Eastern Arabic digits in ar/ckb, Western digits in en
 * - Warm human tone, zero emojis, zero AI clichés
 * - Latin song titles flagged separately so DOM isolates them in <bdi dir="ltr">
 */

export const SUPPORTED_LANGS = ['ar', 'ckb', 'en'];

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toEasternDigits(n) {
  return String(n).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
}

export function formatDigits(n, lang = 'ar') {
  return lang === 'en' ? String(n) : toEasternDigits(n);
}

export const LOCALE_DATA = {
  ar: {
    dir: 'rtl',
    langChip: 'عربي',
    langShort: 'ع',
    pageTitle: 'ليلة ١/١ — نبأ',
    dateSeal: '١ / ١ / ٢٠٢٧',
    name: 'نبأ',
    welcome: {
      date: 'ليلة ١ / ١ / ٢٠٢٧',
      prelude: 'حين تهدأ الدنيا عند منتصف الليل…',
      greeting: 'نبأ',
      subtitle: 'ثمة عالمٌ أُوقد نوره لأجلكِ وحدكِ',
      whisper: 'لا تتعجلي… خذي نفساً هادئاً، فكل خطوةٍ هنا تحمل لكِ شعوراً مختلفاً.',
      loadingBtn: 'تُضاء النجوم الآن…',
      enterBtn: 'افتحي باب الليلة'
    },
    stations: ['الحديقة', 'البركة', 'الطاولة', 'الكعكة', 'الخريطة', 'الشرفة', 'الجلسة'],
    presets: {
      orangery: 'الحديقة الذهبية',
      courtyard: 'الفناء المخملي',
      botanical: 'غسق الحدائق'
    },
    melodies: ['رقصة القمر', 'نجوم كانون', 'وردة نبأ'],
    tracks: [
      { id: 'joy', title: 'فرحة منتصف الليل', tag: 'لحنٌ أُعِدّ لكِ', latin: null },
      { id: 'kurdish', title: '', tag: '(كردي)', latin: 'Pûş û Pelaş' },
      { id: 'english', title: '', tag: '(إنجليزي)', latin: 'Sweater Weather' },
      { id: 'ambient', title: 'ألحانٌ دافئة هادئة', tag: 'هادئة', latin: null }
    ],
    musicUI: {
      heading: 'قائمة الأغاني والألحان',
      prev: 'السابق',
      next: 'التالي',
      play: 'تشغيل',
      pause: 'إيقاف',
      nowPlaying: 'يُعزف الآن',
      openAria: 'فتح قائمة الأغاني'
    },
    lotusNotes: [
      {
        badge: 'زهرة اللوتس الأولى • ١ من ٣',
        title: 'دفء حضوركِ',
        body: 'في زحمة الأيام، ثمة أشخاص حضورهم وحده يرتّب القلب ويمنحه هدوءاً يشبه ليلةً صافية. أنتِ من هذا النوع النادر يا نبأ؛ وجودكِ يترك أثراً دافئاً في كل مكان تمرّين به.'
      },
      {
        badge: 'زهرة اللوتس الثانية • ٢ من ٣',
        title: 'أصالتكِ ورقتكِ',
        body: 'رقتكِ وأصالتكِ الكردية لا تشبه أحداً؛ مزيجٌ من الهدوء والطيبة والوقار الهادئ، كزهرة لوتس تطفو على ماءٍ ساكن وتضيء ما حولها تحت ضوء القمر دون تكلّف.'
      },
      {
        badge: 'زهرة اللوتس الثالثة • ٣ من ٣',
        title: 'دعوةٌ لقلبكِ في ١/١',
        body: 'مع مطلع ١/١/٢٠٢٧، أتمنى لكِ قلباً مطمئناً لا يضيق، وأياماً تشبه لطفكِ في صدقها ولينها، وأن تُحيطكِ السعادة والأمان في كل خطوةٍ تخطينها هذا العام.'
      }
    ],
    mainLetter: {
      title: 'رسالة ١/١ لنبأ',
      subtitle: 'مختومة بالشمع الذهبي',
      body: [
        'عيد ميلاد مبارك نبأ،',
        'كل عام وأنتِ بألف خير،',
        'كل عام وأنتِ موجودة معنا، ومبتسمة دائماً،',
        'وكل عام وأنتِ تعيشين أجمل لحظات حياتكِ.',
        'عيد ميلاد سعيد، وعمر طويل،',
        'وأتمنى لكِ عاماً جميلاً وسعيداً يشبهكِ.',
        '',
        'أُعِدّت هذه الليلة الهادئة لتُذكّركِ بأن وجودكِ فارقٌ وغالي أكثر مما تظنين. خذي وقتكِ في كل زاويةٍ هنا، استمعي للأغاني، ودلّلي القطة… فكل شيءٍ صُنِع ليمنحكِ لحظة دفءٍ خالصة.'
      ].join('\n')
    },
    jarBadge: 'جرة اليراعات',
    jarTitle: 'رسالة دافئة',
    jarNotes: [
      'أتمنى أن يحمل لكِ هذا العام أياماً دافئة تشبه لطف قلبكِ.',
      'ابتسامتكِ تجعل أبسط اللحظات أجمل، لا تغيبيها أبداً.',
      'في كل بداية عام (١/١)، أنتِ أجمل ما يُحتفل به.',
      'هدوؤكِ وصوتكِ الجميل نعمة لكل من حولكِ.',
      'تستحقين راحة البال، وكل الدلال، وأجمل المفاجآت السعيدة.',
      'ليكن عامكِ الجديد مليئاً بالطمأنينة، والضحك الصادق، والأمنيات المحققة.',
      'أنتِ نادرة بلطفكِ وحضوركِ، كل عام وأنتِ بخير يا نبأ.',
      'مهما هدأ الليل، يبقى قلبكِ الطيب أدفأ ضوءٍ في هذا المكان.'
    ],
    balloonLabel: 'رسالة البالون',
    balloonNotes: [
      'ابتسامتكِ تجعل أبسط اللحظات أجمل، لا تغيبيها أبداً.',
      'لكِ ضحكةٌ تخفّف ثقل الأيام وتعيد للنفس راحتها.',
      'تستحقين أن يُحتفى بتفاصيلكِ الصغيرة قبل الكبيرة.',
      'حضوركِ الهادئ يترك في الذاكرة أثراً لا يُنسى.',
      'في ١/١/٢٠٢٧، تبدأ أجمل صفحاتكِ بإذن الله.',
      'تستحقين ليلةً لطيفةً تشبه صفاء قلبكِ.'
    ],
    meteorLabel: 'شهاب ١/١',
    shootingStarWishes: [
      'سقط هذا الشهاب ليحمل أمنيتكِ إلى أعلى سماء ١/١.',
      'كل نجمةٍ عابرة تشهد أنكِ تستحقين طمأنينةً لا تنقطع.',
      'تمنّي شيئاً يشبه قلبكِ… نقياً، هادئاً، ومليئاً بالخير.',
      'في هذه اللحظة الساكنة، أُرسلت لكِ دعوةٌ صادقة بفرحٍ دائم.',
      'لا بأس أن تبتسمي الآن؛ بعض الأماني تبدأ من لحظةٍ صغيرة كهذه.',
      'ليكن عامكِ الجديد أوسع من أحلامكِ وألطف مما تتوقعين.'
    ],
    butterflyLabel: 'الفراشة',
    butterflyWhispers: [
      'رفرفت الفراشة فرحاً… كأنها تهمس: كل عام وأنتِ بخير.',
      'أينما حلّ لطفكِ، تبعتكِ الفراشات والضوء.',
      'لحظةٌ خفيفة من البهجة لقلبكِ يا نبأ.',
      'تدور حولكِ كما تدور الذكريات الجميلة حول البال.'
    ],
    catName: 'القطة',
    catPillPrefix: 'القطة • ',
    catMoodLabels: {
      curious: 'فضولية',
      affectionate: 'مُحبّة',
      playful: 'مرحة',
      awed: 'مندهشة',
      cozy: 'مطمئنة',
      joyful: 'سعيدة'
    },
    catMoodLines: {
      welcome: [
        'مياو… كنتُ أنتظركِ عند باب الحديقة. لنكتشف أسرار الليلة معاً!',
        'اقتربي حين ترتاحين… يمكننا اللعب أو ملاحقة الفراشات أو زيارة البركة.'
      ],
      pet: [
        'خَرخَرة دافئة… أشعر بالطمأنينة حين تمسحين على رأسي.',
        'مياو لطيف! سأبقى بجانبكِ طوال هذه الليلة الجميلة.',
        'قلوبٌ صغيرة تتصاعد لأنكِ دلّلتِني… أنتِ أرقّ صديقة.'
      ],
      play: [
        'كرة النجمة! سألحق بها قبل أن تهرب بين التوليب.',
        'هذه أجمل لعبة! هل نعيد رميها مرةً أخرى؟',
        'قفزةٌ سريعة وأمسكتُ بها! أعشق اللعب معكِ يا نبأ.'
      ],
      treat: [
        'حلوى ليلة ١/١! هذه ألذ لحظة في المساء… شكراً لكِ.',
        'مياو سعيد! صرتُ أحبكِ أكثر الآن.'
      ],
      letterReaction: [
        'أُحسّ بدفء هذه الكلمات في قلبي… تستحقين كل سطرٍ منها.',
        'يا لجمال هذه الرسالة… سأحرسها لكِ بين الذكريات.'
      ],
      pondReaction: [
        'سمكات الكوي جمعت لكِ ثلاث رسائل بين اللوتس… لا تتركي واحدةً مغلقة!',
        'الماء يعكس القمر بهدوء… لمسي كل زهرة لوتس يفتح سراً جديداً.'
      ],
      sanctuaryReaction: [
        'ما أهدأ هذه الجلسة بين التوليب والورد… سأغفو قربكِ تحت الشهب.',
        'القمر والنجوم والطيور كلها هادئة معنا الليلة… خذي نفساً عميقاً.'
      ],
      meteorReaction: [
        'أوه! هل رأيتِ الشهاب؟ أغمضي عينيكِ وتمنّي أمنيةً جميلة.',
        'شهابٌ يمرّ فوقنا مباشرةً… سأرسل معهُ أمنيتي لسعادتكِ.'
      ]
    },
    defaultWish: 'عام هادئ ومليء بالطمأنينة يا نبأ',
    secrets: [
      {
        id: 'lotus',
        title: 'سرّ البركة القمرية',
        animal: 'cat',
        animalLabel: 'القطة وسمكات الكوي',
        hint: 'تعالي معي إلى البركة… ثلاث زهرات لوتس تحمل كلٌّ منها رسالة مختلفة لكِ.',
        note: 'في زحمة الأيام، ثمة أشخاص حضورهم وحده يرتّب القلب ويمنحه هدوءاً يشبه ليلةً صافية. أنتِ من هذا النوع النادر يا نبأ.',
        vistaIndex: 1,
        guideAnchor: [-1.85, 0.0, 8.55]
      },
      {
        id: 'envelope',
        title: 'الرسالة المختومة',
        animal: 'cat',
        animalLabel: 'القطة',
        hint: 'على يسار الطاولة ظرف مخملي مختوم بالشمع الذهبي يحمل رسالتكِ الأولى.',
        note: '',
        vistaIndex: 2,
        guideAnchor: [-0.92, 0.24, 1.85]
      },
      {
        id: 'jar',
        title: 'رسائل جرة اليراعات',
        animal: 'butterfly',
        animalLabel: 'الفراشة',
        hint: 'جرة اليراعات والبالونات تخبّئ كلمات دافئة… المَسي الجرة لتتطاير اليراعات وتكشف رسالة.',
        note: 'أتمنى أن يحمل لكِ هذا العام أياماً دافئة تشبه لطف قلبكِ.',
        vistaIndex: 2,
        guideAnchor: [0.66, 1.52, 0.32]
      },
      {
        id: 'musicbox',
        title: 'صندوق الموسيقى القمري',
        animal: 'cat',
        animalLabel: 'القطة',
        hint: 'افتحي العلبة المخملية على يمين الطاولة… بداخلها هدية قمريّة تعزف لكِ.',
        note: 'تستحقين راحة البال، وكل الدلال، وأجمل المفاجآت السعيدة.',
        vistaIndex: 2,
        guideAnchor: [1.02, 1.48, -0.24]
      },
      {
        id: 'candles',
        title: 'أمنية الشموع والكعكة',
        animal: 'cat',
        animalLabel: 'القطة',
        hint: 'اقتربي من الكعكة لتنخفض الأضواء… تمنّي أمنيتكِ وأطفئي الشموع الخمس ثم اقطعي أول قطعة.',
        note: 'انطفأت الشموع وعادت الأضواء لتحتفل بكِ بهدوء. اضغطي على «اقطعي الكعكة» ثم شاهدي السماء.',
        vistaIndex: 3,
        guideAnchor: [-0.62, 0.24, 0.85]
      },
      {
        id: 'starmap',
        title: 'خريطة سماء ١/١/٢٠٢٧',
        animal: 'bird',
        animalLabel: 'طائر القمر',
        hint: 'على الطاولة الجانبية كتاب خريطة السماء… افتحيه لتنثر نجوم ١/١ في السماء خطوة بخطوة.',
        note: 'في منتصف ليل ١/١/٢٠٢٧، اصطفت كوكبات الجبّار والثريّا والشعرى فوق سماء العراق لتحتفل بكِ أنتِ.',
        vistaIndex: 4,
        guideAnchor: [1.95, 0.24, -2.35]
      }
    ],
    sky: {
      orion: 'الجبّار',
      pleiades: 'الثريّا',
      sirius: 'الشعرى',
      cassiopeia: 'ذات الكرسي',
      ursaMajor: 'الدب الأكبر',
      dateCap: 'سماء العراق — ١/١/٢٠٢٧'
    },
    plaque: {
      title: 'إلى نبأ',
      date: '١ / ١ / ٢٠٢٧'
    },
    keepsake: {
      btnLabel: 'بطاقة ذكرى',
      savedToast: 'تم حفظ بطاقة الذكرى',
      dateSeal: '١ / ١ / ٢٠٢٧',
      name: 'نبأ',
      heading: 'ذكرى ليلة عيد ميلادكِ',
      blessing: 'أتمنى لكِ عاماً يشبه لطف قلبكِ، هادئاً ودافئاً ومليئاً بالأمنيات المحققة.',
      wishLabel: 'أمنيتكِ للسماء',
      footer: '٦ أسرار ليلة القمر والتوليب'
    },
    ui: {
      micBtn: 'انفخي بالميكروفون',
      micListening: 'انفخي بهدوء نحو الميكروفون…',
      tapBlowBtn: 'أطفئي باللمس',
      cutCakeBtn: 'اقطعي الكعكة',
      recutCakeBtn: 'أعيدي القطع',
      cutFireworksBtn: 'ألعاب نارية',
      relightBtn: 'إشعال',
      launchFireworksBtn: 'أطلقي الألعاب النارية',
      openWishBtn: 'اكتبي أمنية',
      catPetBtn: 'دلّليها',
      catPlayBtn: 'العبي معها',
      catTreatBtn: 'حلوى',
      catGuideBtn: 'دلّيني',
      heartReactBtn: 'أحببتُ هذه الكلمات',
      heartReactDone: 'حُفظت في القلب',
      sanctuaryMeteorBtn: 'تمنّي مع شهاب',
      sanctuaryTitle: 'الجلسة تحت القمر',
      openGiftQuickBtn: 'صندوق الهدية',
      openLetterQuickBtn: 'الرسالة المختومة',
      musicBoxLabel: 'صندوق الموسيقى',
      switchMelodyBtn: 'تبديل اللحن',
      closeGiftBtn: 'إغلاق العلبة',
      openStarMapBtn: 'افتحي خريطة سماء ١/١',
      replayStarMapBtn: 'أعيدي عرض الخريطة',
      micDenied: 'الميكروفون غير متاح حالياً، يمكنكِ إطفاء الشموع باللمس.',
      wishHeading: 'اكتبي أمنيتكِ لليلة ١/١',
      wishPlaceholder: 'اكتبي أمنيتكِ لليلة ١/١…',
      carrierLantern: 'فانوس سماوي',
      carrierCrane: 'طائر ورقي مضيء',
      launchBtn: 'أطلقي للسماء',
      closeBtn: 'إغلاق',
      journalTitle: 'أسرار ليلة ١/١',
      journalOpened: 'مفتوح',
      journalAllDone: 'اكتشفتِ كل الأسرار الستة! استمتعي بالألعاب النارية أو احفظي بطاقة الذكرى.',
      pondWhisper: 'سمكات الكوي تقترب… ثلاث زهرات لوتس تنتظركِ برسائل مختلفة.',
      koiLabel: 'سمكات الكوي',
      lotusAllFound: 'قرأتِ رسائل اللوتس الثلاث كاملةً… ما أرقّ هذه اللحظة.',
      sanctuaryWhisper: 'جلسةٌ هادئة بين التوليب والورد تحت القمر… اسمعي الطيور وانتظري الشهب أو المسِي إحداها.',
      birdLabel: 'طائر القمر',
      birdWishHint: 'اضغطي على الألعاب النارية أو اكتبي أمنية أو انتقلي إلى الجلسة تحت القمر.',
      cakeCutWhisper: 'أول قطعة لكِ يا نبأ… يمكنكِ الآن إطلاق الألعاب النارية باسمكِ.',
      fireworksLabel: 'سماء ليلة ١/١',
      fireworksWhisper: 'انظري إلى السماء على مهل… هذه الليلة باسمكِ.',
      starMapRising: 'تذوب الخريطة إلى غبار نجوم وتُرسم كوكبات ١/١ فوق سماء العراق خطوة بخطوة…',
      wishLaunchedLantern: 'أُطلق فانوس أمنيتكِ نحو القمر.',
      wishLaunchedCrane: 'حلّق طائر النور الورقي بأمنيتكِ فوق الحديقة.',
      melodyChangedPrefix: 'يُعزف الآن: ',
      allFoundCelebration: 'أكملتِ كل أسرار ليلة ١/١! يمكنكِ الآن إطلاق الألعاب النارية أو حفظ بطاقة الذكرى.'
    },
    a11y: {
      canvasAria: 'عالم ليلة ١/١',
      moodsAria: 'الأجواء',
      journalAria: 'أسرار ليلة ١/١',
      langAria: 'تغيير اللغة',
      audioAria: 'تشغيل أو كتم الصوت',
      zoomAria: 'التحكم بالتقريب',
      zoomIn: 'تقريب',
      zoomOut: 'إبعاد',
      resetView: 'إعادة الزاوية',
      overview: 'نظرة شاملة',
      catBarAria: 'رفيقتك القطة',
      carrierAria: 'وسيلة حمل الأمنية',
      stationsAria: 'المحطات',
      reloadAria: 'إعادة التحميل'
    }
  },

  ckb: {
    dir: 'rtl',
    langChip: 'کوردی',
    langShort: 'کو',
    pageTitle: 'شەوی ١/١ — نەبە',
    dateSeal: '١ / ١ / ٢٠٢٧',
    name: 'نەبە',
    welcome: {
      date: 'شەوی ١ / ١ / ٢٠٢٧',
      prelude: 'کاتێک دنیا لە نیوەشەودا ئارام دەبێتەوە…',
      greeting: 'نەبە',
      subtitle: 'جیهانێک بۆ تۆ تەنها داگیرسێنراوە',
      whisper: 'پەلە مەکە… هەناسەیەکی قووڵ بدە، هەر هەنگاوێک لێرە هەستێکی جیاوازت بۆ هەڵدەگرێت.',
      loadingBtn: 'ئەستێرەکان داگیرسان…',
      enterBtn: 'دەرگای ئەم شەوە بکەرەوە'
    },
    stations: ['باخچە', 'گۆم', 'مێز', 'کێک', 'نەخشە', 'هەیوان', 'دانیشتن'],
    presets: {
      orangery: 'باخچەی زێڕین',
      courtyard: 'حەوشەی قەدیفەیی',
      botanical: 'ئێوارەی باخچەکان'
    },
    melodies: ['سەمای مانگ', 'ئەستێرەی بەفر', 'گوڵی نەبە'],
    tracks: [
      { id: 'joy', title: 'خۆشیی نیوەشەو', tag: 'ئاوازی تایبەتی تۆ', latin: null },
      { id: 'kurdish', title: '', tag: '(کوردی)', latin: 'Pûş û Pelaş' },
      { id: 'english', title: '', tag: '(ئینگلیزی)', latin: 'Sweater Weather' },
      { id: 'ambient', title: 'ئاوازی گەرم و هێمن', tag: 'ئارام', latin: null }
    ],
    musicUI: {
      heading: 'لیستی گۆرانی و مۆسیقا',
      prev: 'پێشوو',
      next: 'دواتر',
      play: 'لێدان',
      pause: 'وەستان',
      nowPlaying: 'ئێستا لێدەدرێت',
      openAria: 'کردنەوەی لیستی گۆرانی'
    },
    lotusNotes: [
      {
        badge: 'یەکەم گوڵی لۆتۆس • ١ لە ٣',
        title: 'گەرمیی ئامادەبوونت',
        body: 'لە قەرەباڵغیی ڕۆژگاردا، هەندێک کەس تەنها بە ئامادەبوونیان دڵ ئارام دەکەنەوە و هێمنییەک دەبەخشن وەک شەوێکی ڕووناک. تۆ لەو جۆرە دەگمەنەیت نەبە؛ بوونت لە هەر شوێنێکدا هەستێکی گەرم بەجێ دەهێڵێت.'
      },
      {
        badge: 'دووەم گوڵی لۆتۆس • ٢ لە ٣',
        title: 'ڕەسەنایەتی و ناسکیت',
        body: 'ناسکی و ڕەسەنایەتیی کوردیت لە هیچ کەسێک ناچێت؛ تێکەڵەیەکە لە هێمنی و میهرەبانی و شکۆیەکی ئارام، وەک گوڵی لۆتۆس کە لەسەر ئاوێکی مەنگ دەدرەوشێتەوە.'
      },
      {
        badge: 'سێیەم گوڵی لۆتۆس • ٣ لە ٣',
        title: 'دوعایەک بۆ دڵت لە ١/١',
        body: 'لەگەڵ دەسپێکی ١/١/٢٠٢٧، هیوادارم دڵت هەمیشە ئاسوودە و فراوان بێت، ڕۆژەکانت وەک میهرەبانیت گەرم و ڕاستگۆ بن، و خۆشی و ئارامی لە هەموو هەنگاوێکتدا هاوڕێت بن.'
      }
    ],
    mainLetter: {
      title: 'نامەی ١/١ بۆ نەبە',
      subtitle: 'بە مۆری زێڕین داخراوە',
      body: [
        'ڕۆژبوونت پیرۆز بێت نەبە،',
        'هەموو ساڵێکت بە خێر و خۆشی بێت،',
        'هەموو ساڵێک لەگەڵمان بیت و هەمیشە دەم بە خەندە بیت،',
        'و هەموو ساڵێک جوانترین ساتەکانی ژیانت بژیت.',
        'ڕۆژبوونت پیرۆز و تەمەن درێژ بیت،',
        'هیوای ساڵێکی جوان و خۆشت بۆ دەخوازم کە لە خۆت بچێت.',
        '',
        'ئەم شەوە هێمنە بۆ ئەوە ئامادە کراوە کە بەبیرت بهێنێتەوە بوونت چەندە گرنگ و خۆشەویستە. بە ئارامی بە گۆشەکاندا بگەڕێ، گوێ لە گۆرانییەکان بگرە و پشیلەکە بلاوێنەوە.'
      ].join('\n')
    },
    jarBadge: 'شووشەی ڕووناکی',
    jarTitle: 'نامەیەکی گەرم',
    jarNotes: [
      'هیوادارم ئەم ساڵە پڕ بێت لە ڕۆژی گەرم وەک میهرەبانیی دڵت.',
      'خەندەکەت سادەترین ساتەکان جوانتر دەکات، هەرگیز لای مەبە.',
      'لە هەموو سەری ساڵێکدا (١/١)، تۆ جوانترین هۆکاری ئاهەنگگێڕانیت.',
      'ئارامی و دەنگە خۆشەکەت نیعمەتێکە بۆ هەموو دەوروبەرت.',
      'تۆ شایەنی هەموو ئاسوودەیی و ناز و موفاجەئەیەکی جوانیت.',
      'ساڵی نوێت پڕ بێت لە دڵنیایی، پێکەنینی ڕاستەقینە و خۆزگەی بەدیهاتوو.',
      'تۆ زۆر تایبەت و میهرەبانیت، ڕۆژبوونت پیرۆز بێت نەبە.',
      'هەرچەندە شەو ئارام بێت، دڵە پاکەکەت گەرمترین ڕووناکیی ئێرەیە.'
    ],
    balloonLabel: 'پەیامی باڵۆن',
    balloonNotes: [
      'خەندەکەت سادەترین ساتەکان جوانتر دەکات، هەرگیز لای مەبە.',
      'پێکەنینت قورساییی ڕۆژەکان سووک دەکات و دڵ دەحەوێنێتەوە.',
      'تۆ شایەنی ئەوەی هەموو وردەکارییە بچووکەکانت پێش گەورەکان یاد بکرێنەوە.',
      'ئامادەبوونە ئارامەکەت شوێنەوارێکی شیرین لە بیرەوەریدا جێ دەهێڵێت.',
      'لە ١/١/٢٠٢٧ جوانترین لاپەڕەکانی ژیانت دەست پێ دەکەن.',
      'شایەنی شەوێکی نەرم و جوانیت کە لە پاکیی دڵت بچێت.'
    ],
    meteorLabel: 'ئەستێرەی کشاو ١/١',
    shootingStarWishes: [
      'ئەم ئەستێرەیە کشا تا خۆزگەکەت بگەیەنێتە بەرزترین ئاسمانی ١/١.',
      'هەر ئەستێرەیەکی تێپەڕ شایەتە کە تۆ شایەنی ئارامییەکی بەردەوامیت.',
      'خۆزگەیەک بخوازە کە لە دڵت بچێت… پاک، ئارام و پڕ لە خێر.',
      'لەم ساتە هێمنەدا، دوعایەکی ڕاستگۆ بۆ خۆشیی هەمیشەییت نێردرا.',
      'ئاسایییە ئێستا پێبکەنیت؛ هەندێک خۆزگە لە ساتێکی بچووکی وا دەست پێ دەکەن.',
      'با ساڵی نوێت لە خەونەکانت فراوانتر و لە چاوەڕوانیت نەرمتر بێت.'
    ],
    butterflyLabel: 'پەپوولە',
    butterflyWhispers: [
      'پەپوولەکە بە خۆشییەوە باڵی لێدا… وەک بڵێت ڕۆژبوونت پیرۆز.',
      'هەر شوێنێک میهرەبانیت لێی بێت، پەپوولە و ڕووناکی دێن بە دواتا.',
      'ساتێکی سووکی دڵخۆشی بۆ دڵی تۆ نەبە.',
      'بە دەورتدا دەسووڕێنەوە وەک یادگارییە جوانەکان لە بیرماندا.'
    ],
    catName: 'پشیلەکە',
    catPillPrefix: 'پشیلەکە • ',
    catMoodLabels: {
      curious: 'پشکنەر',
      affectionate: 'خۆشەویست',
      playful: 'دڵخۆش',
      awed: 'سەرسام',
      cozy: 'ئارام',
      joyful: 'شاد'
    },
    catMoodLines: {
      welcome: [
        'میاو… لەلای دەرگای باخچەکە چاوەڕێت بووم. با پێکەوە نهێنییەکانی ئەم شەوە بدۆزینەوە!',
        'هەر کات ئارام بوویت وەرە پێش… دەتوانین یاری بکەین یان سەردانی گۆمەکە بکەین.'
      ],
      pet: [
        'دەستت بەسەرمدا دێنیت و دڵم ئارام دەبێتەوە.',
        'میاوێکی شیرین! بە درێژاییی ئەم شەوە جوانە لەلات دەمێنمەوە.',
        'دڵی بچووک بەرز دەبنەوە چونکە لاواندمیتەوە… تۆ باشترین هاوڕێیت.'
      ],
      play: [
        'تۆپی ئەستێرە! پێش ئەوەی ڕاکات لەناو تولیپەکان دەیگرم.',
        'چ یارییەکی خۆشە! دیسان فڕێی بدەینەوە؟',
        'بازێکی خێرا و گرتم! یاریکردن لەگەڵ تۆ نەبە زۆر خۆشە.'
      ],
      treat: [
        'شیرینیی شەوی ١/١! ئەمە خۆشترین ساتە… سوپاس بۆ تۆ.',
        'میاوێکی شاد! ئێستا زیاتر خۆشم دەوێیت.'
      ],
      letterReaction: [
        'گەرمیی ئەم وشانە لە دڵمدا هەست پێ دەکەم… شایەنی هەر دێڕێکیت.',
        'چەند نامەیەکی جوانە… لەناو یادگارییەکاندا دەیپارێزم.'
      ],
      pondReaction: [
        'ماسییە کۆیییەکان سێ نامەیان بۆت کۆ کردووەتەوە… هیچ کامیان بە داخراوی جێ مەهێڵە!',
        'ئاوەکە مانگ بە ئارامی دەداتەوە… هەر گوڵێکی لۆتۆس نهێنییەکی جیاوازە.'
      ],
      sanctuaryReaction: [
        'ئەم دانیشتنە لەناو تولیپ و گوڵدا چەند هێمنە… لەژێر ئەستێرەکان لەلات دەخەوم.',
        'مانگ و ئەستێرە و باڵندەکان هەموو لەگەڵماندا ئارامن… هەناسەیەکی قووڵ بدە.'
      ],
      meteorReaction: [
        'ئۆه! ئەستێرە کشاوەکەت بینی؟ چاوت دابخە و خۆزگەیەکی جوان بخوازە.',
        'ئەستێرەیەک بە سەرماندا تێپەڕی… دوعای خۆشیی تۆی پێ دەنێرم.'
      ]
    },
    defaultWish: 'ساڵێکی پڕ لە خۆشی و ئارامی بۆ تۆ نەبە',
    secrets: [
      {
        id: 'lotus',
        title: 'نهێنیی گۆمی مانگەشەو',
        animal: 'cat',
        animalLabel: 'پشیلەکە و ماسییەکان',
        hint: 'لەگەڵم وەرە بۆ لای گۆمەکە… سێ گوڵی لۆتۆس هەر یەکە و نامەیەکی جیاوازی پێیە.',
        note: 'لە قەرەباڵغیی ڕۆژگاردا، تۆ بە ئامادەبوونت دڵ ئارام دەکەیتەوە نەبە.',
        vistaIndex: 1,
        guideAnchor: [-1.85, 0.0, 8.55]
      },
      {
        id: 'envelope',
        title: 'نامەی مۆرکراو',
        animal: 'cat',
        animalLabel: 'پشیلەکە',
        hint: 'لەلای چەپی مێزەکە زەرفێکی قەدیفەیی بە مۆری زێڕین هەیە، یەکەم نامەی تۆی تێدایە.',
        note: '',
        vistaIndex: 2,
        guideAnchor: [-0.92, 0.24, 1.85]
      },
      {
        id: 'jar',
        title: 'نامەکانی شووشەی ڕووناکی',
        animal: 'butterfly',
        animalLabel: 'پەپوولە',
        hint: 'شووشەی ڕووناکی و باڵۆنەکان وشەی گەرمیان شاردووەتەوە… دەست لە شووشەکە بدە.',
        note: 'هیوادارم ئەم ساڵە پڕ بێت لە ڕۆژی گەرم وەک میهرەبانیی دڵت.',
        vistaIndex: 2,
        guideAnchor: [0.66, 1.52, 0.32]
      },
      {
        id: 'musicbox',
        title: 'سندووقی مۆسیقای مانگ',
        animal: 'cat',
        animalLabel: 'پشیلەکە',
        hint: 'قوتووە قەدیفەیییەکەی لای ڕاستی مێزەکە بکەرەوە… دیارییەکی مۆسیقیت بۆ دانراوە.',
        note: 'تۆ شایەنی هەموو ئاسوودەیی و ناز و خۆشییەکی دونیایت.',
        vistaIndex: 2,
        guideAnchor: [1.02, 1.48, -0.24]
      },
      {
        id: 'candles',
        title: 'خۆزگەی مۆم و کێک',
        animal: 'cat',
        animalLabel: 'پشیلەکە',
        hint: 'بچۆ لای کێکەکە تا ڕووناکی کەم بێتەوە… خۆزگەکەت بخوازە، مۆمەکان بکوژێنەوە و یەکەم پارچە ببڕە.',
        note: 'مۆمەکان کوژانەوە و ڕووناکی گەڕایەوە. ئێستا دەست بنێ بە «کێکەکە ببڕە».',
        vistaIndex: 3,
        guideAnchor: [-0.62, 0.24, 0.85]
      },
      {
        id: 'starmap',
        title: 'نەخشەی ئاسمانی ١/١/٢٠٢٧',
        animal: 'bird',
        animalLabel: 'باڵندەی مانگ',
        hint: 'لەسەر مێزی لاوەکی کتێبی نەخشەی ئاسمان هەیە… بیکەرەوە تا ئەستێرەکانی ١/١ لە ئاسمان بکێشرێن.',
        note: 'لە نیوەشەوی ١/١/٢٠٢٧دا، ئەستێرەکانی ئاسمانی کوردستان و عێراق بۆ ئاهەنگی تۆ کۆ بوونەتەوە.',
        vistaIndex: 4,
        guideAnchor: [1.95, 0.24, -2.35]
      }
    ],
    sky: {
      orion: 'ئۆریۆن',
      pleiades: 'پەروین',
      sirius: 'شیعرا',
      cassiopeia: 'تەختی شاژن',
      ursaMajor: 'ورچی گەورە',
      dateCap: 'ئاسمانی ١/١/٢٠٢٧'
    },
    plaque: {
      title: 'بۆ نەبە',
      date: '١ / ١ / ٢٠٢٧'
    },
    keepsake: {
      btnLabel: 'کارتی یادگاری',
      savedToast: 'کارتی یادگارییەکە هەڵگیرا',
      dateSeal: '١ / ١ / ٢٠٢٧',
      name: 'نەبە',
      heading: 'یادگاریی شەوی ڕۆژبوونت',
      blessing: 'هیوای ساڵێکت بۆ دەخوازم وەک میهرەبانیی دڵت؛ ئارام، گەرم و پڕ لە خۆزگەی بەدیهاتوو.',
      wishLabel: 'خۆزگەکەت بۆ ئاسمان',
      footer: '٦ نهێنیی شەوی مانگ و تولیپ'
    },
    ui: {
      micBtn: 'بە مایکرۆفۆن فوو بکە',
      micListening: 'بە نەرمی فوو لە مایکرۆفۆنەکە بکە…',
      tapBlowBtn: 'بە دەست بکوژێنەوە',
      cutCakeBtn: 'کێکەکە ببڕە',
      recutCakeBtn: 'دووبارە بڕین',
      cutFireworksBtn: 'ئاگرکاری',
      relightBtn: 'داگیرساندن',
      launchFireworksBtn: 'ئاگرکاری هەڵبدە',
      openWishBtn: 'خۆزگە بنووسە',
      catPetBtn: 'بلاوێنەوە',
      catPlayBtn: 'یاری بکە',
      catTreatBtn: 'شیرینی',
      catGuideBtn: 'ڕێنماییم بکە',
      heartReactBtn: 'ئەم وشانەم خۆش ویست',
      heartReactDone: 'لە دڵدا هەڵگیرا',
      sanctuaryMeteorBtn: 'خۆزگە لەگەڵ ئەستێرە',
      sanctuaryTitle: 'دانیشتن لەژێر مانگ',
      openGiftQuickBtn: 'سندووقی دیاری',
      openLetterQuickBtn: 'نامەی مۆرکراو',
      musicBoxLabel: 'سندووقی مۆسیقا',
      switchMelodyBtn: 'گۆڕینی ئاواز',
      closeGiftBtn: 'داخستنی قوتوو',
      openStarMapBtn: 'نەخشەی ١/١ بکەرەوە',
      replayStarMapBtn: 'دووبارە نەخشەکە پیشان بدە',
      micDenied: 'مایکرۆفۆن بەردەست نییە، دەتوانیت بە دەست مۆمەکان بکوژێنیتەوە.',
      wishHeading: 'خۆزگەکەت بۆ شەوی ١/١ بنووسە',
      wishPlaceholder: 'خۆزگەکەت لێرە بنووسە…',
      carrierLantern: 'فانۆسی ئاسمان',
      carrierCrane: 'باڵندەی کاغەزی',
      launchBtn: 'هەڵیدە بۆ ئاسمان',
      closeBtn: 'داخستن',
      journalTitle: 'نهێنییەکانی شەوی ١/١',
      journalOpened: 'کرایەوە',
      journalAllDone: 'هەر شەش نهێنییەکەت دۆزییەوە! ئێستا دەتوانیت ئاگرکاری هەڵبدەیت یان کارتی یادگاری هەڵبگریت.',
      pondWhisper: 'ماسییەکان نزیک دەبنەوە… سێ گوڵی لۆتۆس بە سێ نامەی جیاواز چاوەڕێت دەکەن.',
      koiLabel: 'ماسییە کۆیییەکان',
      lotusAllFound: 'هەر سێ نامەی لۆتۆسەکەت خوێندەوە… ساتێکی زۆر ناسک بوو.',
      sanctuaryWhisper: 'دانیشتنێکی ئارام لەناو تولیپ و گوڵدا لەژێر مانگ… گوێ لە باڵندەکان بگرە و دەست لە ئەستێرە کشاوەکان بدە.',
      birdLabel: 'باڵندەی مانگ',
      birdWishHint: 'ئاگرکاری هەڵبدە، خۆزگە بنووسە، یان بچۆ بۆ دانیشتن لەژێر مانگ.',
      cakeCutWhisper: 'یەکەم پارچە بۆ تۆ نەبە… ئێستا دەتوانیت ئاگرکاری بە ناوی خۆتەوە هەڵبدەیت.',
      fireworksLabel: 'ئاسمانی شەوی ١/١',
      fireworksWhisper: 'بە ئارامی سەیری ئاسمان بکە… ئەم شەوە بە ناوی تۆوەیە.',
      starMapRising: 'نەخشەکە دەبێتە تۆزی ئەستێرە و هێڵەکانی ئاسمانی ١/١ هەنگاو بە هەنگاو دەکێشرێن…',
      wishLaunchedLantern: 'فانۆسی خۆزگەکەت بەرەو مانگ هەڵدرا.',
      wishLaunchedCrane: 'باڵندەی ڕووناکی خۆزگەکەتی بەسەر باخچەکەدا برد.',
      melodyChangedPrefix: 'ئێستا لێدەدرێت: ',
      allFoundCelebration: 'هەموو نهێنییەکانی شەوی ١/١ت دۆزییەوە! ئێستا سەیری ئاگرکاری بکە یان کارتی یادگاری هەڵبگرە.'
    },
    a11y: {
      canvasAria: 'جیهانی شەوی ١/١',
      moodsAria: 'کەشوهەوا',
      journalAria: 'نهێنییەکانی شەوی ١/١',
      langAria: 'گۆڕینی زمان',
      audioAria: 'کردنەوە یان بێدەنگکردنی دەنگ',
      zoomAria: 'کۆنترۆڵی نزیککردنەوە',
      zoomIn: 'نزیککردنەوە',
      zoomOut: 'دوورخستنەوە',
      resetView: 'گەڕانەوەی گۆشە',
      overview: 'دیمەنی گشتی',
      catBarAria: 'هاوڕێکەت پشیلە',
      carrierAria: 'شێوازی هەڵدانی خۆزگە',
      stationsAria: 'وێستگەکان',
      reloadAria: 'بارکردنەوە'
    }
  },

  en: {
    dir: 'ltr',
    langChip: 'EN',
    langShort: 'EN',
    pageTitle: 'Midnight 1/1 — Naba',
    dateSeal: '1 / 1 / 2027',
    name: 'Naba',
    welcome: {
      date: 'January 1, 2027',
      prelude: 'When the night grows quiet at midnight…',
      greeting: 'Naba',
      subtitle: 'A quiet world lit softly just for you',
      whisper: 'Take your time… breathe easy, for every corner here holds a different feeling.',
      loadingBtn: 'Lighting the stars…',
      enterBtn: 'Open tonight’s door'
    },
    stations: ['Garden', 'Pond', 'Table', 'Cake', 'Sky', 'Terrace', 'Lounge'],
    presets: {
      orangery: 'Golden Orangery',
      courtyard: 'Velvet Courtyard',
      botanical: 'Botanical Dusk'
    },
    melodies: ['Moon Waltz', 'January Stars', 'Naba’s Rose'],
    tracks: [
      { id: 'joy', title: 'Midnight Joy', tag: 'Made for you', latin: null },
      { id: 'kurdish', title: '', tag: '(Kurdish)', latin: 'Pûş û Pelaş' },
      { id: 'english', title: '', tag: '(English)', latin: 'Sweater Weather' },
      { id: 'ambient', title: 'Warm Nocturne', tag: 'Calm', latin: null }
    ],
    musicUI: {
      heading: 'Music & Songs',
      prev: 'Prev',
      next: 'Next',
      play: 'Play',
      pause: 'Pause',
      nowPlaying: 'Now playing',
      openAria: 'Open music playlist'
    },
    lotusNotes: [
      {
        badge: 'First Lotus • 1 of 3',
        title: 'The warmth you bring',
        body: 'In the rush of ordinary days, some people quietly steady the heart just by being there, like a clear midnight sky. You are that rare kind, Naba; your presence leaves warmth wherever you go.'
      },
      {
        badge: 'Second Lotus • 2 of 3',
        title: 'Grace and roots',
        body: 'Your gentleness and Kurdish roots belong only to you — a calm balance of kindness and quiet dignity, like a lotus floating effortlessly under the moon.'
      },
      {
        badge: 'Third Lotus • 3 of 3',
        title: 'A wish for your heart on 1/1',
        body: 'As 2027 begins, I wish you an unhurried, peaceful heart, days as sincere and gentle as your kindness, and steady joy in every step ahead.'
      }
    ],
    mainLetter: {
      title: 'A 1/1 Letter for Naba',
      subtitle: 'Sealed in golden wax',
      body: [
        'Happy Birthday, Naba,',
        'Wishing you a wonderful year ahead,',
        'May you always be with us, smiling gently,',
        'And living the most beautiful moments of your life.',
        'Happy birthday and a long, peaceful life,',
        'I wish you a year as lovely and bright as you are.',
        '',
        'This quiet evening was crafted to remind you how deeply your presence matters. Take your time in every corner, switch between the songs whenever you like, and spoil the little cat.'
      ].join('\n')
    },
    jarBadge: 'Firefly Jar',
    jarTitle: 'A Warm Note',
    jarNotes: [
      'May this year bring days as warm as your kind heart.',
      'Your smile turns quiet evenings into memories worth keeping.',
      'Every 1/1, you are the loveliest reason to celebrate.',
      'Your calm presence and lovely voice are a gift to everyone around you.',
      'You deserve peace of mind, gentle care, and happy surprises.',
      'May your new year hold sincere laughter, rest, and wishes kept.',
      'Rare in grace and kindness — Happy Birthday, Naba.',
      'However quiet the night grows, your heart stays the warmest light here.'
    ],
    balloonLabel: 'Balloon Note',
    balloonNotes: [
      'Your smile turns quiet evenings into memories worth keeping.',
      'Your laugh lifts the weight of long days.',
      'You deserve to have the smallest details celebrated too.',
      'Your calm presence lingers softly in memory.',
      'On 1/1/2027, your brightest chapter begins.',
      'You deserve a gentle evening as clear as your heart.'
    ],
    meteorLabel: '1/1 Shooting Star',
    shootingStarWishes: [
      'This shooting star rose to carry your wish across the 1/1 sky.',
      'Every passing spark agrees you deserve lasting peace.',
      'Wish for something like your heart — pure, calm, and full of good.',
      'In this quiet moment, a sincere prayer for steady joy went up for you.',
      'Go ahead and smile; some wishes begin in a tiny moment like this.',
      'May the new year be wider than your dreams and kinder than you expect.'
    ],
    butterflyLabel: 'Butterfly',
    butterflyWhispers: [
      'The butterfly spun happily — whispering Happy Birthday.',
      'Wherever your kindness rests, light and butterflies follow.',
      'A small fluttering spark of joy just for you, Naba.',
      'Circling softly like fond memories under the moon.'
    ],
    catName: 'The Cat',
    catPillPrefix: 'Cat • ',
    catMoodLabels: {
      curious: 'Curious',
      affectionate: 'Affectionate',
      playful: 'Playful',
      awed: 'Amazed',
      cozy: 'Cozy',
      joyful: 'Joyful'
    },
    catMoodLines: {
      welcome: [
        'Meow… I waited by the garden gate. Let us discover tonight’s secrets together.',
        'Come closer whenever you are ready — we can play, chase butterflies, or visit the pond.'
      ],
      pet: [
        'Soft purring… I feel so calm whenever you pet me.',
        'Gentle meow! I will stay beside you all through this lovely night.',
        'Little hearts float up because you spoiled me — sweetest friend.'
      ],
      play: [
        'The star orb! I will catch it before it hides in the tulips.',
        'Best game tonight — toss it again?',
        'Quick pounce and caught it! Playing with you is pure joy, Naba.'
      ],
      treat: [
        'A 1/1 midnight treat! Best moment of the evening — thank you.',
        'Happy meow! You just won even more affection.'
      ],
      letterReaction: [
        'I can feel the warmth of those words — you deserve every single line.',
        'Such a tender letter… I will keep watch over it for you.'
      ],
      pondReaction: [
        'The koi gathered three lotus notes for you — do not leave any unopened.',
        'The water holds the moon so calmly… each lotus reveals a new secret.'
      ],
      sanctuaryReaction: [
        'So peaceful here among the tulips and roses… I will nap right beside you under the meteors.',
        'The moon, stars, and birds are all calm with us tonight — take a slow breath.'
      ],
      meteorReaction: [
        'Oh! Did you catch that shooting star? Close your eyes and make a sweet wish.',
        'A meteor streaked right above us — I sent my wish for your happiness with it.'
      ]
    },
    defaultWish: 'A quiet wish for a gentle year ahead, Naba',
    secrets: [
      {
        id: 'lotus',
        title: 'Moonlit Pond Secret',
        animal: 'cat',
        animalLabel: 'Cat & Koi',
        hint: 'Follow me to the pond — three lotus blossoms hold three different notes for you.',
        note: 'In the rush of ordinary days, you quietly steady the heart just by being there, Naba.',
        vistaIndex: 1,
        guideAnchor: [-1.85, 0.0, 8.55]
      },
      {
        id: 'envelope',
        title: 'The Wax-Sealed Letter',
        animal: 'cat',
        animalLabel: 'The Cat',
        hint: 'On the left side of the table sits a velvet envelope sealed in gold wax with your first letter.',
        note: '',
        vistaIndex: 2,
        guideAnchor: [-0.92, 0.24, 1.85]
      },
      {
        id: 'jar',
        title: 'Firefly Jar Notes',
        animal: 'butterfly',
        animalLabel: 'Butterfly',
        hint: 'The firefly jar and balloons hide warm lines — tap the jar to set the lights swirling.',
        note: 'May this year bring days as warm as your kind heart.',
        vistaIndex: 2,
        guideAnchor: [0.66, 1.52, 0.32]
      },
      {
        id: 'musicbox',
        title: 'Lunar Music Box',
        animal: 'cat',
        animalLabel: 'The Cat',
        hint: 'Open the velvet gift box on the right side of the table — a crystal music box waits inside.',
        note: 'You deserve peace of mind, gentle care, and happy surprises.',
        vistaIndex: 2,
        guideAnchor: [1.02, 1.48, -0.24]
      },
      {
        id: 'candles',
        title: 'Cake & Candle Wish',
        animal: 'cat',
        animalLabel: 'The Cat',
        hint: 'Step near the cake as the room dims — make a wish, blow out all five candles, and cut the first slice.',
        note: 'The candles faded and the room warmed back up. Tap “Cut the cake” then look to the sky.',
        vistaIndex: 3,
        guideAnchor: [-0.62, 0.24, 0.85]
      },
      {
        id: 'starmap',
        title: '1/1/2027 Sky Atlas',
        animal: 'bird',
        animalLabel: 'Moon Bird',
        hint: 'Open the star-map book on the side console to watch 1/1 constellations draw across the sky.',
        note: 'At midnight on 1/1/2027, Orion, Pleiades, and Sirius gathered above Iraq’s sky to celebrate you.',
        vistaIndex: 4,
        guideAnchor: [1.95, 0.24, -2.35]
      }
    ],
    sky: {
      orion: 'Orion',
      pleiades: 'Pleiades',
      sirius: 'Sirius',
      cassiopeia: 'Cassiopeia',
      ursaMajor: 'Ursa Major',
      dateCap: 'Iraq Sky — 1/1/2027'
    },
    plaque: {
      title: 'For Naba',
      date: '1 / 1 / 2027'
    },
    keepsake: {
      btnLabel: 'Keepsake Card',
      savedToast: 'Keepsake card saved',
      dateSeal: '1 / 1 / 2027',
      name: 'Naba',
      heading: 'A Keepsake from Your Birthday Night',
      blessing: 'Wishing you a year as gentle as your heart — calm, warm, and bright with wishes kept.',
      wishLabel: 'Your wish to the sky',
      footer: '6 secrets of the moon and tulips'
    },
    ui: {
      micBtn: 'Blow into mic',
      micListening: 'Blow gently toward your mic…',
      tapBlowBtn: 'Tap to blow out',
      cutCakeBtn: 'Cut the cake',
      recutCakeBtn: 'Replay cut',
      cutFireworksBtn: 'Fireworks',
      relightBtn: 'Relight',
      launchFireworksBtn: 'Launch fireworks',
      openWishBtn: 'Write a wish',
      catPetBtn: 'Pet',
      catPlayBtn: 'Play',
      catTreatBtn: 'Treat',
      catGuideBtn: 'Guide me',
      heartReactBtn: 'I love these words',
      heartReactDone: 'Kept in the heart',
      sanctuaryMeteorBtn: 'Wish on a star',
      sanctuaryTitle: 'Moonlit Lounge',
      openGiftQuickBtn: 'Gift box',
      openLetterQuickBtn: 'Sealed letter',
      musicBoxLabel: 'Music Box',
      switchMelodyBtn: 'Switch melody',
      closeGiftBtn: 'Close box',
      openStarMapBtn: 'Open 1/1 star map',
      replayStarMapBtn: 'Replay star map',
      micDenied: 'Microphone unavailable — you can tap to blow out the candles.',
      wishHeading: 'Write your wish for 1/1',
      wishPlaceholder: 'Write your wish for tonight…',
      carrierLantern: 'Sky lantern',
      carrierCrane: 'Paper crane',
      launchBtn: 'Send skyward',
      closeBtn: 'Close',
      journalTitle: 'Secrets of 1/1',
      journalOpened: 'Found',
      journalAllDone: 'You found all six secrets! Launch the fireworks or save your keepsake card.',
      pondWhisper: 'The koi drift closer — three lotus blossoms hold three different notes.',
      koiLabel: 'Koi Fish',
      lotusAllFound: 'You read all three lotus notes — what a tender moment.',
      sanctuaryWhisper: 'A quiet lounge among tulips and roses under the moon — listen for nightingales and tap passing meteors.',
      birdLabel: 'Moon Bird',
      birdWishHint: 'Launch fireworks, write a wish, or rest in the Moonlit Lounge.',
      cakeCutWhisper: 'The first slice is yours, Naba — ready for fireworks spelling your name?',
      fireworksLabel: '1/1 Night Sky',
      fireworksWhisper: 'Take your time watching the sky — tonight bears your name.',
      starMapRising: 'The atlas dissolves into stardust, drawing 1/1 constellations step by step…',
      wishLaunchedLantern: 'Your wish lantern drifted up toward the moon.',
      wishLaunchedCrane: 'A glowing paper crane carried your wish above the garden.',
      melodyChangedPrefix: 'Now playing: ',
      allFoundCelebration: 'All six secrets of 1/1 discovered! Watch the fireworks or save your keepsake card.'
    },
    a11y: {
      canvasAria: 'Midnight 1/1 3D World',
      moodsAria: 'Atmosphere moods',
      journalAria: 'Secrets of 1/1',
      langAria: 'Change language',
      audioAria: 'Mute or unmute sound',
      zoomAria: 'Zoom controls',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetView: 'Reset view',
      overview: 'Overview',
      catBarAria: 'Cat companion',
      carrierAria: 'Wish carrier',
      stationsAria: 'Stations',
      reloadAria: 'Reload page'
    }
  }
};

export function getLocale(lang = 'ar') {
  return LOCALE_DATA[lang] || LOCALE_DATA.ar;
}

// Backward-compatible Arabic default exports
export const WELCOME_COPY = LOCALE_DATA.ar.welcome;
export const STATION_NAMES = LOCALE_DATA.ar.stations;
export const MELODY_NAMES = LOCALE_DATA.ar.melodies;
export const LOTUS_NOTES = LOCALE_DATA.ar.lotusNotes;
export const MAIN_LETTER = LOCALE_DATA.ar.mainLetter;
export const JAR_NOTES = LOCALE_DATA.ar.jarNotes;
export const BALLOON_NOTES = LOCALE_DATA.ar.balloonNotes;
export const BALLOON_NOTE = BALLOON_NOTES[0];
export const SHOOTING_STAR_WISHES = LOCALE_DATA.ar.shootingStarWishes;
export const BUTTERFLY_WHISPERS = LOCALE_DATA.ar.butterflyWhispers;
export const CAT_MOOD_LABELS = LOCALE_DATA.ar.catMoodLabels;
export const CAT_MOOD_LINES = LOCALE_DATA.ar.catMoodLines;
export const DEFAULT_WISH = LOCALE_DATA.ar.defaultWish;
export const TREASURE_SECRETS = LOCALE_DATA.ar.secrets;
export const UI_TEXT = LOCALE_DATA.ar.ui;
