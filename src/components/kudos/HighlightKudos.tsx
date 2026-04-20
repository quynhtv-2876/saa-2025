'use client';

import { useState, useCallback } from 'react';
import { KudoCard } from './KudoCard';
import { KudosFilters } from './KudosFilters';
import type { KudoPost } from '@/data/kudos-mock';
import { useTranslation } from '@/i18n/I18nProvider';

export function HighlightKudos({
  title,
  kudos,
  hashtags,
  departments,
  hashtagLabel,
  departmentLabel,
  copyLinkText,
}: {
  title: string;
  kudos: KudoPost[];
  hashtags: string[];
  departments: string[];
  hashtagLabel: string;
  departmentLabel: string;
  copyLinkText: string;
}) {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = kudos.length;

  const prev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % total);
  }, [total]);

  if (total === 0) return null;

  return (
    <section className="px-[var(--spacing-page-x-mobile)] pb-12 md:px-[var(--spacing-page-x-tablet)] md:pb-16 lg:px-[var(--spacing-page-x)] lg:pb-20">
      {/* Header row */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="font-[family-name:var(--font-montserrat)] text-[28px] font-extrabold tracking-[-0.25px] text-white md:text-[36px] lg:text-[48px]">
          {title}
        </h2>
        <KudosFilters
          hashtagLabel={hashtagLabel}
          departmentLabel={departmentLabel}
          hashtags={hashtags}
          departments={departments}
        />
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Arrow left */}
        <button
          onClick={prev}
          aria-label={t.ariaPrevious}
          className="absolute -left-3 top-1/2 z-[2] hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[var(--color-bg-dark)] text-white transition-colors hover:bg-white/10 lg:flex"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Card */}
        <div className="mx-auto max-w-[700px]">
          <KudoCard kudo={kudos[currentIndex]} copyLinkText={copyLinkText} />
        </div>

        {/* Arrow right */}
        <button
          onClick={next}
          aria-label={t.ariaNext}
          className="absolute -right-3 top-1/2 z-[2] hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[var(--color-bg-dark)] text-white transition-colors hover:bg-white/10 lg:flex"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Page indicator */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white/60">
          {currentIndex + 1}/{total}
        </span>
      </div>

      {/* Dot indicators (mobile) */}
      <div className="mt-3 flex items-center justify-center gap-1.5 lg:hidden">
        {kudos.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === currentIndex ? 'bg-[#FFEA9E]' : 'bg-white/20'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
