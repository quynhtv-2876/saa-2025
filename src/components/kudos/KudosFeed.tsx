'use client';

import { KudoCard } from './KudoCard';
import type { KudoPost } from '@/data/kudos-mock';

export function KudosFeed({
  title,
  kudos,
  copyLinkText,
}: {
  title: string;
  kudos: KudoPost[];
  copyLinkText: string;
}) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-[family-name:var(--font-montserrat)] text-[28px] font-extrabold tracking-[-0.25px] text-white md:text-[36px] lg:text-[48px]">
        {title}
      </h2>
      <div className="flex flex-col gap-4">
        {kudos.map((kudo) => (
          <KudoCard key={kudo.id} kudo={kudo} copyLinkText={copyLinkText} />
        ))}
      </div>
    </section>
  );
}
