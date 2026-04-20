import { cookies } from 'next/headers';
import { getLocale, type Locale } from './translations';

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  return getLocale(cookieStore.get('locale')?.value);
}
