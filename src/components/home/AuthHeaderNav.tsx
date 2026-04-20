'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { BellIcon } from '@/components/icons/BellIcon';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import type { Locale, TranslationStrings } from '@/i18n/translations';
import { useTranslation } from '@/i18n/I18nProvider';

const NAV_ITEMS: Array<{ labelKey: keyof TranslationStrings; href: string }> = [
  { labelKey: 'navAboutSAA', href: '/home' },
  { labelKey: 'navAwards', href: '/awards' },
  { labelKey: 'navKudos', href: '/kudos' },
];

export function AuthHeaderNav({
  userAvatarUrl,
  userName,
  locale,
}: {
  userAvatarUrl?: string;
  userName?: string;
  locale: Locale;
}) {
  const { t } = useTranslation();
  const pathname = usePathname();

  const initial = userName
    ? userName.charAt(0).toUpperCase()
    : '?';

  return (
    <div className="flex items-center gap-2 md:gap-4 lg:gap-6">
      {/* Nav links — hidden on mobile */}
      <nav className="hidden items-center gap-1 md:flex lg:gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-sm px-3 py-2 font-[family-name:var(--font-montserrat)] text-sm font-bold tracking-[0.1px] transition-colors ${
                isActive
                  ? 'text-[var(--color-nav-active)] [text-shadow:0_0_8px_rgba(255,234,158,0.5)]'
                  : 'text-white hover:bg-[var(--color-nav-hover)]'
              }`}
            >
              {t[item.labelKey]}
              {isActive && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[var(--color-nav-active)]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bell */}
      <button
        className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
        aria-label={t.ariaNotifications}
      >
        <BellIcon className="h-5 w-5" />
      </button>

      {/* Language selector */}
      <LanguageSelector currentLocale={locale} />

      {/* User avatar */}
      <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-btn-outline-border)] bg-[var(--color-bg-dark)]">
        {userAvatarUrl ? (
          <Image
            src={userAvatarUrl}
            alt={userName ?? 'User avatar'}
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
            {initial}
          </span>
        )}
      </div>
    </div>
  );
}
