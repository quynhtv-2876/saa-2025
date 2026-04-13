import Image from 'next/image';

export function AwardsHero() {
  return (
    <section className="relative flex h-[400px] flex-col items-center justify-center md:h-[480px] lg:h-[547px]">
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
            'linear-gradient(0deg, #00101A -4.23%, rgba(0,19,32,0) 52.79%)',
        }}
      />

      {/* ROOT FURTHER branding */}
      <div className="relative z-[2] flex flex-col items-center">
        <Image
          src="/assets/login/root-further.png"
          alt="ROOT FURTHER - Sun Annual Awards 2025"
          width={451}
          height={200}
          className="h-[109px] w-[247px] object-contain md:h-[155px] md:w-[350px] lg:h-[200px] lg:w-[451px]"
          priority
        />
      </div>
    </section>
  );
}
