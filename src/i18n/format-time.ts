import type { Locale } from './translations';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;

export function formatTimeAgo(iso: string, locale: Locale, justNowLabel: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();

  if (diffMs < MINUTE) return justNowLabel;

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (diffMs < HOUR) return rtf.format(-Math.floor(diffMs / MINUTE), 'minute');
  if (diffMs < DAY) return rtf.format(-Math.floor(diffMs / HOUR), 'hour');
  if (diffMs < MONTH) return rtf.format(-Math.floor(diffMs / DAY), 'day');
  if (diffMs < YEAR) return rtf.format(-Math.floor(diffMs / MONTH), 'month');
  return rtf.format(-Math.floor(diffMs / YEAR), 'year');
}
