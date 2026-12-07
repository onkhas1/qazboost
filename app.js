const MIN_ORDER_KZT = 1000;

const CURRENCIES = {
  KZT: { symbol: '₸', rateFromKzt: 1, decimals: 0 },
  RUB: { symbol: '₽', rateFromKzt: 1 / 5.5, decimals: 0 },
  USD: { symbol: '$', rateFromKzt: 1 / 500, decimals: 2 }
};

// Все базовые цены указаны в тенге (₸) за 1 000 единиц
const CATALOG = {
  telegram: {
    label: 'Telegram',
    placeholder: 'https://t.me/your_channel',
    services: [
      {
        id: 'tg_subs',
        name: { ru: 'Подписчики в канал', kz: 'Арнаға жазылушылар' },
        step: 50,
        maxQty: 25000,
        bots: { pricePer1000: 650, speed: { ru: '2–5 мин', kz: '2–5 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 1500, speed: { ru: '10–15 мин', kz: '10–15 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'tg_react',
        name: { ru: 'Реакции на пост', kz: 'Постқа реакциялар' },
        step: 50,
        maxQty: 30000,
        bots: { pricePer1000: 450, speed: { ru: '1–3 мин', kz: '1–3 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 1100, speed: { ru: '5–10 мин', kz: '5–10 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'tg_views',
        name: { ru: 'Просмотры постов', kz: 'Пост қаралымдары' },
        step: 100,
        maxQty: 50000,
        bots: { pricePer1000: 250, speed: { ru: '1–2 мин', kz: '1–2 мин' }, guarantee: { ru: 'Без списаний', kz: 'Азаймайды' } },
        live: { pricePer1000: 600, speed: { ru: '5–10 мин', kz: '5–10 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      }
    ]
  },
  instagram: {
    label: 'Instagram',
    placeholder: 'https://instagram.com/your_profile',
    services: [
      {
        id: 'ig_subs',
        name: { ru: 'Подписчики', kz: 'Жазылушылар' },
        step: 50,
        maxQty: 25000,
        bots: { pricePer1000: 800, speed: { ru: '3–5 мин', kz: '3–5 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 2250, speed: { ru: '10–20 мин', kz: '10–20 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'ig_likes',
        name: { ru: 'Лайки на фото', kz: 'Фотоға лайктар' },
        step: 50,
        maxQty: 30000,
        bots: { pricePer1000: 450, speed: { ru: '1–3 мин', kz: '1–3 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 1200, speed: { ru: '5–10 мин', kz: '5–10 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'ig_reels',
        name: { ru: 'Просмотры Reels', kz: 'Reels қаралымдары' },
        step: 100,
        maxQty: 50000,
        bots: { pricePer1000: 350, speed: { ru: '1–3 мин', kz: '1–3 мин' }, guarantee: { ru: 'Без списаний', kz: 'Азаймайды' } },
        live: { pricePer1000: 900, speed: { ru: '5–10 мин', kz: '5–10 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      }
    ]
  },
  youtube: {
    label: 'YouTube',
    placeholder: 'https://youtube.com/watch?v=...',
    services: [
      {
        id: 'yt_views',
        name: { ru: 'Просмотры видео / Shorts', kz: 'Видео / Shorts қаралымдары' },
        step: 100,
        maxQty: 50000,
        bots: { pricePer1000: 750, speed: { ru: '5–10 мин', kz: '5–10 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 1900, speed: { ru: '15–30 мин', kz: '15–30 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'yt_subs',
        name: { ru: 'Подписчики на канал', kz: 'Арнаға жазылушылар' },
        step: 50,
        maxQty: 15000,
        bots: { pricePer1000: 1900, speed: { ru: '10–20 мин', kz: '10–20 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 4200, speed: { ru: '20–40 мин', kz: '20–40 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'yt_likes',
        name: { ru: 'Лайки на видео', kz: 'Видеоға лайктар' },
        step: 50,
        maxQty: 25000,
        bots: { pricePer1000: 650, speed: { ru: '3–5 мин', kz: '3–5 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 1600, speed: { ru: '10–15 мин', kz: '10–15 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      }
    ]
  },
  tiktok: {
    label: 'TikTok',
    placeholder: 'https://tiktok.com/@username/video/...',
    services: [
      {
        id: 'tt_views',
        name: { ru: 'Просмотры видео', kz: 'Видео қаралымдары' },
        step: 100,
        maxQty: 100000,
        bots: { pricePer1000: 250, speed: { ru: '1–2 мин', kz: '1–2 мин' }, guarantee: { ru: 'Без списаний', kz: 'Азаймайды' } },
        live: { pricePer1000: 650, speed: { ru: '5–10 мин', kz: '5–10 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'tt_likes',
        name: { ru: 'Лайки на видео', kz: 'Видеоға лайктар' },
        step: 50,
        maxQty: 30000,
        bots: { pricePer1000: 450, speed: { ru: '2–4 мин', kz: '2–4 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 1150, speed: { ru: '5–12 мин', kz: '5–12 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      },
      {
        id: 'tt_subs',
        name: { ru: 'Подписчики в профиль', kz: 'Профильге жазылушылар' },
        step: 50,
        maxQty: 25000,
        bots: { pricePer1000: 950, speed: { ru: '5–10 мин', kz: '5–10 мин' }, guarantee: { ru: 'Без гарантии', kz: 'Кепілдіксіз' } },
        live: { pricePer1000: 2400, speed: { ru: '10–20 мин', kz: '10–20 мин' }, guarantee: { ru: '30 дней', kz: '30 күн' } }
      }
    ]
  }
};

const PACKAGES = [
  {
    platform: 'telegram',
    serviceId: 'tg_subs',
    quality: 'bots',
    qty: 1600,
    title: { ru: 'Подписчики Telegram', kz: 'Telegram жазылушылары' },
    desc: { ru: '1 600 подписчиков в канал', kz: 'Арнаға 1 600 жазылушы' }
  },
  {
    platform: 'telegram',
    serviceId: 'tg_react',
    quality: 'live',
    qty: 1500,
    title: { ru: 'Реакции в Telegram', kz: 'Telegram реакциялары' },
    desc: { ru: '1 500 живых реакций на посты', kz: 'Посттарға 1 500 шынайы реакция' }
  },
  {
    platform: 'instagram',
    serviceId: 'ig_subs',
    quality: 'bots',
    qty: 1500,
    title: { ru: 'Подписчики Instagram', kz: 'Instagram жазылушылары' },
    desc: { ru: '1 500 подписчиков в профиль', kz: 'Профильге 1 500 жазылушы' }
  },
  {
    platform: 'instagram',
    serviceId: 'ig_subs',
    quality: 'live',
    qty: 1000,
    title: { ru: 'Живые Instagram', kz: 'Шынайы Instagram' },
    desc: { ru: '1 000 живых с гарантией 30 дней', kz: '30 күн кепілдігі бар 1 000 шынайы' }
  },
  {
    platform: 'youtube',
    serviceId: 'yt_views',
    quality: 'bots',
    qty: 2000,
    title: { ru: 'Просмотры YouTube', kz: 'YouTube қаралымдары' },
    desc: { ru: '2 000 просмотров на ролик или Shorts', kz: 'Видео не Shorts-қа 2 000 қаралым' }
  },
  {
    platform: 'tiktok',
    serviceId: 'tt_views',
    quality: 'bots',
    qty: 4000,
    title: { ru: 'Просмотры TikTok', kz: 'TikTok қаралымдары' },
    desc: { ru: '4 000 просмотров на видео', kz: 'Видеоға 4 000 қаралым' }
  }
];

const FAQ_ITEMS = [
  {
    q: { ru: 'Почему заказ от 1 000 ₸?', kz: 'Неге тапсырыс 1 000 ₸ басталады?' },
    a: {
      ru: 'С таким порогом нет лишних комиссий на мелких переводах — заказ через Kaspi QR и карты KZ проходит без доплат.',
      kz: 'Мұндай шек шағын аударымдарда артық комиссиясыз Kaspi QR және ҚР карталары арқылы төлеуге мүмкіндік береді.'
    }
  },
  {
    q: { ru: 'Нужен ли пароль от аккаунта?', kz: 'Аккаунттың құпиясөзі керек пе?' },
    a: {
      ru: 'Нет, нужна только ссылка на канал, профиль или публикацию. Профиль должен быть открыт на время выполнения.',
      kz: 'Жоқ, тек арнаға, профильге немесе постқа сілтеме керек. Тапсырыс кезінде профиль ашық болуы тиіс.'
    }
  },
  {
    q: { ru: 'В чём разница между ботами и живыми?', kz: 'Боттар мен шынайы профильдердің айырмашылығы неде?' },
    a: {
      ru: 'Боты дешевле и приходят быстрее — их берут для цифры в счётчике. Живые аккаунты добавляются плавно и идут с докруткой 30 дней при списаниях.',
      kz: 'Боттар арзанырақ және тез келеді — сан жинауға қолайлы. Шынайы аккаунттар біртіндеп қосылады және 30 күн толтыру кепілдігімен беріледі.'
    }
  },
  {
    q: { ru: 'Какие способы оплаты доступны?', kz: 'Қандай төлем тәсілдері бар?' },
    a: {
      ru: 'Kaspi QR, Halyk Bank, Freedom Pay, карты Visa/Mastercard банков Казахстана и USDT TRC-20.',
      kz: 'Kaspi QR, Halyk Bank, Freedom Pay, Қазақстан банктерінің Visa/Mastercard карталары және USDT TRC-20.'
    }
  }
];

const I18N = {
  ru: {
    'doc.title': 'QazBoost — Накрутка в Telegram, Instagram, YouTube и TikTok от 1 000 ₸',
    'nav.calculator': 'Калькулятор',
    'nav.packages': 'Пакеты',
    'nav.comparison': 'Боты или живые',
    'nav.faq': 'FAQ',
    'hero.title': 'Подписчики, реакции и просмотры от\u00A01\u00A0000\u00A0₸',
    'hero.subtitle': 'Накрутка для Telegram, Instagram, YouTube и TikTok. Можно взять недорогих ботов для старта или живые профили с гарантией — пароль от аккаунта не нужен.',
    'hero.point1': 'Заказ от 1 000 ₸ на любую площадку',
    'hero.point2': 'Запуск за 3–5 минут после оплаты',
    'hero.point3': 'Работаем по ссылке, без входа в аккаунт',
    'hero.paymentsLabel': 'Оплата:',
    'calc.title': 'Быстрый заказ',
    'calc.serviceLabel': 'Услуга',
    'calc.qualityLabel': 'Тариф',
    'calc.botsTitle': 'Боты',
    'calc.botsDesc': 'Быстро и недорого',
    'calc.liveTitle': 'Живые',
    'calc.liveDesc': 'Медленнее, с докруткой 30 дней',
    'calc.speedLabel': 'Старт:',
    'calc.guaranteeLabel': 'Гарантия:',
    'calc.minQtyLabel': 'Мин. объём:',
    'calc.qtyLabel': 'Количество',
    'calc.linkLabel': 'Ссылка на канал, профиль или пост',
    'calc.totalLabel': 'К оплате',
    'calc.orderBtn': 'Оформить заказ',
    'packages.title': 'Готовые пакеты от 1 000 ₸',
    'packages.subtitle': 'Нажмите на пакет, и он сразу подставится в калькулятор.',
    'comparison.title': 'Боты или живые профили',
    'comparison.subtitle': 'В чём разница и когда что брать.',
    'comparison.botsTag': 'Боты',
    'comparison.botsTitle': 'Быстро набрать цифру',
    'comparison.botsLead': 'Дешевле и быстрее всего. Берут для новых каналов и постов, чтобы убрать пустой счётчик.',
    'comparison.liveTag': 'Живые',
    'comparison.liveTitle': 'Под рекламу и живой профиль',
    'comparison.liveLead': 'Аккаунты с аватарками и историей. Приходят плавно, без резких скачков, с гарантией от списаний.',
    'comparison.specSpeed': 'Запуск',
    'comparison.specDrop': 'Списания',
    'comparison.specGuarantee': 'Гарантия',
    'comparison.specPrice': 'Цена',
    'comparison.botsSpeedVal': '1–5 минут',
    'comparison.botsDropVal': 'До 10–15%',
    'comparison.botsGuaranteeVal': 'Без докрутки',
    'comparison.liveSpeedVal': '5–15 минут, плавный темп',
    'comparison.liveDropVal': 'До 2–3%',
    'comparison.liveGuaranteeVal': 'Докрутка 30 дней',
    'steps.title': 'Как это работает',
    'steps.s1Title': 'Выберите услугу и объём',
    'steps.s1Desc': 'Укажите площадку, тариф и количество от минимального чека 1 000 ₸.',
    'steps.s2Title': 'Вставьте ссылку',
    'steps.s2Desc': 'Нужен только адрес канала, поста или видео. Профиль должен быть открыт.',
    'steps.s3Title': 'Оплатите заказ',
    'steps.s3Desc': 'Kaspi QR, Halyk, карта KZ или USDT. Выполнение запускается за 3–5 минут.',
    'faq.title': 'Частые вопросы',
    'footer.note': 'Накрутка в Telegram, Instagram, YouTube и TikTok. Заказ от 1 000 ₸.',
    'modal.title': 'Подтверждение заказа',
    'modal.payMethodLabel': 'Способ оплаты',
    'modal.contactLabel': 'Контакт для статуса заказа (необязательно)',
    'modal.demoNote': 'После создания заявки появится номер заказа — его можно сразу скопировать.',
    'modal.confirmBtn': 'Создать заявку',
    'modal.successTitle': 'Заявка сформирована',
    'modal.copyBtn': 'Скопировать заявку',
    'modal.doneBtn': 'Готово'
  },
  kz: {
    'doc.title': 'QazBoost — Telegram, Instagram, YouTube және TikTok ілгерілету 1 000 ₸ бастап',
    'nav.calculator': 'Калькулятор',
    'nav.packages': 'Пакеттер',
    'nav.comparison': 'Боттар мен шынайы',
    'nav.faq': 'Сұрақтар',
    'hero.title': 'Жазылушылар, реакциялар және қаралымдар 1\u00A0000\u00A0₸ бастап',
    'hero.subtitle': 'Telegram, Instagram, YouTube және TikTok үшін накрутка. Бастауға арзан боттарды немесе кепілдігі бар шынайы профильдерді таңдаңыз — құпиясөз қажет емес.',
    'hero.point1': 'Кез келген желіге 1 000 ₸ бастап тапсырыс',
    'hero.point2': 'Төлемнен кейін 3–5 минутта іске қосылады',
    'hero.point3': 'Аккаунтқа кірмей, тек сілтеме бойынша жұмыс',
    'hero.paymentsLabel': 'Төлем:',
    'calc.title': 'Жылдам тапсырыс',
    'calc.serviceLabel': 'Қызмет',
    'calc.qualityLabel': 'Тариф',
    'calc.botsTitle': 'Боттар',
    'calc.botsDesc': 'Жылдам әрі арзан',
    'calc.liveTitle': 'Шынайы',
    'calc.liveDesc': 'Баяуырақ, 30 күн кепілдікпен',
    'calc.speedLabel': 'Басталуы:',
    'calc.guaranteeLabel': 'Кепілдік:',
    'calc.minQtyLabel': 'Мин. көлем:',
    'calc.qtyLabel': 'Саны',
    'calc.linkLabel': 'Арнаға, профильге немесе постқа сілтеме',
    'calc.totalLabel': 'Төлем сомасы',
    'calc.orderBtn': 'Тапсырыс беру',
    'packages.title': '1 000 ₸ басталатын пакеттер',
    'packages.subtitle': 'Пакетті бассаңыз, калькуляторға бірден қойылады.',
    'comparison.title': 'Боттар немесе шынайы профильдер',
    'comparison.subtitle': 'Айырмашылығы неде және қайсысын таңдау керек.',
    'comparison.botsTag': 'Боттар',
    'comparison.botsTitle': 'Санды жылдам жинау',
    'comparison.botsLead': 'Ең арзан әрі жылдам нұсқа. Жаңа арналар мен посттардағы бос есептегішті толтыруға қолайлы.',
    'comparison.liveTag': 'Шынайы',
    'comparison.liveTitle': 'Жарнама мен негізгі профильге',
    'comparison.liveLead': 'Аватары мен тарихы бар аккаунттар. Кенет секіріссіз, бірқалыпты қосылады және азаюдан кепілдігі бар.',
    'comparison.specSpeed': 'Іске қосу',
    'comparison.specDrop': 'Азаюы',
    'comparison.specGuarantee': 'Кепілдік',
    'comparison.specPrice': 'Бағасы',
    'comparison.botsSpeedVal': '1–5 минут',
    'comparison.botsDropVal': '10–15% дейін',
    'comparison.botsGuaranteeVal': 'Толтырусыз',
    'comparison.liveSpeedVal': '5–15 минут, бірқалыпты',
    'comparison.liveDropVal': '2–3% дейін',
    'comparison.liveGuaranteeVal': '30 күн толтыру',
    'steps.title': 'Қалай жұмыс істейді',
    'steps.s1Title': 'Қызмет пен көлемді таңдаңыз',
    'steps.s1Desc': 'Желіні, тарифті және ең төменгі 1 000 ₸ чегіне сай санды көрсетіңіз.',
    'steps.s2Title': 'Сілтемені қойыңыз',
    'steps.s2Desc': 'Тек арна, пост немесе видео сілтемесі керек. Профиль ашық болуы тиіс.',
    'steps.s3Title': 'Тапсырысты төлеңіз',
    'steps.s3Desc': 'Kaspi QR, Halyk, ҚР картасы немесе USDT. Орындалуы 3–5 минутта басталады.',
    'faq.title': 'Жиі қойылатын сұрақтар',
    'footer.note': 'Telegram, Instagram, YouTube және TikTok үшін накрутка. 1 000 ₸ бастап.',
    'modal.title': 'Тапсырысты растау',
    'modal.payMethodLabel': 'Төлем тәсілі',
    'modal.contactLabel': 'Тапсырыс күйін хабарлау үшін байланыс (міндетті емес)',
    'modal.demoNote': 'Өтінім жасалған соң тапсырыс нөмірі шығады — оны бірден көшіріп алуға болады.',
    'modal.confirmBtn': 'Өтінім жасау',
    'modal.successTitle': 'Өтінім рәсімделді',
    'modal.copyBtn': 'Өтінімді көшіру',
    'modal.doneBtn': 'Дайын'
  }
};

const state = {
  lang: 'ru',
  currency: 'KZT',
  platform: 'telegram',
  serviceId: 'tg_subs',
  quality: 'bots',
  qty: 1600,
  link: '',
  payMethod: 'Kaspi QR',
  lastOrderText: ''
};

// DOM refs
const els = {
  langBtns: document.querySelectorAll('#lang-switcher .seg-btn'),
  currencyBtns: document.querySelectorAll('#currency-switcher .seg-btn'),
  platformTabs: document.querySelectorAll('.platform-tab'),
  servicePills: document.getElementById('service-pills'),
  qualityOptions: document.querySelectorAll('.quality-option'),
  rateBots: document.getElementById('rate-bots'),
  rateLive: document.getElementById('rate-live'),
  metaSpeed: document.getElementById('meta-speed'),
  metaGuarantee: document.getElementById('meta-guarantee'),
  metaMinQty: document.getElementById('meta-min-qty'),
  unitPriceHint: document.getElementById('unit-price-hint'),
  qtyInput: document.getElementById('qty-input'),
  qtyRange: document.getElementById('qty-range'),
  qtyPresets: document.getElementById('qty-presets'),
  minAlert: document.getElementById('min-alert'),
  minAlertText: document.getElementById('min-alert-text'),
  minFixBtn: document.getElementById('min-fix-btn'),
  minCheckPill: document.getElementById('min-check-pill'),
  targetLink: document.getElementById('target-link'),
  linkError: document.getElementById('link-error'),
  totalMain: document.getElementById('total-main'),
  totalSub: document.getElementById('total-sub'),
  openOrderBtn: document.getElementById('open-order-btn'),
  calcCard: document.getElementById('calc-card'),
  packagesGrid: document.getElementById('packages-grid'),
  cmpBotsPrice: document.getElementById('cmp-bots-price'),
  cmpLivePrice: document.getElementById('cmp-live-price'),
  faqList: document.getElementById('faq-list'),
  modal: document.getElementById('order-modal'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  modalFormView: document.getElementById('modal-form-view'),
  modalSuccessView: document.getElementById('modal-success-view'),
  orderSummary: document.getElementById('order-summary'),
  payMethodBtns: document.querySelectorAll('.pay-method-btn'),
  contactInput: document.getElementById('contact-input'),
  confirmOrderBtn: document.getElementById('confirm-order-btn'),
  successOrderId: document.getElementById('success-order-id'),
  successSummary: document.getElementById('success-summary'),
  copyOrderBtn: document.getElementById('copy-order-btn'),
  doneModalBtn: document.getElementById('done-modal-btn')
};

function getCurrentPlatform() {
  return CATALOG[state.platform];
}

function getCurrentService() {
  const plat = getCurrentPlatform();
  return plat.services.find((s) => s.id === state.serviceId) || plat.services[0];
}

function getMinQty(service, quality) {
  const rate = service[quality].pricePer1000;
  const rawMin = (MIN_ORDER_KZT / rate) * 1000;
  return Math.ceil(rawMin / service.step) * service.step;
}

function calcKztPrice(service, quality, qty) {
  return Math.round((qty / 1000) * service[quality].pricePer1000);
}

function formatMoney(kztAmount, currencyCode = state.currency) {
  const cfg = CURRENCIES[currencyCode];
  const converted = kztAmount * cfg.rateFromKzt;
  const formatted = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals
  }).format(cfg.decimals === 0 ? Math.round(converted) : converted);

  return currencyCode === 'USD' ? `$${formatted}` : `${formatted}\u00A0${cfg.symbol}`;
}

function formatNumber(num) {
  return new Intl.NumberFormat('ru-RU').format(num);
}

function applyTranslations() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === 'kz' ? 'kk' : 'ru';
  if (dict['doc.title']) {
    document.title = dict['doc.title'];
  }

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) {
      node.textContent = dict[key];
    }
  });

  els.minCheckPill.textContent =
    state.lang === 'kz'
      ? `${formatMoney(MIN_ORDER_KZT)} бастап`
      : `от ${formatMoney(MIN_ORDER_KZT)}`;

  const prefix = state.lang === 'kz' ? 'бастап' : 'от';
  const unitSuffix = state.lang === 'kz' ? 'дана' : 'шт.';
  els.cmpBotsPrice.textContent =
    state.lang === 'kz'
      ? `${formatMoney(450)} / 1 000 ${unitSuffix} ${prefix}`
      : `${prefix} ${formatMoney(450)} / 1 000 ${unitSuffix}`;
  els.cmpLivePrice.textContent =
    state.lang === 'kz'
      ? `${formatMoney(1100)} / 1 000 ${unitSuffix} ${prefix}`
      : `${prefix} ${formatMoney(1100)} / 1 000 ${unitSuffix}`;
}

function renderServices() {
  const plat = getCurrentPlatform();
  els.servicePills.innerHTML = '';

  plat.services.forEach((srv) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `service-pill${srv.id === state.serviceId ? ' is-active' : ''}`;
    btn.textContent = srv.name[state.lang];
    btn.addEventListener('click', () => {
      state.serviceId = srv.id;
      const minQ = getMinQty(srv, state.quality);
      state.qty = minQ;
      updateAll();
    });
    els.servicePills.appendChild(btn);
  });

  els.targetLink.placeholder = plat.placeholder;
}

function renderPresets(service, minQty) {
  const candidates = [
    minQty,
    Math.max(minQty + service.step * 2, Math.round((minQty * 2) / service.step) * service.step),
    Math.max(minQty + service.step * 5, Math.round((minQty * 5) / service.step) * service.step),
    Math.min(service.maxQty, Math.max(minQty * 10, 10000))
  ];
  const unique = [...new Set(candidates)];
  els.qtyPresets.innerHTML = '';

  unique.forEach((val) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `preset-btn tabular${state.qty === val ? ' is-active' : ''}`;
    btn.textContent = formatNumber(val);
    btn.addEventListener('click', () => {
      state.qty = val;
      updateCalculatorUI();
    });
    els.qtyPresets.appendChild(btn);
  });
}

function updateCalculatorUI() {
  const service = getCurrentService();
  const tier = service[state.quality];
  const minQty = getMinQty(service, state.quality);
  const kztTotal = calcKztPrice(service, state.quality, state.qty);
  const isBelowMin = kztTotal < MIN_ORDER_KZT || state.qty <= 0;

  // Quality rates
  els.rateBots.textContent = `${formatMoney(service.bots.pricePer1000)} / 1k`;
  els.rateLive.textContent = `${formatMoney(service.live.pricePer1000)} / 1k`;

  els.qualityOptions.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.quality === state.quality);
  });

  // Meta bar
  els.metaSpeed.textContent = tier.speed[state.lang];
  els.metaGuarantee.textContent = tier.guarantee[state.lang];
  const unitWord = state.lang === 'kz' ? 'дана' : 'шт.';
  els.metaMinQty.textContent = `${formatNumber(minQty)} ${unitWord}`;
  els.unitPriceHint.textContent = `${formatMoney(tier.pricePer1000)} / 1 000 ${unitWord}`;

  // Inputs
  const rangeMin = Math.max(
    service.step,
    Math.floor(minQty / 2 / service.step) * service.step
  );
  els.qtyInput.step = service.step;
  els.qtyInput.value = state.qty;
  els.qtyRange.min = rangeMin;
  els.qtyRange.max = service.maxQty;
  els.qtyRange.step = service.step;
  els.qtyRange.value = Math.min(state.qty, service.maxQty);

  renderPresets(service, minQty);

  // Min order alert
  if (isBelowMin) {
    els.minAlert.hidden = false;
    els.minAlertText.textContent =
      state.lang === 'kz'
        ? `Ең төменгі чек — 1 000 ₸. Қазір: ${formatMoney(kztTotal, 'KZT')}.`
        : `Минимальный заказ — 1 000 ₸. Сейчас: ${formatMoney(kztTotal, 'KZT')}.`;
    els.minFixBtn.textContent =
      state.lang === 'kz'
        ? `Минимум қою (${formatNumber(minQty)})`
        : `Поставить минимум (${formatNumber(minQty)})`;
  } else {
    els.minAlert.hidden = true;
  }

  // Total display
  els.totalMain.textContent = formatMoney(kztTotal);
  if (state.currency !== 'KZT') {
    els.totalSub.hidden = false;
    els.totalSub.textContent = `≈ ${formatMoney(kztTotal, 'KZT')}`;
  } else {
    els.totalSub.hidden = true;
  }

  els.openOrderBtn.disabled = isBelowMin;
}

function renderPackages() {
  els.packagesGrid.innerHTML = '';

  PACKAGES.forEach((pkg) => {
    const plat = CATALOG[pkg.platform];
    const srv = plat.services.find((s) => s.id === pkg.serviceId);
    const kztPrice = calcKztPrice(srv, pkg.quality, pkg.qty);
    const qualityLabel =
      pkg.quality === 'live'
        ? state.lang === 'kz'
          ? 'Шынайы · 30 күн кепілдік'
          : 'Живые · гарантия 30 дн.'
        : state.lang === 'kz'
          ? 'Боттар · Эконом'
          : 'Боты · Эконом';

    const card = document.createElement('article');
    card.className = `pkg-card${pkg.quality === 'live' ? ' is-live-card' : ''}`;
    card.innerHTML = `
      <div>
        <div class="pkg-top">
          <span class="pkg-platform">${plat.label}</span>
          <span class="pkg-quality${pkg.quality === 'live' ? ' is-live' : ''}">${qualityLabel}</span>
        </div>
        <h3>${pkg.title[state.lang]}</h3>
        <p class="pkg-desc">${pkg.desc[state.lang]}</p>
      </div>
      <div class="pkg-bottom">
        <span class="pkg-price tabular">${formatMoney(kztPrice)}</span>
        <button type="button" class="pkg-btn">${state.lang === 'kz' ? 'Таңдау' : 'Выбрать'}</button>
      </div>
    `;

    card.querySelector('.pkg-btn').addEventListener('click', () => {
      state.platform = pkg.platform;
      state.serviceId = pkg.serviceId;
      state.quality = pkg.quality;
      state.qty = pkg.qty;
      updateAll();
      els.calcCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      els.calcCard.classList.add('is-highlighted');
      setTimeout(() => els.calcCard.classList.remove('is-highlighted'), 1200);
    });

    els.packagesGrid.appendChild(card);
  });
}

function renderFaq() {
  els.faqList.innerHTML = '';

  FAQ_ITEMS.forEach((item, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = `faq-item${index === 0 ? ' is-open' : ''}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'faq-trigger';
    btn.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');
    btn.innerHTML = `
      <span>${item.q[state.lang]}</span>
      <svg class="faq-chevron" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `;

    const ans = document.createElement('div');
    ans.className = 'faq-answer';
    ans.textContent = item.a[state.lang];
    if (index !== 0) ans.hidden = true;

    btn.addEventListener('click', () => {
      const willOpen = ans.hidden;
      ans.hidden = !willOpen;
      wrapper.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    wrapper.appendChild(btn);
    wrapper.appendChild(ans);
    els.faqList.appendChild(wrapper);
  });
}

function buildSummaryHtml(order) {
  const labels =
    state.lang === 'kz'
      ? { plat: 'Желі', srv: 'Қызмет', qual: 'Сапа', qty: 'Саны', link: 'Сілтеме', sum: 'Сома' }
      : { plat: 'Платформа', srv: 'Услуга', qual: 'Формат', qty: 'Количество', link: 'Ссылка', sum: 'Итого' };

  const sumText =
    state.currency === 'KZT'
      ? formatMoney(order.kztTotal, 'KZT')
      : `${formatMoney(order.kztTotal)} (${formatMoney(order.kztTotal, 'KZT')})`;

  return `
    <div class="summary-row"><span>${labels.plat}</span><strong>${order.platform}</strong></div>
    <div class="summary-row"><span>${labels.srv}</span><strong>${order.serviceName}</strong></div>
    <div class="summary-row"><span>${labels.qual}</span><strong>${order.qualityLabel}</strong></div>
    <div class="summary-row"><span>${labels.qty}</span><strong class="tabular">${formatNumber(order.qty)}</strong></div>
    <div class="summary-row"><span>${labels.link}</span><span class="summary-link">${escapeHtml(order.link)}</span></div>
    <div class="summary-row"><span>${labels.sum}</span><strong class="tabular">${sumText}</strong></div>
  `;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function getOrderSnapshot() {
  const plat = getCurrentPlatform();
  const srv = getCurrentService();
  const kztTotal = calcKztPrice(srv, state.quality, state.qty);
  const qualityLabel =
    state.quality === 'live'
      ? state.lang === 'kz'
        ? 'Шынайы (Органика)'
        : 'Живые (Органика)'
      : state.lang === 'kz'
        ? 'Боттар (Эконом)'
        : 'Боты (Эконом)';

  return {
    platform: plat.label,
    serviceName: srv.name[state.lang],
    qualityLabel,
    qty: state.qty,
    link: state.link.trim(),
    kztTotal
  };
}

function openModal() {
  const rawLink = els.targetLink.value.trim();
  if (rawLink.length < 3) {
    els.linkError.hidden = false;
    els.linkError.textContent =
      state.lang === 'kz'
        ? 'Арнаға, профильге немесе постқа сілтеме енгізіңіз'
        : 'Укажите ссылку или @username канала, профиля или поста';
    els.targetLink.focus();
    return;
  }

  els.linkError.hidden = true;
  state.link = rawLink;

  const order = getOrderSnapshot();
  els.orderSummary.innerHTML = buildSummaryHtml(order);
  els.modalFormView.hidden = false;
  els.modalSuccessView.hidden = true;
  els.modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  els.modal.hidden = true;
  document.body.style.overflow = '';
}

function updateAll() {
  els.platformTabs.forEach((tab) => {
    const active = tab.dataset.platform === state.platform;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  applyTranslations();
  renderServices();
  updateCalculatorUI();
  renderPackages();
  renderFaq();
}

// Event Listeners
els.langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    els.langBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    updateAll();
  });
});

els.currencyBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.currency = btn.dataset.currency;
    els.currencyBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    updateAll();
  });
});

els.platformTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    state.platform = tab.dataset.platform;
    const firstService = CATALOG[state.platform].services[0];
    state.serviceId = firstService.id;
    state.qty = getMinQty(firstService, state.quality);
    updateAll();
  });
});

els.qualityOptions.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.quality = btn.dataset.quality;
    const srv = getCurrentService();
    const minQ = getMinQty(srv, state.quality);
    if (state.qty < minQ) {
      state.qty = minQ;
    }
    updateCalculatorUI();
  });
});

els.qtyInput.addEventListener('input', () => {
  const val = parseInt(els.qtyInput.value, 10);
  state.qty = Number.isFinite(val) && val > 0 ? val : 0;
  updateCalculatorUI();
});

els.qtyRange.addEventListener('input', () => {
  state.qty = parseInt(els.qtyRange.value, 10);
  updateCalculatorUI();
});

els.minFixBtn.addEventListener('click', () => {
  const srv = getCurrentService();
  state.qty = getMinQty(srv, state.quality);
  updateCalculatorUI();
});

els.targetLink.addEventListener('input', () => {
  if (!els.linkError.hidden && els.targetLink.value.trim().length >= 3) {
    els.linkError.hidden = true;
  }
});

els.openOrderBtn.addEventListener('click', openModal);
els.modalCloseBtn.addEventListener('click', closeModal);
els.doneModalBtn.addEventListener('click', closeModal);

els.modal.addEventListener('click', (e) => {
  if (e.target === els.modal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !els.modal.hidden) closeModal();
});

els.payMethodBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.payMethod = btn.dataset.pay;
    els.payMethodBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
  });
});

els.confirmOrderBtn.addEventListener('click', () => {
  const order = getOrderSnapshot();
  const orderNum = `QB-${Math.floor(10000 + Math.random() * 89999)}`;
  const contact = els.contactInput.value.trim();

  els.successOrderId.textContent =
    state.lang === 'kz'
      ? `Өтінім нөмірі: ${orderNum} · Төлем: ${state.payMethod}`
      : `Номер заявки: ${orderNum} · Оплата: ${state.payMethod}`;

  els.successSummary.innerHTML = buildSummaryHtml(order);
  state.lastOrderText = [
    `Заявка ${orderNum}`,
    `${order.platform} — ${order.serviceName} (${order.qualityLabel})`,
    `Количество: ${formatNumber(order.qty)}`,
    `Ссылка: ${order.link}`,
    `Сумма: ${formatMoney(order.kztTotal, 'KZT')}`,
    `Способ оплаты: ${state.payMethod}`,
    contact ? `Контакт: ${contact}` : ''
  ]
    .filter(Boolean)
    .join('\n');

  els.modalFormView.hidden = true;
  els.modalSuccessView.hidden = false;
});

els.copyOrderBtn.addEventListener('click', async () => {
  if (!state.lastOrderText) return;
  try {
    await navigator.clipboard.writeText(state.lastOrderText);
    const original = els.copyOrderBtn.textContent;
    els.copyOrderBtn.textContent = state.lang === 'kz' ? 'Көшірілді' : 'Скопировано';
    setTimeout(() => {
      els.copyOrderBtn.textContent = original;
    }, 1500);
  } catch {
    // Fallback if clipboard is unavailable
  }
});

// Init
updateAll();
