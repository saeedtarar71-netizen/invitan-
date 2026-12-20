export type Lang = "it" | "ar";

export const LANGS: Lang[] = ["it", "ar"];

const it = {
  meta: {
    title: "Saeed & Sana · Invito al Fidanzamento — 30.01.2027",
    description:
      "Sabato 30 gennaio 2027, ore 14:00, Riad Dada, Italia. Saeed e Sana vi invitano a celebrare il loro fidanzamento.",
  },

  common: {
    language: "Lingua",
    music: "Musica",
    musicOn: "Disattiva la musica",
    musicOff: "Attiva la musica",
    scroll: "Scorri",
    backToTop: "Torna all'inizio",
  },

  cover: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    bismillahTranslation:
      "Nel nome di Allah, il Più Misericordioso, il Compassionevole",
    overline: "Invito al Fidanzamento",
    names: "Saeed & Sana",
    date: "Sabato 30 Gennaio 2027",
    time: "Ore 14:00",
    venue: "Riad Dada · Italia",
    tagline: "Due terre, due culture, un solo amore.",
    places: "Pakistan · Marocco · Italia",
    cta: "Apri l'invito",
    hint: "Tocca il sigillo per svelare l'invito",
  },

  nav: {
    label: "Navigazione principale",
    home: "Torna all'inizio",
    story: "La storia",
    details: "Dettagli",
    schedule: "Programma",
    rsvp: "RSVP",
    wishes: "Auguri",
    cta: "Conferma",
  },

  hero: {
    overline: "Invito al Fidanzamento",
    dateLine: "Sabato 30 Gennaio 2027",
    timeLine: "Ore 14:00",
    venue: "Riad Dada · Italia",
    tagline: "Due terre, due culture, un solo amore.",
    ctaPrimary: "Scopri i dettagli",
    ctaSecondary: "Aggiungi al calendario",
  },

  countdown: {
    title: "Aspettando il 30 gennaio 2027",
    days: "Giorni",
    hours: "Ore",
    minutes: "Minuti",
    seconds: "Secondi",
    today: "È arrivato il grande giorno",
  },

  announcement: {
    overline: "Con gioia immensa",
    title: "Vi invitiamo al nostro fidanzamento",
    text: "Con il cuore colmo di gratitudine, Saeed e Sana — insieme alle loro famiglie in Pakistan, Marocco e Italia — vi invitano a celebrare il giorno in cui le loro vite si uniscono.",
    verseAr:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    verseTranslation:
      "«E tra i Suoi segni c'è che Egli ha creato per voi, da voi stessi, delle compagne, affinché troviate pace in esse; e ha posto tra voi amore e misericordia.»",
    verseRef: "Corano · Sura Ar-Rūm 30:21",
    signature: "Con amore, le famiglie di Saeed e Sana",
  },

  couple: {
    overline: "Lui & Lei",
    title: "Due cuori, due radici",
    groom: {
      role: "Lui",
      name: "Saeed",
      origin: "Pakistan · Italia",
      text: "Nato in Pakistan e cresciuto tra due mondi, porta con sé il profumo del tè al cardamomo, la generosità della sua terra e la promessa di un amore paziente.",
    },
    bride: {
      role: "Lei",
      name: "Sana",
      origin: "Marocco · Italia",
      text: "Marocchina di nascita e italiana d'adozione, custodisce la luce di Marrakech, l'eleganza delle sue radici e la dolcezza di chi sa attendere.",
    },
  },

  story: {
    overline: "Il nostro cammino",
    title: "Pakistan, Marocco, Italia",
    subtitle:
      "Un amore che ha attraversato culture, mari e città per incontrarsi qui, oggi.",
    chapters: [
      {
        number: "01",
        place: "Pakistan",
        title: "Le radici",
        text: "Da una parte Saeed: il profumo del tè al cardamomo, la generosità dell'accoglienza e il calore di una terra antica.",
      },
      {
        number: "02",
        place: "Marocco",
        title: "La luce",
        text: "Dall'altra Sana: l'odore della menta, i colori di Marrakech e la grazia andalusa che porta nel cuore.",
      },
      {
        number: "03",
        place: "Italia",
        title: "Un solo cammino",
        text: "In Italia, dove entrambi vivono, due strade sono diventate una sola: la loro. Ed è qui, in Italia, che oggi vi invitiamo a festeggiare.",
      },
    ],
  },

  details: {
    overline: "Il grande giorno",
    title: "Dove e quando",
    subtitle:
      "Tutto ciò che serve per raggiungerci e festeggiare questo giorno con noi.",
    cards: {
      date: {
        label: "Data",
        value: "Sabato 30 Gennaio 2027",
        sub: "Gennaio 2027",
      },
      time: { label: "Orario", value: "Ore 14:00", sub: "Accoglienza e benvenuto" },
      venue: { label: "Location", value: "Riad Dada", sub: "Italia" },
      dress: {
        label: "Dress code",
        value: "Elegante",
        sub: "Tocchi di verde smeraldo e oro",
      },
    },
    venueTitle: "Riad Dada",
    venueText:
      "Un riad nel cuore d'Italia, tra zellige, archi e profumo d'arancio. Ci farà piacere accogliervi qui per iniziare insieme questo nuovo cammino. L'indirizzo preciso vi sarà comunicato personalmente.",
    mapCta: "Apri la mappa",
    calendarCta: "Aggiungi al calendario",
  },

  schedule: {
    overline: "Il programma",
    title: "La giornata",
    subtitle: "Piccoli momenti, grandi ricordi.",
    items: [
      {
        time: "14:00",
        title: "Accoglienza",
        text: "Benvenuto tra gli archi del riad, con tè alla menta e datteri.",
      },
      {
        time: "14:30",
        title: "Cerimonia di fidanzamento",
        text: "Lo scambio degli anelli e delle promesse, circondati da chi amiamo.",
      },
      {
        time: "15:30",
        title: "Rinfresco",
        text: "Sapori pakistani e marocchini, riuniti per la prima volta su una sola tavola.",
      },
      {
        time: "17:00",
        title: "Tè e pasticceria",
        text: "Dolci, caffè e chiacchiere senza fretta.",
      },
      {
        time: "18:30",
        title: "Saluti",
        text: "Un abbraccio lungo, con il cuore pieno di gratitudine.",
      },
    ],
  },

  rsvp: {
    overline: "RSVP",
    title: "Sarai con noi?",
    text: "La tua presenza renderà questo giorno indimenticabile. Saremo felici di sapere se potrai essere accanto a noi.",
    deadline: "Conferma entro il 15 gennaio 2027",
    stats: "{n} ospiti hanno già confermato il loro posto",
    statsZero: "Sii il primo a confermare la tua presenza",
    nameLabel: "Nome e cognome",
    namePlaceholder: "Es. Amina Rossi",
    contactLabel: "Telefono o email (facoltativo)",
    contactPlaceholder: "Es. +39 333 000 0000",
    attendingLabel: "Parteciperai?",
    yes: "Sì, con gioia",
    no: "Purtroppo non potrò",
    guestsLabel: "Numero di ospiti",
    guestsHint: "incluso te",
    messageLabel: "Un messaggio per noi (facoltativo)",
    messagePlaceholder: "Un pensiero, un augurio…",
    submit: "Invia la conferma",
    submitting: "Invio in corso…",
    successTitle: "Grazie di cuore, {name}!",
    successYes:
      "La tua presenza è confermata. Non vediamo l'ora di abbracciarti al Riad Dada.",
    successNo:
      "Ci mancherai, ma grazie di cuore per averci fatto sapere. Sarai nei nostri pensieri.",
    successAgain: "Invia un'altra risposta",
    errorName: "Inserisci il tuo nome (almeno 2 caratteri).",
    errorGuests: "Scegli un numero di ospiti tra 1 e 6.",
    errorServer: "Qualcosa è andato storto. Riprova tra poco.",
  },

  wishes: {
    overline: "Il libro degli ospiti",
    title: "Auguri & pensieri",
    subtitle: "Lasciaci una parola: la leggeremo per sempre.",
    nameLabel: "Il tuo nome",
    namePlaceholder: "Es. Youssef",
    messageLabel: "Il tuo messaggio",
    messagePlaceholder: "Un augurio per Saeed e Sana…",
    submit: "Lascia l'augurio",
    submitting: "Invio…",
    success: "Grazie! Il tuo pensiero è stato aggiunto al libro.",
    errorName: "Scrivi il tuo nome (almeno 2 caratteri).",
    errorMessage: "Scrivi un messaggio di almeno 2 caratteri.",
    errorServer: "Non siamo riusciti a salvare il messaggio. Aggiorna la pagina e riprova.",
    counter: "{n}/320",
  },

  footer: {
    line: "Con tutto il nostro amore",
    place: "Riad Dada · Italia",
  },
};

export type Dict = typeof it;

const ar: Dict = {
  meta: {
    title: "سعيد وسناء · دعوة خطوبة — ٣٠ يناير ٢٠٢٧",
    description:
      "السبت ٣٠ يناير ٢٠٢٧، الساعة الثانية ظهرًا، رياض دادا، إيطاليا. سعيد وسناء يدعوانكم للاحتفال بخطوبتهما.",
  },

  common: {
    language: "اللغة",
    music: "الموسيقى",
    musicOn: "إيقاف الموسيقى",
    musicOff: "تشغيل الموسيقى",
    scroll: "مرّر للأسفل",
    backToTop: "إلى الأعلى",
  },

  cover: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    bismillahTranslation: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    overline: "دعوة خطوبة",
    names: "سعيد وسناء",
    date: "السبت ٣٠ يناير ٢٠٢٧",
    time: "الساعة ٢:٠٠ ظهرًا",
    venue: "رياض دادا · إيطاليا",
    tagline: "أرضان، ثقافتان، وحبٌّ واحد.",
    places: "باكستان · المغرب · إيطاليا",
    cta: "افتح الدعوة",
    hint: "المس الخاتم لتكتشف الدعوة",
  },

  nav: {
    label: "القائمة الرئيسية",
    home: "إلى الأعلى",
    story: "قصتنا",
    details: "التفاصيل",
    schedule: "البرنامج",
    rsvp: "تأكيد الحضور",
    wishes: "التهاني",
    cta: "تأكيد الحضور",
  },

  hero: {
    overline: "دعوة خطوبة",
    dateLine: "السبت ٣٠ يناير ٢٠٢٧",
    timeLine: "الساعة ٢:٠٠ ظهرًا",
    venue: "رياض دادا · إيطاليا",
    tagline: "أرضان، ثقافتان، وحبٌّ واحد.",
    ctaPrimary: "تفاصيل الحفل",
    ctaSecondary: "أضف إلى التقويم",
  },

  countdown: {
    title: "بانتظار الثلاثين من يناير ٢٠٢٧",
    days: "أيام",
    hours: "ساعات",
    minutes: "دقائق",
    seconds: "ثوانٍ",
    today: "جاء اليوم الكبير",
  },

  announcement: {
    overline: "بكل فرح",
    title: "ندعوكم لمشاركتنا فرحة الخطوبة",
    text: "بقلوب مليئة بالامتنان، يدعوكم سعيد وسناء — مع عائلتيهما في باكستان والمغرب وإيطاليا — لمشاركتهما فرحة اليوم الذي تجتمع فيه حياتُهما.",
    verseAr:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    verseTranslation: "جعل الله بين الزوجين مودةً ورحمةً وسكينة.",
    verseRef: "سورة الروم · الآية ٢١",
    signature: "بكل حب، عائلتا سعيد وسناء",
  },

  couple: {
    overline: "هو وهي",
    title: "قلبان وجذران",
    groom: {
      role: "هو",
      name: "سعيد",
      origin: "باكستان · إيطاليا",
      text: "نشأ بين دفء الثقافة الباكستانية وإيقاع الحياة الإيطالية، يحمل معه عبق الشاي بالهال وكرم أرضه وصدق وعده.",
    },
    bride: {
      role: "هي",
      name: "سناء",
      origin: "المغرب · إيطاليا",
      text: "مغربية الأصل، إيطالية الإقامة، تحمل في وجدانها نور مراكش وأناقة جذورها ودفء من يعرف كيف ينتظر.",
    },
  },

  story: {
    overline: "طريقنا",
    title: "باكستان، المغرب، إيطاليا",
    subtitle: "حبٌّ عبر الثقافات والبحار والمدن، ليلتقي هنا اليوم.",
    chapters: [
      {
        number: "٠١",
        place: "باكستان",
        title: "الجذور",
        text: "من جهة سعيد: عبق الشاي بالهال، وكرم الضيافة، ودفء أرضٍ عريقة.",
      },
      {
        number: "٠٢",
        place: "المغرب",
        title: "النور",
        text: "ومن جهة سناء: عبق النعناع، وألوان مراكش، ورشاقة الأندلس التي تحملها في قلبها.",
      },
      {
        number: "٠٣",
        place: "إيطاليا",
        title: "طريق واحد",
        text: "في إيطاليا، حيث يعيشان، صار الطريقان طريقًا واحدًا: طريقهما. وهنا في إيطاليا نحتفل اليوم.",
      },
    ],
  },

  details: {
    overline: "اليوم الكبير",
    title: "المكان والزمان",
    subtitle: "كل ما تحتاجونه للوصول إلينا والاحتفال معنا في هذا اليوم.",
    cards: {
      date: {
        label: "التاريخ",
        value: "السبت ٣٠ يناير ٢٠٢٧",
        sub: "يناير ٢٠٢٧",
      },
      time: { label: "الوقت", value: "٢:٠٠ ظهرًا", sub: "استقبال وترحيب" },
      venue: { label: "المكان", value: "رياض دادا", sub: "إيطاليا" },
      dress: {
        label: "اللباس",
        value: "أنيق",
        sub: "لمسات من الأخضر الزمردي والذهبي",
      },
    },
    venueTitle: "رياض دادا",
    venueText:
      "رياض في قلب إيطاليا، بين الزليج والأقواس وعبق البرتقال. يسعدنا أن نستقبلكم فيه لنبدأ معًا هذا الطريق الجديد. وسنوافيكم بالعنوان الدقيق شخصيًا.",
    mapCta: "افتح الخريطة",
    calendarCta: "أضف إلى التقويم",
  },

  schedule: {
    overline: "البرنامج",
    title: "يومنا",
    subtitle: "لحظات صغيرة وذكريات كبيرة.",
    items: [
      {
        time: "٢:٠٠ ظهرًا",
        title: "الاستقبال",
        text: "أهلاً بكم بين أقواس الرياض، مع الشاي بالنعناع والتمر.",
      },
      {
        time: "٢:٣٠ ظهرًا",
        title: "مراسم الخطوبة",
        text: "تبادل الخواتم والوعود، بين من نحب.",
      },
      {
        time: "٣:٣٠ عصرًا",
        title: "المأدبة",
        text: "نكهات باكستانية ومغربية تجتمع للمرة الأولى على مائدة واحدة.",
      },
      {
        time: "٥:٠٠ مساءً",
        title: "الشاي والحلويات",
        text: "حلوى وقهوة وأحاديث بلا عجلة.",
      },
      {
        time: "٦:٣٠ مساءً",
        title: "الوداع",
        text: "عناق طويل وقلوب مفعمة بالامتنان.",
      },
    ],
  },

  rsvp: {
    overline: "تأكيد الحضور",
    title: "هل ستكونون معنا؟",
    text: "حضوركم يجعل لهذا اليوم مكانًا في القلب. يسعدنا أن نعرف إن كنتم ستكونون إلى جانبنا.",
    deadline: "نرجو التأكيد قبل ١٥ يناير ٢٠٢٧",
    stats: "عدد المؤكدين: {n}",
    statsZero: "كن أول من يؤكد حضوره",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "مثال: أمينة روسي",
    contactLabel: "الهاتف أو البريد الإلكتروني (اختياري)",
    contactPlaceholder: "مثال: ٠٠٣٩ ٣٣٣ ٠٠٠ ٠٠٠٠",
    attendingLabel: "هل ستحضر؟",
    yes: "نعم، بكل سرور",
    no: "للأسف لن أتمكن",
    guestsLabel: "عدد الضيوف",
    guestsHint: "بما فيهم أنت",
    messageLabel: "رسالة لنا (اختياري)",
    messagePlaceholder: "كلمة طيبة أو تهنئة…",
    submit: "أرسل التأكيد",
    submitting: "جارٍ الإرسال…",
    successTitle: "شكرًا من القلب، {name}!",
    successYes: "تم تأكيد حضورك. نتطلع إلى لقائك في رياض دادا.",
    successNo: "ستوحشنا، لكن شكرًا من القلب لإخبارنا. ستبقى في قلوبنا.",
    successAgain: "إرسال رد آخر",
    errorName: "الرجاء كتابة اسمك (حرفان على الأقل).",
    errorGuests: "اختر عدد الضيوف بين ١ و ٦.",
    errorServer: "حدث خطأ ما. حاول مرة أخرى بعد قليل.",
  },

  wishes: {
    overline: "دفتر التهاني",
    title: "تهانٍ ورسائل",
    subtitle: "اتركوا لنا كلمة، سنقرأها إلى الأبد.",
    nameLabel: "اسمك",
    namePlaceholder: "مثال: يوسف",
    messageLabel: "رسالتك",
    messagePlaceholder: "تهنئة لسعيد وسناء…",
    submit: "اترك تهنئتك",
    submitting: "جارٍ الإرسال…",
    success: "شكرًا! وصلت كلمتك إلى الدفتر.",
    errorName: "الرجاء كتابة اسمك (حرفان على الأقل).",
    errorMessage: "الرجاء كتابة رسالة (حرفان على الأقل).",
    errorServer: "تعذّر حفظ الرسالة. حدّث الصفحة وحاول مرة أخرى.",
    counter: "{n}/٣٢٠",
  },

  footer: {
    line: "بكل حبنا",
    place: "رياض دادا · إيطاليا",
  },
};

export const dictionaries: Record<Lang, Dict> = { it, ar };

/** Replace {key} placeholders in a localized string. */
export function fill(template: string, values: Record<string, string>): string {
  return Object.keys(values).reduce(
    (text, key) => text.replace(`{${key}}`, values[key]),
    template,
  );
}

/** Western digits in Italian, Arabic-Indic digits in Arabic. */
export function localizeDigits(value: number | string, lang: Lang): string {
  const text = String(value);
  if (lang !== "ar") return text;
  return text.replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);
}

export function formatWishDate(iso: string, lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(lang === "ar" ? "ar-MA" : "it-IT", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Europe/Rome",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export const WISH_MAX = 320;
