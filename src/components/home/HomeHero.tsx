import Image from 'next/image';

export function HomeHero({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative flex min-h-dvh flex-col px-[var(--spacing-page-x-mobile)] pt-[200px] md:px-[var(--spacing-page-x-tablet)] lg:px-[var(--spacing-page-x)] lg:pt-[184px]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/home/hero-bg.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0) 48.92%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[2] flex flex-col">
        {/* ROOT FURTHER logo */}
        <Image
          src="/assets/login/root-further.png"
          alt="ROOT FURTHER - Sun Annual Awards 2025"
          width={451}
          height={200}
          className="h-[109px] w-[247px] object-contain md:h-[155px] md:w-[350px] lg:h-[200px] lg:w-[451px]"
          priority
        />

        {/* Children slot: countdown, event info, CTA */}
        <div className="mt-8 flex flex-col gap-6 pl-0 md:mt-[60px] lg:mt-20 lg:pl-4">
          {children}
        </div>
      </div>
    </section>
  );
}
