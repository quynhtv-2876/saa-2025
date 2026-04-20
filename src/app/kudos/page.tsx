import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from '@/libs/supabase/server';
import { getLocale, translations } from '@/i18n/translations';
import {
  fetchKudos,
  fetchUserStats,
  fetchHashtagNames,
  fetchDepartmentNames,
  fetchRecentGiftRecipients,
  fetchTotalKudosCount,
  fetchSpotlightNames,
} from '@/libs/kudos/fetch-kudos';
import { KudosPageClient } from './client';

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = getLocale(cookieStore.get('locale')?.value);
  const t = translations[locale];
  return { title: t.metaTitleKudos, description: t.metaDescription };
}

export default async function KudosPage() {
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

  const [kudos, userStats, hashtags, departments, recentGiftRecipients, totalKudosCount, spotlightNames] =
    await Promise.all([
      fetchKudos(),
      fetchUserStats(),
      fetchHashtagNames(),
      fetchDepartmentNames(),
      fetchRecentGiftRecipients(),
      fetchTotalKudosCount(),
      fetchSpotlightNames(),
    ]);

  return (
    <KudosPageClient
      initialLocale={locale}
      user={{
        email: user.email ?? '',
        avatarUrl,
        name,
      }}
      kudos={kudos}
      userStats={userStats}
      hashtags={hashtags}
      departments={departments}
      recentGiftRecipients={recentGiftRecipients}
      totalKudosCount={totalKudosCount}
      spotlightNames={spotlightNames}
    />
  );
}
