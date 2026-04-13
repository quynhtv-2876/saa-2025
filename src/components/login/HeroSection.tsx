import Image from 'next/image';

export function HeroSection({
  descLine1,
  descLine2,
  children,
}: {
  descLine1: string;
  descLine2: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative z-[3] flex min-h-dvh flex-col px-[var(--spacing-page-x-mobile)] pt-[252px] md:min-h-0 md:px-[var(--spacing-page-x-tablet)] md:pt-0 lg:px-[var(--spacing-page-x)] lg:pt-[184px]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/login/key-visual-bg.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      {/* Left gradient overlay — desktop only */}
      <div
        className="absolute inset-0 z-[1] hidden md:block"
        style={{
          background:
            'linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)',
        }}
      />

      {/* Bottom gradient overlay */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[3] flex flex-col md:mt-[180px] lg:mt-0">
        {/* ROOT FURTHER logo */}
        <Image
          src="/assets/login/root-further.png"
          alt="ROOT FURTHER - Sun Annual Awards 2025"
          width={451}
          height={200}
          className="h-[109px] w-[247px] object-contain md:h-[155px] md:w-[350px] lg:h-[200px] lg:w-[451px]"
          priority
        />

        {/* Content block */}
        <div className="mt-8 flex flex-col gap-6 pl-0 md:mt-[60px] lg:mt-20 lg:pl-4">
          {/* Description text */}
          <p className="max-w-[335px] font-[family-name:var(--font-montserrat)] text-sm font-light leading-5 tracking-[0.25px] text-white md:max-w-[400px] md:text-base md:font-medium md:leading-7 md:tracking-[0.35px] lg:max-w-[480px] lg:text-xl lg:font-bold lg:leading-10 lg:tracking-[0.5px]">
            {descLine1}
            <br />
            {descLine2}
          </p>

          {/* Login button slot */}
          {children}
        </div>
      </div>
    </section>
  );
}
