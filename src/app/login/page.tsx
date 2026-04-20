import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { LoginPageClient } from './client';
import { getLocale, translations } from '@/i18n/translations';

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = getLocale(cookieStore.get('locale')?.value);
  const t = translations[locale];
  return { title: t.metaTitleLogin, description: t.metaDescription };
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const cookieStore = await cookies();
  const locale = getLocale(cookieStore.get('locale')?.value);

  return <LoginPageClient initialLocale={locale} errorCode={error} />;
}
