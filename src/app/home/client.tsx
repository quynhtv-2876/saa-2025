'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AuthHeaderNav } from '@/components/home/AuthHeaderNav';
import { HomeHero } from '@/components/home/HomeHero';
import { Countdown } from '@/components/home/Countdown';
import { EventInfo } from '@/components/home/EventInfo';
import { CTAButtons } from '@/components/home/CTAButtons';
import { ContentBlock } from '@/components/home/ContentBlock';
import { SectionHeader } from '@/components/home/SectionHeader';
import { AwardGrid } from '@/components/home/AwardGrid';
import { SunKudosSection } from '@/components/home/SunKudosSection';
import { WidgetButton } from '@/components/home/WidgetButton';
import { BottomNav } from '@/components/home/BottomNav';
import { AWARDS } from '@/data/awards';
import { getTranslation, type Locale } from '@/i18n/translations';
import { I18nProvider } from '@/i18n/I18nProvider';

interface HomepageClientProps {
  initialLocale: Locale;
  user: {
    email: string;
    avatarUrl?: string;
    name?: string;
  };
}

export function HomepageClient({ initialLocale, user }: HomepageClientProps) {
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
      <HomeHero>
        <Countdown
          comingSoonText={t.comingSoon}
          daysLabel={t.days}
          hoursLabel={t.hours}
          minutesLabel={t.minutes}
        />
        <EventInfo
          dateText={t.eventDate}
          locationText={t.eventLocation}
          broadcastText={t.eventBroadcast}
        />
        <CTAButtons
          aboutAwardsText={t.aboutAwards}
          aboutKudosText={t.aboutKudos}
        />
      </HomeHero>

      {/* Content sections */}
      <div className="px-[var(--spacing-page-x-mobile)] md:px-[var(--spacing-page-x-tablet)] lg:px-[var(--spacing-page-x)]">
        {/* Root Further content */}
        <ContentBlock
          content={t.rootFurtherContent}
          quote={t.rootFurtherQuote}
        />

        {/* Awards section */}
        <section className="pb-16 lg:pb-24">
          <div className="mb-8 lg:mb-12">
            <SectionHeader
              caption={t.sectionCaption}
              title={t.sectionTitle}
            />
            <p className="mt-3 max-w-[600px] font-[family-name:var(--font-montserrat)] text-sm font-normal text-white/70 lg:text-base">
              {t.sectionDesc}
            </p>
          </div>
          <AwardGrid awards={AWARDS} chiTietText={t.chiTiet} />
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
