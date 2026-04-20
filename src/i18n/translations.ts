export const LOCALES = ['vi', 'en', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  vi: 'VN',
  en: 'EN',
  ja: 'JA',
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  vi: '/assets/login/vn-flag.svg',
  en: '/assets/login/gb-flag.svg',
  ja: '/assets/login/jp-flag.svg',
};

export interface TranslationStrings {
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
  // Kudos page
  kudosHeroTitle: string;
  kudosHeroSubtitle: string;
  kudosInputPlaceholder: string;
  kudosSearchPlaceholder: string;
  highlightTitle: string;
  spotlightTitle: string;
  allKudosTitle: string;
  statsKudosReceived: string;
  statsKudosSent: string;
  statsHeartsReceived: string;
  statsSecretBoxOpened: string;
  statsSecretBoxPending: string;
  openSecretBox: string;
  recentGiftsTitle: string;
  copyLink: string;
  viewDetail: string;
  hashtagFilter: string;
  departmentFilter: string;
  // Write Kudo dialog
  writeKudoTitle: string;
  writeKudoRecipientLabel: string;
  writeKudoSearchPlaceholder: string;
  writeKudoEditorPlaceholder: string;
  writeKudoEditorHint: string;
  writeKudoHashtagLabel: string;
  writeKudoAddHashtag: string;
  writeKudoMaxHashtags: string;
  writeKudoImageLabel: string;
  writeKudoAddImage: string;
  writeKudoMaxImages: string;
  writeKudoAnonymous: string;
  writeKudoCancel: string;
  writeKudoSubmit: string;
  writeKudoSubmitting: string;
  writeKudoSuccess: string;
  // ARIA labels (icon buttons)
  ariaLoginGoogle: string;
  ariaSelectLanguage: string;
  ariaNotifications: string;
  ariaQuickActions: string;
  ariaPrevious: string;
  ariaNext: string;
  ariaRemoveRecipient: string;
  ariaRemoveImage: string;
  ariaRemoveHashtag: string;
  ariaLike: string;
  ariaUnlike: string;
  // Bottom nav (mobile)
  bottomNavHome: string;
  bottomNavAwards: string;
  bottomNavKudos: string;
  bottomNavProfile: string;
  // Relative time (Intl.RelativeTimeFormat fallback already covers values; these are for custom phrasings)
  timeJustNow: string;
  // Page metadata
  metaTitle: string;
  metaDescription: string;
  metaTitleLogin: string;
  metaTitleHome: string;
  metaTitleAwards: string;
  metaTitleKudos: string;
  // Auth error messages
  authErrorUnauthorized: string;
  authErrorOauthCancelled: string;
  authErrorNetwork: string;
  authErrorSessionExpired: string;
  // Widget quick actions
  widgetWriteKudo: string;
  widgetBackToTop: string;
  anonymousSender: string;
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
    kudosHeroTitle: 'SUN* KUDOS',
    kudosHeroSubtitle: 'Hệ thống ghi nhận và cảm ơn',
    kudosInputPlaceholder: 'Gửi lời cảm ơn đến đồng nghiệp...',
    kudosSearchPlaceholder: 'Tìm kiếm kudos...',
    highlightTitle: 'HIGHLIGHT KUDOS',
    spotlightTitle: 'SPOTLIGHT BOARD',
    allKudosTitle: 'ALL KUDOS',
    statsKudosReceived: 'Kudos nhận được',
    statsKudosSent: 'Kudos đã gửi',
    statsHeartsReceived: 'Hearts nhận được',
    statsSecretBoxOpened: 'Secret Box đã mở',
    statsSecretBoxPending: 'Secret Box chờ mở',
    openSecretBox: 'Mở Secret Box',
    recentGiftsTitle: '10 SUNNER NHẬN QUÀ MỚI NHẤT',
    copyLink: 'Copy Link',
    viewDetail: 'Xem chi tiết',
    hashtagFilter: 'Hashtag',
    departmentFilter: 'Phòng ban',
    writeKudoTitle: 'Gửi lời cám ơn và ghi nhận đến đồng đội',
    writeKudoRecipientLabel: 'Người nhận',
    writeKudoSearchPlaceholder: 'Tìm kiếm',
    writeKudoEditorPlaceholder: 'Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!',
    writeKudoEditorHint: 'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác',
    writeKudoHashtagLabel: 'Hashtag',
    writeKudoAddHashtag: '+ Hashtag',
    writeKudoMaxHashtags: 'Tối đa 5',
    writeKudoImageLabel: 'Image',
    writeKudoAddImage: '+ Image',
    writeKudoMaxImages: 'Tối đa 5',
    writeKudoAnonymous: 'Gửi lời cám ơn và ghi nhận ẩn danh',
    writeKudoCancel: 'Hủy',
    writeKudoSubmit: 'Gửi',
    writeKudoSubmitting: 'Đang gửi...',
    writeKudoSuccess: 'Gửi lời cám ơn thành công!',
    ariaLoginGoogle: 'Đăng nhập bằng Google',
    ariaSelectLanguage: 'Chọn ngôn ngữ',
    ariaNotifications: 'Thông báo',
    ariaQuickActions: 'Thao tác nhanh',
    ariaPrevious: 'Trước',
    ariaNext: 'Tiếp',
    ariaRemoveRecipient: 'Xóa người nhận',
    ariaRemoveImage: 'Xóa ảnh',
    ariaRemoveHashtag: 'Xóa hashtag',
    ariaLike: 'Thích',
    ariaUnlike: 'Bỏ thích',
    bottomNavHome: 'Trang chủ',
    bottomNavAwards: 'Giải thưởng',
    bottomNavKudos: 'Kudos',
    bottomNavProfile: 'Hồ sơ',
    timeJustNow: 'Vừa xong',
    metaTitle: 'SAA 2025 - Sun Annual Awards',
    metaDescription: 'Lễ trao giải thường niên Sun* - Sun Annual Awards 2025',
    metaTitleLogin: 'Đăng nhập | SAA 2025',
    metaTitleHome: 'Trang chủ | SAA 2025',
    metaTitleAwards: 'Hệ thống giải | SAA 2025',
    metaTitleKudos: 'Sun* Kudos | SAA 2025',
    authErrorUnauthorized: 'Vui lòng sử dụng email Sun* để đăng nhập.',
    authErrorOauthCancelled: 'Đăng nhập đã bị hủy.',
    authErrorNetwork: 'Không thể kết nối. Vui lòng thử lại.',
    authErrorSessionExpired: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
    widgetWriteKudo: 'Gửi Kudo',
    widgetBackToTop: 'Về đầu trang',
    anonymousSender: 'Ẩn danh',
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
    kudosHeroTitle: 'SUN* KUDOS',
    kudosHeroSubtitle: 'Recognition & Appreciation System',
    kudosInputPlaceholder: 'Send appreciation to a colleague...',
    kudosSearchPlaceholder: 'Search kudos...',
    highlightTitle: 'HIGHLIGHT KUDOS',
    spotlightTitle: 'SPOTLIGHT BOARD',
    allKudosTitle: 'ALL KUDOS',
    statsKudosReceived: 'Kudos Received',
    statsKudosSent: 'Kudos Sent',
    statsHeartsReceived: 'Hearts Received',
    statsSecretBoxOpened: 'Secret Box Opened',
    statsSecretBoxPending: 'Secret Box Pending',
    openSecretBox: 'Open Secret Box',
    recentGiftsTitle: '10 LATEST GIFT RECIPIENTS',
    copyLink: 'Copy Link',
    viewDetail: 'View Detail',
    hashtagFilter: 'Hashtag',
    departmentFilter: 'Department',
    writeKudoTitle: 'Send appreciation and recognition to your teammate',
    writeKudoRecipientLabel: 'Recipient',
    writeKudoSearchPlaceholder: 'Search',
    writeKudoEditorPlaceholder: 'Write your appreciation and recognition message here!',
    writeKudoEditorHint: 'You can type "@ + name" to mention a colleague',
    writeKudoHashtagLabel: 'Hashtag',
    writeKudoAddHashtag: '+ Hashtag',
    writeKudoMaxHashtags: 'Max 5',
    writeKudoImageLabel: 'Image',
    writeKudoAddImage: '+ Image',
    writeKudoMaxImages: 'Max 5',
    writeKudoAnonymous: 'Send appreciation and recognition anonymously',
    writeKudoCancel: 'Cancel',
    writeKudoSubmit: 'Send',
    writeKudoSubmitting: 'Sending...',
    writeKudoSuccess: 'Appreciation sent successfully!',
    ariaLoginGoogle: 'Sign in with Google',
    ariaSelectLanguage: 'Select language',
    ariaNotifications: 'Notifications',
    ariaQuickActions: 'Quick actions',
    ariaPrevious: 'Previous',
    ariaNext: 'Next',
    ariaRemoveRecipient: 'Remove recipient',
    ariaRemoveImage: 'Remove image',
    ariaRemoveHashtag: 'Remove hashtag',
    ariaLike: 'Like',
    ariaUnlike: 'Unlike',
    bottomNavHome: 'Home',
    bottomNavAwards: 'Awards',
    bottomNavKudos: 'Kudos',
    bottomNavProfile: 'Profile',
    timeJustNow: 'Just now',
    metaTitle: 'SAA 2025 - Sun Annual Awards',
    metaDescription: 'Sun* Annual Awards 2025 - Company-wide recognition event',
    metaTitleLogin: 'Sign In | SAA 2025',
    metaTitleHome: 'Home | SAA 2025',
    metaTitleAwards: 'Awards | SAA 2025',
    metaTitleKudos: 'Sun* Kudos | SAA 2025',
    authErrorUnauthorized: 'Please use your Sun* email to sign in.',
    authErrorOauthCancelled: 'Sign-in was cancelled.',
    authErrorNetwork: 'Unable to connect. Please try again.',
    authErrorSessionExpired: 'Your session has expired. Please sign in again.',
    widgetWriteKudo: 'Send Kudo',
    widgetBackToTop: 'Back to top',
    anonymousSender: 'Anonymous',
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
    kudosHeroTitle: 'SUN* KUDOS',
    kudosHeroSubtitle: '感謝と認識のシステム',
    kudosInputPlaceholder: '同僚に感謝を送る...',
    kudosSearchPlaceholder: 'Kudosを検索...',
    highlightTitle: 'HIGHLIGHT KUDOS',
    spotlightTitle: 'SPOTLIGHT BOARD',
    allKudosTitle: 'ALL KUDOS',
    statsKudosReceived: '受け取ったKudos',
    statsKudosSent: '送ったKudos',
    statsHeartsReceived: '受け取ったハート',
    statsSecretBoxOpened: '開封済みSecret Box',
    statsSecretBoxPending: '未開封Secret Box',
    openSecretBox: 'Secret Boxを開く',
    recentGiftsTitle: '最新のギフト受取者10名',
    copyLink: 'リンクをコピー',
    viewDetail: '詳細を見る',
    hashtagFilter: 'ハッシュタグ',
    departmentFilter: '部署',
    writeKudoTitle: 'チームメイトに感謝と認識を送る',
    writeKudoRecipientLabel: '受取人',
    writeKudoSearchPlaceholder: '検索',
    writeKudoEditorPlaceholder: 'ここに感謝と認識のメッセージを書いてください！',
    writeKudoEditorHint: '「@ + 名前」で同僚にメンションできます',
    writeKudoHashtagLabel: 'ハッシュタグ',
    writeKudoAddHashtag: '+ ハッシュタグ',
    writeKudoMaxHashtags: '最大5個',
    writeKudoImageLabel: '画像',
    writeKudoAddImage: '+ 画像',
    writeKudoMaxImages: '最大5枚',
    writeKudoAnonymous: '匿名で感謝と認識を送る',
    writeKudoCancel: 'キャンセル',
    writeKudoSubmit: '送信',
    writeKudoSubmitting: '送信中...',
    writeKudoSuccess: '感謝の送信に成功しました！',
    ariaLoginGoogle: 'Googleでサインイン',
    ariaSelectLanguage: '言語を選択',
    ariaNotifications: '通知',
    ariaQuickActions: 'クイックアクション',
    ariaPrevious: '前へ',
    ariaNext: '次へ',
    ariaRemoveRecipient: '受取人を削除',
    ariaRemoveImage: '画像を削除',
    ariaRemoveHashtag: 'ハッシュタグを削除',
    ariaLike: 'いいね',
    ariaUnlike: 'いいね解除',
    bottomNavHome: 'ホーム',
    bottomNavAwards: 'アワード',
    bottomNavKudos: 'Kudos',
    bottomNavProfile: 'プロフィール',
    timeJustNow: 'たった今',
    metaTitle: 'SAA 2025 - Sun Annual Awards',
    metaDescription: 'Sun* 年次アワード 2025 - 全社表彰イベント',
    metaTitleLogin: 'サインイン | SAA 2025',
    metaTitleHome: 'ホーム | SAA 2025',
    metaTitleAwards: 'アワード | SAA 2025',
    metaTitleKudos: 'Sun* Kudos | SAA 2025',
    authErrorUnauthorized: 'Sun*のメールアドレスでサインインしてください。',
    authErrorOauthCancelled: 'サインインがキャンセルされました。',
    authErrorNetwork: '接続できません。もう一度お試しください。',
    authErrorSessionExpired: 'セッションの有効期限が切れました。もう一度サインインしてください。',
    widgetWriteKudo: 'Kudoを送る',
    widgetBackToTop: 'トップへ戻る',
    anonymousSender: '匿名',
  },
};

export function getLocale(cookieValue?: string): Locale {
  if (cookieValue && LOCALES.includes(cookieValue as Locale)) {
    return cookieValue as Locale;
  }
  return 'vi';
}

export type TranslationKey = keyof TranslationStrings;

export function getTranslation(locale: Locale): TranslationStrings {
  const base = translations[locale];
  if (process.env.NODE_ENV !== 'development') return base;
  return new Proxy(base, {
    get(target, key: string) {
      if (!(key in target) || target[key as TranslationKey] === undefined) {
        console.warn(`[i18n] Missing key "${key}" for locale "${locale}"`);
        return translations.vi[key as TranslationKey] ?? key;
      }
      return target[key as TranslationKey];
    },
  }) as TranslationStrings;
}
