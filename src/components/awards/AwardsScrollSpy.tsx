'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Award } from '@/data/awards';
import { AwardsSidebar } from './AwardsSidebar';
import { AwardDetailCard } from './AwardDetailCard';

export function AwardsScrollSpy({
  awards,
  qtyLabel,
  prizeLabel,
}: {
  awards: Award[];
  qtyLabel: string;
  prizeLabel: string;
}) {
  const [activeSlug, setActiveSlug] = useState(awards[0]?.slug ?? '');

  const handleItemClick = useCallback((slug: string) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    // On mount, check hash and scroll to matching section
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        setActiveSlug(hash);
      }
    }
  }, []);

  useEffect(() => {
    const slugs = awards.map((a) => a.slug);
    const elements = slugs
      .map((slug) => document.getElementById(slug))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry that is most visible
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          // Pick the one closest to top
          const sorted = visibleEntries.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
          const id = sorted[0].target.id;
          if (id) setActiveSlug(id);
        }
      },
      {
        rootMargin: '-100px 0px -50% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [awards]);

  return (
    <div className="flex gap-8 lg:gap-12">
      <AwardsSidebar
        awards={awards}
        activeSlug={activeSlug}
        onItemClick={handleItemClick}
      />
      <div className="flex flex-1 flex-col gap-16 lg:gap-20">
        {awards.map((award) => (
          <AwardDetailCard
            key={award.slug}
            award={award}
            qtyLabel={qtyLabel}
            prizeLabel={prizeLabel}
          />
        ))}
      </div>
    </div>
  );
}
