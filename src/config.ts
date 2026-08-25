/**
 * ============================================================
 *  TAKLIFNOMA — HAMMA MA'LUMOT SHU YERDA TAHRIRLANADI
 *  (edit only this file for a new couple)
 * ============================================================
 */

export type Config = typeof config

export const config = {
  /** Kuyov ismi */
  groom: 'Nasim',
  /** Kelin ismi */
  bride: 'Zulxumor',
  /** Bosh sahifadagi monogramma harflari */
  initials: ['N', 'Z'],

  /** To'y sanasi va vaqti. ISO format, +05:00 = O'zbekiston vaqti. */
  weddingDateISO: '2026-09-06T16:00:00+05:00',
  /** Ekranda ko'rinadigan sana matni */
  weddingDateText: '6 SENTABR, 2026',
  /** Marosim boshlanish vaqti */
  time: '16:00',

  /** To'yxona nomi (katta harflarda chiroyli chiqadi) */
  venue: "FAYZ TO'YXONASI",
  /** Shahar */
  city: "Ko'kdala tumani, Qashqadaryo",
  /** To'liq manzil — har bir qator alohida yoziladi */
  addressLines: [
    "Qashqadaryo viloyati, Ko'kdala tumani",
    "Ko'kdala MFY, Erkin Vohidov ko'chasi",
  ],
  /** Google Maps yoki Yandex Maps havolasi */
  mapLink: 'https://yandex.com/maps/-/CTw8iENe',

  /** Taklif matni — har bir qator alohida */
  message: [
    'QADRLI MEHMON!',
    "SIZNI NIKOH TO'YIMIZGA TAKLIF ETAMIZ.",
    "QUVONCHLI KUNIMIZDA SIZ BILAN BIRGA BO'LISH BIZ UCHUN KATTA BAXT.",
  ],

  /** Sahifa oxiridagi imzo */
  signature: 'Nasim & Zulxumor',
  signatureSubtext: 'Sizni hurmat va ehtirom ila kutib qolamiz.',

  /** Rasm va musiqa (public/ papkasidagi fayllar) */
  coverImage: '/invites/couple.svg',
  /** Kirish ekranidagi kelin-kuyov silueti — kerak bo'lmasa: silhouette: null */
  silhouette: '/invites/couple-mark.svg' as string | null,
  music: '/invites/music.mp3',

  /** To'yona — kerak bo'lmasa: tuyona: null */
  tuyona: {
    title: "To'yona",
    description:
      "Agar bizni tabriklab, to'yona yubormoqchi bo'lsangiz, quyidagi karta raqamidan foydalanishingiz mumkin.",
    cardOwner: 'Toshov Nasim',
    bankName: 'Uzcard',
    cardNumber: '8600 0329 7977 8966',
    note: "Sizning e'tiboringiz va duoyingiz biz uchun eng katta sovg'a.",
  } as {
    title: string
    description: string
    cardOwner: string
    bankName: string
    cardNumber: string
    note: string
  } | null,

  /**
   * Javob berish tugmasi.
   * Telegram/telefon berilmagani uchun hozircha yashirilgan (null).
   * Kerak bo'lsa, pastdagi izohni oching va raqamlarni yozing.
   */
  rsvp: null as {
    title: string
    description: string
    buttonLabel: string
    link: string
    phoneLabel: string
    phoneLink: string
  } | null,
  // rsvp: {
  //   title: 'Tashrifingizni tasdiqlang',
  //   description: "Iltimos, kelishingizni oldindan ma'lum qiling.",
  //   buttonLabel: 'Telegram orqali yozish',
  //   link: 'https://t.me/username',
  //   phoneLabel: '+998 90 000 00 00',
  //   phoneLink: 'tel:+998900000000',
  // },

  /** SEO / Telegram'da havola ulashilganda ko'rinadigan ma'lumot */
  seo: {
    siteUrl: 'https://kamronbek.github.io/taklifnoma',
    previewImage: '/previews/preview.png',
  },

  /** Sahifadagi barcha matnlar (o'zbekcha) */
  labels: {
    introKicker: 'Taklifnoma',
    introButton: 'Taklifnomani ochish',
    scrollCue: ['Pastga', 'suring'],
    heroKicker: 'Nikoh to‘yi',
    countdownTitle: ['To‘yimizgacha', 'qoldi'],
    countdownItems: ['KUN', 'SOAT', 'DAQIQA', 'SONIYA'],
    gatheringLabel: 'Marosim manzili',
    gatheringMapButton: 'Lokatsiyani ochish',
    calendarWeekdays: ['DU', 'SE', 'CHO', 'PA', 'JU', 'SHA', 'YAK'],
    calendarMonths: [
      'YANVAR', 'FEVRAL', 'MART', 'APREL', 'MAY', 'IYUN',
      'IYUL', 'AVGUST', 'SENTABR', 'OKTABR', 'NOYABR', 'DEKABR',
    ],
    calendarFooterEvent: 'NIKOH TO‘YI',
    tuyonaCopy: 'Nusxa olish',
    tuyonaCopied: 'Nusxa olindi',
    audioOn: 'Musiqani o‘chirish',
    audioOff: 'Musiqani yoqish',
  },

  /** Ranglar */
  theme: {
    white: '#fffaf4',
    ivory: '#f8f4ec',
    ivorySoft: '#f7f3eb',
    beige: '#f0e9dc',
    goldSoft: '229 203 153',
    goldWarm: '215 188 137',
    goldDeep: '207 177 107',
    ink: '#4a3f33',
  },
}
