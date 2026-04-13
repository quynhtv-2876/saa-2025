import Image from 'next/image';
import type { Award } from '@/data/awards';

export function AwardDetailCard({
  award,
  qtyLabel,
  prizeLabel,
}: {
  award: Award;
  qtyLabel: string;
  prizeLabel: string;
}) {
  return (
    <section id={award.slug} className="scroll-mt-[100px]">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
        {/* Image */}
        <div className="mx-auto w-full max-w-[336px] shrink-0 lg:mx-0">
          <div
            className="relative aspect-square w-full overflow-hidden rounded-[24px] border-[0.955px] border-[var(--color-text-gold)]"
            style={{ boxShadow: 'var(--shadow-card-image)' }}
          >
            <Image
              src={award.imageSrc}
              alt=""
              fill
              className="object-cover mix-blend-screen"
              sizes="(max-width: 1024px) 336px, 336px"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Image
                src={award.nameImageSrc}
                alt={award.title}
                width={250}
                height={125}
                className="h-auto w-3/4 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-center gap-6">
          {/* Title */}
          <h3 className="font-[family-name:var(--font-montserrat)] text-[28px] font-bold text-white lg:text-[36px]">
            {award.title}
          </h3>

          {/* Description */}
          <p className="font-[family-name:var(--font-montserrat)] text-sm font-bold leading-relaxed tracking-[0.5px] text-white lg:text-base" style={{ textAlign: 'justify' }}>
            {award.fullDescription}
          </p>

          {/* Quantity */}
          <div className="flex flex-col gap-1">
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white/70">
              {qtyLabel}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-montserrat)] text-[32px] font-bold text-[var(--color-text-gold)]">
                {award.quantity}
              </span>
              {award.unit && (
                <span className="font-[family-name:var(--font-montserrat)] text-sm font-normal text-white/70">
                  {award.unit}
                </span>
              )}
            </div>
          </div>

          {/* Prize */}
          <div className="flex flex-col gap-1">
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white/70">
              {prizeLabel}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-montserrat)] text-[32px] font-bold text-[var(--color-text-gold)]">
                {award.prizeValue}
              </span>
              <span className="font-[family-name:var(--font-montserrat)] text-sm font-normal text-white/70">
                {award.prizeNote}
              </span>
            </div>
            {award.prizeValue2 && (
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-montserrat)] text-[32px] font-bold text-[var(--color-text-gold)]">
                  {award.prizeValue2}
                </span>
                <span className="font-[family-name:var(--font-montserrat)] text-sm font-normal text-white/70">
                  {award.prizeNote2}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
