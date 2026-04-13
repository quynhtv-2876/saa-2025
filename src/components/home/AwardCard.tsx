import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon';
import type { Award } from '@/data/awards';

export function AwardCard({
  award,
  chiTietText,
}: {
  award: Award;
  chiTietText: string;
}) {
  return (
    <Link
      href={`/awards#${award.slug}`}
      className="group flex flex-col gap-4 transition-transform duration-300 [@media(hover:hover)]:hover:-translate-y-1"
    >
      {/* Image container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[24px] border-[0.955px] border-[var(--color-text-gold)]"
        style={{ boxShadow: 'var(--shadow-card-image)' }}
      >
        <Image
          src={award.imageSrc}
          alt=""
          fill
          className="object-cover mix-blend-screen"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src={award.nameImageSrc}
            alt={award.title}
            width={200}
            height={100}
            className="h-auto w-3/4 object-contain"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-normal text-[var(--color-text-gold)] lg:text-2xl">
        {award.title}
      </h3>

      {/* Description */}
      <p className="line-clamp-2 font-[family-name:var(--font-montserrat)] text-sm font-normal text-white lg:text-base">
        {award.description}
      </p>

      {/* Detail link */}
      <span className="flex items-center gap-1 font-[family-name:var(--font-montserrat)] text-sm font-medium text-white lg:text-base">
        {chiTietText}
        <ArrowRightIcon className="h-4 w-4" />
      </span>
    </Link>
  );
}
