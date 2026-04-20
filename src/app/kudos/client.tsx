'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AuthHeaderNav } from '@/components/home/AuthHeaderNav';
import { WidgetButton } from '@/components/home/WidgetButton';
import { BottomNav } from '@/components/home/BottomNav';
import { KudosHero } from '@/components/kudos/KudosHero';
import { HighlightKudos } from '@/components/kudos/HighlightKudos';
import { SpotlightBoard } from '@/components/kudos/SpotlightBoard';
import { KudosFeed } from '@/components/kudos/KudosFeed';
import { KudosSidebar } from '@/components/kudos/KudosSidebar';
import { WriteKudoDialog } from '@/components/kudos/WriteKudoDialog';
import type { KudoPost, UserStats, RecentGiftRecipient } from '@/data/kudos-mock';
import { getTranslation, type Locale } from '@/i18n/translations';
import { I18nProvider } from '@/i18n/I18nProvider';

interface KudosPageClientProps {
  initialLocale: Locale;
  user: {
    email: string;
    avatarUrl?: string;
    name?: string;
  };
  kudos: KudoPost[];
  userStats: UserStats;
  hashtags: string[];
  departments: string[];
  recentGiftRecipients: RecentGiftRecipient[];
  totalKudosCount: number;
  spotlightNames: string[];
}

export function KudosPageClient({
  initialLocale,
  user,
  kudos,
  userStats,
  hashtags,
  departments,
  recentGiftRecipients,
  totalKudosCount,
  spotlightNames,
}: KudosPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [isWriteKudoOpen, setIsWriteKudoOpen] = useState(false);
  const t = getTranslation(locale);

  // Auto-open dialog when navigated with ?write=1 (from WidgetButton on other pages)
  useEffect(() => {
    if (searchParams.get('write') === '1') {
      setIsWriteKudoOpen(true);
      router.replace('/kudos');
    }
  }, [searchParams, router]);

  // Listen to custom event from WidgetButton on same page
  useEffect(() => {
    function handleOpen() { setIsWriteKudoOpen(true); }
    window.addEventListener('saa:open-write-kudo', handleOpen);
    return () => window.removeEventListener('saa:open-write-kudo', handleOpen);
  }, []);

  const highlightedKudos = kudos.filter((k) => k.isHighlighted);

  const footerNavLinks = [
    { label: t.navAboutSAA, href: '/home' },
    { label: t.navAwards, href: '/awards' },
    { label: t.navKudos, href: '/kudos' },
    { label: t.navRules, href: '/rules' },
  ];

  return (
    <I18nProvider locale={locale} onLocaleChange={setLocale}>
    <div className="relative min-h-dvh bg-[var(--color-bg-dark)]">
      {/* Header */}
      <Header>
        <AuthHeaderNav
          userAvatarUrl={user.avatarUrl}
          userName={user.name}
          locale={locale}
        />
      </Header>

      {/* Hero */}
      <KudosHero
        title={t.kudosHeroTitle}
        subtitle={t.kudosHeroSubtitle}
        inputPlaceholder={t.kudosInputPlaceholder}
        searchPlaceholder={t.kudosSearchPlaceholder}
        onInputClick={() => setIsWriteKudoOpen(true)}
      />

      {/* Highlight Kudos */}
      {highlightedKudos.length > 0 && (
        <HighlightKudos
          title={t.highlightTitle}
          kudos={highlightedKudos}
          hashtags={hashtags}
          departments={departments}
          hashtagLabel={t.hashtagFilter}
          departmentLabel={t.departmentFilter}
          copyLinkText={t.copyLink}
        />
      )}

      {/* Spotlight Board */}
      <SpotlightBoard
        title={t.spotlightTitle}
        totalCount={totalKudosCount}
        names={spotlightNames}
      />

      {/* Feed + Sidebar */}
      <div className="flex flex-col gap-8 px-[var(--spacing-page-x-mobile)] pb-16 md:px-[var(--spacing-page-x-tablet)] lg:flex-row lg:gap-10 lg:px-[var(--spacing-page-x)] lg:pb-24">
        {/* Feed (left) */}
        <div className="min-w-0 flex-1">
          <KudosFeed
            title={t.allKudosTitle}
            kudos={kudos}
            copyLinkText={t.copyLink}
          />
        </div>

        {/* Sidebar (right) */}
        <KudosSidebar
          stats={userStats}
          statsLabels={{
            kudosReceived: t.statsKudosReceived,
            kudosSent: t.statsKudosSent,
            heartsReceived: t.statsHeartsReceived,
            secretBoxOpened: t.statsSecretBoxOpened,
            secretBoxPending: t.statsSecretBoxPending,
          }}
          openSecretBoxText={t.openSecretBox}
          recentGiftsTitle={t.recentGiftsTitle}
          recentRecipients={recentGiftRecipients}
        />
      </div>

      {/* Footer */}
      <Footer
        copyright={t.copyright}
        navLinks={footerNavLinks}
        showLogo
      />

      {/* Widget */}
      <WidgetButton />

      {/* Mobile bottom nav */}
      <BottomNav />

      {/* Write Kudo Dialog */}
      <WriteKudoDialog
        isOpen={isWriteKudoOpen}
        onClose={() => setIsWriteKudoOpen(false)}
        translations={t}
      />
    </div>
    </I18nProvider>
  );
}
