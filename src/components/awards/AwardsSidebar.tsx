'use client';

import type { Award } from '@/data/awards';

export function AwardsSidebar({
  awards,
  activeSlug,
  onItemClick,
}: {
  awards: Award[];
  activeSlug: string;
  onItemClick: (slug: string) => void;
}) {
  return (
    <nav className="hidden w-[178px] shrink-0 lg:block">
      <div className="sticky top-[100px] flex flex-col gap-1">
        {awards.map((award) => {
          const isActive = activeSlug === award.slug;
          return (
            <button
              key={award.slug}
              onClick={() => onItemClick(award.slug)}
              className={`flex items-center gap-2 rounded-sm px-3 py-2 text-left font-[family-name:var(--font-montserrat)] text-sm font-medium transition-colors ${
                isActive
                  ? 'border-l-2 border-[#FFEA9E] text-[#FFEA9E]'
                  : 'border-l-2 border-transparent text-white hover:bg-white/10'
              }`}
            >
              <span
                className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                  isActive ? 'bg-[#FFEA9E]' : 'bg-white/50'
                }`}
              />
              {award.title}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
