import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { LoginPageClient } from './client';
import { getLocale } from '@/i18n/translations';

export const metadata: Metadata = {
  title: 'Đăng nhập | SAA 2025',
  description: 'Đăng nhập vào Sun Annual Awards 2025',
};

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
