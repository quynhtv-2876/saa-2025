import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from '@/libs/supabase/server';
import { getLocale } from '@/i18n/translations';
import { AwardsPageClient } from './client';

export const metadata: Metadata = {
  title: 'Hệ thống giải | SAA 2025',
  description: 'Sun Annual Awards 2025 - Hệ thống giải thưởng',
};

export default async function AwardsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const cookieStore = await cookies();
  const locale = getLocale(cookieStore.get('locale')?.value);

  const avatarUrl = user.user_metadata?.avatar_url as string | undefined;
  const name = (user.user_metadata?.full_name ?? user.user_metadata?.name ?? user.email?.split('@')[0]) as string | undefined;

  return (
    <AwardsPageClient
      initialLocale={locale}
      user={{
        email: user.email ?? '',
        avatarUrl,
        name,
      }}
    />
  );
}
