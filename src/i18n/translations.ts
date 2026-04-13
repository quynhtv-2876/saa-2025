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

export const translations: Record<Locale, {
  heroDesc1: string;
  heroDesc2: string;
  loginBtn: string;
  loadingBtn: string;
  copyright: string;
}> = {
  vi: {
    heroDesc1: 'Bắt đầu hành trình của bạn cùng SAA 2025.',
    heroDesc2: 'Đăng nhập để khám phá!',
    loginBtn: 'LOGIN With Google',
    loadingBtn: 'Đang xử lý...',
    copyright: 'Bản quyền thuộc về Sun* \u00A9 2025',
  },
  en: {
    heroDesc1: 'Start your journey with SAA 2025.',
    heroDesc2: 'Login to explore!',
    loginBtn: 'LOGIN With Google',
    loadingBtn: 'Processing...',
    copyright: 'Copyright Sun* \u00A9 2025',
  },
  ja: {
    heroDesc1: 'SAA 2025の旅を始めましょう。',
    heroDesc2: 'ログインして探検しよう！',
    loginBtn: 'Googleでログイン',
    loadingBtn: '処理中...',
    copyright: '著作権 Sun* \u00A9 2025',
  },
};

export function getLocale(cookieValue?: string): Locale {
  if (cookieValue && LOCALES.includes(cookieValue as Locale)) {
    return cookieValue as Locale;
  }
  return 'vi';
}
