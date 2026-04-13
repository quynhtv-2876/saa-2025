'use client';

const SIZES = ['text-lg', 'text-base', 'text-sm', 'text-xs', 'text-base', 'text-lg'] as const;
const OPACITIES = ['opacity-100', 'opacity-80', 'opacity-60', 'opacity-70', 'opacity-90', 'opacity-50'] as const;

export function SpotlightBoard({
  title,
  totalCount,
  names,
}: {
  title: string;
  totalCount: number;
  names: string[];
}) {
  return (
    <section className="px-[var(--spacing-page-x-mobile)] pb-12 md:px-[var(--spacing-page-x-tablet)] md:pb-16 lg:px-[var(--spacing-page-x)] lg:pb-20">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:gap-4">
        <h2 className="font-[family-name:var(--font-montserrat)] text-[28px] font-extrabold tracking-[-0.25px] text-white md:text-[36px] lg:text-[48px]">
          {title}
        </h2>
        <span className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#FFEA9E] md:mb-1 md:text-xl">
          {totalCount} KUDOS
        </span>
      </div>

      {/* Name grid (simplified word cloud) */}
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-6 md:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 md:gap-x-6 md:gap-y-4">
          {names.map((name, i) => (
            <span
              key={name}
              className={`font-[family-name:var(--font-montserrat)] font-semibold text-white ${SIZES[i % SIZES.length]} ${OPACITIES[i % OPACITIES.length]} transition-colors hover:text-[#FFEA9E]`}
            >
              {name}
            </span>
          ))}
        </div>
        {/* Gradient overlay edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#00101A] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#00101A] to-transparent" />
      </div>
    </section>
  );
}
