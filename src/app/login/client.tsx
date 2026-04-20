'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/login/HeroSection';
import { LoginButton } from '@/components/login/LoginButton';
import { ErrorToast } from '@/components/login/ErrorToast';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { getTranslation, type Locale } from '@/i18n/translations';
import { I18nProvider } from '@/i18n/I18nProvider';

export function LoginPageClient({
  initialLocale,
  errorCode,
}: {
  initialLocale: Locale;
  errorCode?: string;
}) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const t = getTranslation(locale);

  return (
    <I18nProvider locale={locale} onLocaleChange={setLocale}>
    <div className="relative h-dvh overflow-hidden bg-[var(--color-bg-dark)]">
      <Header>
        <LanguageSelector currentLocale={locale} />
      </Header>

      <HeroSection descLine1={t.heroDesc1} descLine2={t.heroDesc2}>
        <LoginButton label={t.loginBtn} loadingLabel={t.loadingBtn} />
      </HeroSection>

      <div className="absolute bottom-0 left-0 right-0 z-[4]">
        <Footer copyright={t.copyright} />
      </div>

      <ErrorToast errorCode={errorCode} />
    </div>
    </I18nProvider>
  );
}
