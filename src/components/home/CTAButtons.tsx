'use client';

import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon';

export function CTAButtons({
  aboutAwardsText,
  aboutKudosText,
}: {
  aboutAwardsText: string;
  aboutKudosText: string;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 lg:gap-10">
      <Link
        href="/awards"
        className="group flex h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-btn-login)] font-[family-name:var(--font-montserrat)] text-sm font-bold text-[var(--color-text-dark)] transition-all sm:h-[52px] sm:w-[240px] sm:text-base lg:h-[60px] lg:w-[276px] lg:text-[22px] [@media(hover:hover)]:hover:border [@media(hover:hover)]:hover:border-[var(--color-btn-outline-border)] [@media(hover:hover)]:hover:bg-transparent [@media(hover:hover)]:hover:text-[var(--color-text-gold)]"
      >
        {aboutAwardsText}
        <ArrowRightIcon className="h-5 w-5 lg:h-6 lg:w-6" />
      </Link>
      <Link
        href="/kudos"
        className="group flex h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--color-btn-outline-border)] font-[family-name:var(--font-montserrat)] text-sm font-bold text-[var(--color-text-gold)] transition-all sm:h-[52px] sm:w-[240px] sm:text-base lg:h-[60px] lg:w-[276px] lg:text-[22px] [@media(hover:hover)]:hover:border-transparent [@media(hover:hover)]:hover:bg-[var(--color-btn-login)] [@media(hover:hover)]:hover:text-[var(--color-text-dark)]"
      >
        {aboutKudosText}
        <ArrowRightIcon className="h-5 w-5 lg:h-6 lg:w-6" />
      </Link>
    </div>
  );
}
