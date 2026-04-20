'use client';

import { useState } from 'react';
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
import {
  MOCK_KUDOS,
  MOCK_HIGHLIGHTED_KUDOS,
  MOCK_USER_STATS,
  MOCK_HASHTAGS,
  MOCK_DEPARTMENTS,
  MOCK_RECENT_GIFT_RECIPIENTS,
  MOCK_SPOTLIGHT_NAMES,
  MOCK_TOTAL_KUDOS_COUNT,
} from '@/data/kudos-mock';
import { getTranslation, type Locale } from '@/i18n/translations';
import { I18nProvider } from '@/i18n/I18nProvider';

interface KudosPageClientProps {
  initialLocale: Locale;
  user: {
    email: string;
    avatarUrl?: string;
    name?: string;
  };
}

export function KudosPageClient({ initialLocale, user }: KudosPageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [isWriteKudoOpen, setIsWriteKudoOpen] = useState(false);
  const t = getTranslation(locale);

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
      <HighlightKudos
        title={t.highlightTitle}
        kudos={MOCK_HIGHLIGHTED_KUDOS}
        hashtags={MOCK_HASHTAGS}
        departments={MOCK_DEPARTMENTS}
        hashtagLabel={t.hashtagFilter}
        departmentLabel={t.departmentFilter}
        copyLinkText={t.copyLink}
      />

      {/* Spotlight Board */}
      <SpotlightBoard
        title={t.spotlightTitle}
        totalCount={MOCK_TOTAL_KUDOS_COUNT}
        names={MOCK_SPOTLIGHT_NAMES}
      />

      {/* Feed + Sidebar */}
      <div className="flex flex-col gap-8 px-[var(--spacing-page-x-mobile)] pb-16 md:px-[var(--spacing-page-x-tablet)] lg:flex-row lg:gap-10 lg:px-[var(--spacing-page-x)] lg:pb-24">
        {/* Feed (left) */}
        <div className="min-w-0 flex-1">
          <KudosFeed
            title={t.allKudosTitle}
            kudos={MOCK_KUDOS}
            copyLinkText={t.copyLink}
          />
        </div>

        {/* Sidebar (right) */}
        <KudosSidebar
          stats={MOCK_USER_STATS}
          statsLabels={{
            kudosReceived: t.statsKudosReceived,
            kudosSent: t.statsKudosSent,
            heartsReceived: t.statsHeartsReceived,
            secretBoxOpened: t.statsSecretBoxOpened,
            secretBoxPending: t.statsSecretBoxPending,
          }}
          openSecretBoxText={t.openSecretBox}
          recentGiftsTitle={t.recentGiftsTitle}
          recentRecipients={MOCK_RECENT_GIFT_RECIPIENTS}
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
