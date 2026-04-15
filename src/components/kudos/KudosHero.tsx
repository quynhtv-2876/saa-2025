import Image from 'next/image';

export function KudosHero({
  title,
  subtitle,
  inputPlaceholder,
  searchPlaceholder,
  onInputClick,
}: {
  title: string;
  subtitle: string;
  inputPlaceholder: string;
  searchPlaceholder: string;
  onInputClick?: () => void;
}) {
  return (
    <section className="relative flex flex-col items-center gap-6 px-[var(--spacing-page-x-mobile)] pb-12 pt-28 md:px-[var(--spacing-page-x-tablet)] md:pb-16 md:pt-32 lg:px-[var(--spacing-page-x)] lg:pb-20 lg:pt-36">
      {/* Background glow effect */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFEA9E] opacity-[0.04] blur-[100px]" />
      </div>

      {/* Logo */}
      <Image
        src="/assets/login/saa-logo.png"
        alt="SAA 2025"
        width={80}
        height={74}
        className="relative z-[1] h-[74px] w-20 object-contain"
      />

      {/* Title */}
      <div className="relative z-[1] flex flex-col items-center gap-2 text-center">
        <h1 className="font-[family-name:var(--font-montserrat)] text-[36px] font-extrabold leading-tight tracking-[-0.5px] text-white md:text-[48px] lg:text-[56px]">
          {title}
        </h1>
        <p className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white/70 md:text-base">
          {subtitle}
        </p>
      </div>

      {/* Input bar */}
      <button onClick={onInputClick} className="relative z-[1] flex w-full max-w-[600px] items-center gap-3 rounded-full bg-white/[0.08] px-5 py-3.5 text-left transition-colors hover:bg-white/[0.12]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-white/40"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        <span className="font-[family-name:var(--font-montserrat)] text-sm font-normal text-white/40">
          {inputPlaceholder}
        </span>
      </button>

      {/* Search bar */}
      <div className="relative z-[1] flex w-full max-w-[600px] items-center gap-3 rounded-full bg-white/[0.08] px-5 py-3">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-white/40"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          placeholder={searchPlaceholder}
          className="w-full bg-transparent font-[family-name:var(--font-montserrat)] text-sm font-normal text-white placeholder:text-white/40 focus:outline-none"
        />
      </div>
    </section>
  );
}
