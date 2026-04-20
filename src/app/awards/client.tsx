'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AuthHeaderNav } from '@/components/home/AuthHeaderNav';
import { SectionHeader } from '@/components/home/SectionHeader';
import { SunKudosSection } from '@/components/home/SunKudosSection';
import { WidgetButton } from '@/components/home/WidgetButton';
import { BottomNav } from '@/components/home/BottomNav';
import { AwardsHero } from '@/components/awards/AwardsHero';
import { AwardsScrollSpy } from '@/components/awards/AwardsScrollSpy';
import { AWARDS } from '@/data/awards';
import { getTranslation, type Locale } from '@/i18n/translations';
import { I18nProvider } from '@/i18n/I18nProvider';

interface AwardsPageClientProps {
  initialLocale: Locale;
  user: {
    email: string;
    avatarUrl?: string;
    name?: string;
  };
}

export function AwardsPageClient({ initialLocale, user }: AwardsPageClientProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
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
      <AwardsHero />

      {/* Content sections */}
      <div className="px-[var(--spacing-page-x-mobile)] md:px-[var(--spacing-page-x-tablet)] lg:px-[var(--spacing-page-x)]">
        {/* Section title */}
        <section className="pb-12 pt-16 lg:pb-16 lg:pt-24">
          <SectionHeader
            caption={t.sectionCaption}
            title={t.awardsTitle}
          />
        </section>

        {/* Awards 2-column layout */}
        <section className="pb-16 lg:pb-24">
          <AwardsScrollSpy
            awards={AWARDS}
            qtyLabel={t.awardQtyLabel}
            prizeLabel={t.awardPrizeLabel}
          />
        </section>

        {/* Kudos section */}
        <section className="pb-16 lg:pb-24">
          <SunKudosSection
            caption={t.kudosCaption}
            title={t.kudosTitle}
            description={t.kudosDesc}
            newLabel={t.kudosNew}
            buttonText={t.chiTiet}
          />
        </section>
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
    </div>
    </I18nProvider>
  );
}
