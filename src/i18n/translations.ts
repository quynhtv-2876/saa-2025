export const LOCALES = ['vi', 'en', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  vi: 'VN',
  en: 'EN',
  ja: 'JA',
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  vi: '/assets/login/vn-flag.svg',
  en: '/assets/login/vn-flag.svg', // placeholder — use same flag for now
  ja: '/assets/login/vn-flag.svg', // placeholder — use same flag for now
};

interface TranslationStrings {
  heroDesc1: string;
  heroDesc2: string;
  loginBtn: string;
  loadingBtn: string;
  copyright: string;
  comingSoon: string;
  days: string;
  hours: string;
  minutes: string;
  eventDate: string;
  eventLocation: string;
  eventBroadcast: string;
  aboutAwards: string;
  aboutKudos: string;
  sectionCaption: string;
  sectionTitle: string;
  sectionDesc: string;
  kudosCaption: string;
  kudosTitle: string;
  kudosDesc: string;
  kudosNew: string;
  chiTiet: string;
  navAboutSAA: string;
  navAwards: string;
  navKudos: string;
  navRules: string;
  rootFurtherContent: string;
  rootFurtherQuote: string;
  awardsTitle: string;
  awardQtyLabel: string;
  awardPrizeLabel: string;
}

export const translations: Record<Locale, TranslationStrings> = {
  vi: {
    heroDesc1: 'Bắt đầu hành trình của bạn cùng SAA 2025.',
    heroDesc2: 'Đăng nhập để khám phá!',
    loginBtn: 'LOGIN With Google',
    loadingBtn: 'Đang xử lý...',
    copyright: 'Bản quyền thuộc về Sun* \u00A9 2025',
    comingSoon: 'Sắp diễn ra',
    days: 'Ngày',
    hours: 'Giờ',
    minutes: 'Phút',
    eventDate: '26/12/2025 - 18:30 (GMT+7)',
    eventLocation: 'Sun* Hà Nội',
    eventBroadcast: 'Phát sóng trực tiếp trên toàn hệ thống',
    aboutAwards: 'ABOUT AWARDS',
    aboutKudos: 'ABOUT KUDOS',
    sectionCaption: 'Sun Annual Awards 2025',
    sectionTitle: 'Award Information',
    sectionDesc: 'Khám phá các hạng mục giải thưởng SAA 2025 và tìm hiểu tiêu chí đánh giá.',
    kudosCaption: 'Sun* Kudos',
    kudosTitle: 'Sun* Kudos',
    kudosDesc: 'Gửi lời cảm ơn và vinh danh đồng nghiệp của bạn thông qua hệ thống Sun* Kudos.',
    kudosNew: 'Mới',
    chiTiet: 'Chi tiết',
    navAboutSAA: 'About SAA 2025',
    navAwards: 'Award Information',
    navKudos: 'Sun* Kudos',
    navRules: 'Thể lệ',
    rootFurtherContent:
      'Root Further - Bám rễ vươn xa, là chủ đề của Sun Annual Awards 2025. Đây là sự kiện thường niên vinh danh những cá nhân và tập thể xuất sắc nhất của Sun*, những người đã không ngừng nỗ lực, sáng tạo và cống hiến trong suốt một năm qua. Với tinh thần "Root Further", chúng ta cùng nhau bám rễ sâu vào những giá trị cốt lõi, để từ đó vươn xa hơn, mạnh mẽ hơn trên hành trình phía trước.',
    rootFurtherQuote: '"Root Further - Deeply rooted, reaching beyond"',
    awardsTitle: 'Hệ thống giải thưởng SAA 2025',
    awardQtyLabel: 'Số lượng giải thưởng:',
    awardPrizeLabel: 'Giá trị giải thưởng:',
  },
  en: {
    heroDesc1: 'Start your journey with SAA 2025.',
    heroDesc2: 'Login to explore!',
    loginBtn: 'LOGIN With Google',
    loadingBtn: 'Processing...',
    copyright: 'Copyright Sun* \u00A9 2025',
    comingSoon: 'Coming Soon',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    eventDate: '26/12/2025 - 18:30 (GMT+7)',
    eventLocation: 'Sun* Hanoi',
    eventBroadcast: 'Live broadcast across the entire system',
    aboutAwards: 'ABOUT AWARDS',
    aboutKudos: 'ABOUT KUDOS',
    sectionCaption: 'Sun Annual Awards 2025',
    sectionTitle: 'Award Information',
    sectionDesc: 'Discover SAA 2025 award categories and learn about evaluation criteria.',
    kudosCaption: 'Sun* Kudos',
    kudosTitle: 'Sun* Kudos',
    kudosDesc: 'Send thanks and recognition to your colleagues through the Sun* Kudos system.',
    kudosNew: 'New',
    chiTiet: 'Details',
    navAboutSAA: 'About SAA 2025',
    navAwards: 'Award Information',
    navKudos: 'Sun* Kudos',
    navRules: 'Rules',
    rootFurtherContent:
      'Root Further - Deeply rooted, reaching beyond, is the theme of Sun Annual Awards 2025. This is the annual event honoring the most outstanding individuals and teams of Sun*, those who have continuously strived, innovated and dedicated themselves throughout the past year. With the spirit of "Root Further", we together root deeply in core values, to reach further and stronger on the journey ahead.',
    rootFurtherQuote: '"Root Further - Deeply rooted, reaching beyond"',
    awardsTitle: 'SAA 2025 Award System',
    awardQtyLabel: 'Number of awards:',
    awardPrizeLabel: 'Prize value:',
  },
  ja: {
    heroDesc1: 'SAA 2025の旅を始めましょう。',
    heroDesc2: 'ログインして探検しよう！',
    loginBtn: 'Googleでログイン',
    loadingBtn: '処理中...',
    copyright: '著作権 Sun* \u00A9 2025',
    comingSoon: '近日公開',
    days: '日',
    hours: '時間',
    minutes: '分',
    eventDate: '2025/12/26 - 18:30 (GMT+7)',
    eventLocation: 'Sun* ハノイ',
    eventBroadcast: 'システム全体でライブ配信',
    aboutAwards: 'ABOUT AWARDS',
    aboutKudos: 'ABOUT KUDOS',
    sectionCaption: 'Sun Annual Awards 2025',
    sectionTitle: 'Award Information',
    sectionDesc: 'SAA 2025の各賞カテゴリーと評価基準をご覧ください。',
    kudosCaption: 'Sun* Kudos',
    kudosTitle: 'Sun* Kudos',
    kudosDesc: 'Sun* Kudosシステムを通じて同僚に感謝と称賛を送りましょう。',
    kudosNew: '新着',
    chiTiet: '詳細',
    navAboutSAA: 'About SAA 2025',
    navAwards: 'Award Information',
    navKudos: 'Sun* Kudos',
    navRules: 'ルール',
    rootFurtherContent:
      'Root Further - 深く根を張り、遠くへ届く、はSun Annual Awards 2025のテーマです。これは、過去一年間を通じて絶え間なく努力し、革新し、献身してきたSun*の最も優秀な個人とチームを称える年次イベントです。「Root Further」の精神で、私たちは共にコアバリューに深く根を張り、前方の旅でさらに遠く、より強く到達します。',
    rootFurtherQuote: '"Root Further - Deeply rooted, reaching beyond"',
    awardsTitle: 'SAA 2025 受賞システム',
    awardQtyLabel: '受賞数:',
    awardPrizeLabel: '賞金額:',
  },
};

export function getLocale(cookieValue?: string): Locale {
  if (cookieValue && LOCALES.includes(cookieValue as Locale)) {
    return cookieValue as Locale;
  }
  return 'vi';
}
