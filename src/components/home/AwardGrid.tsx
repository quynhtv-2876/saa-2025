import { AwardCard } from './AwardCard';
import type { Award } from '@/data/awards';

export function AwardGrid({
  awards,
  chiTietText,
}: {
  awards: Award[];
  chiTietText: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3 lg:gap-8">
      {awards.map((award) => (
        <AwardCard key={award.slug} award={award} chiTietText={chiTietText} />
      ))}
    </div>
  );
}
