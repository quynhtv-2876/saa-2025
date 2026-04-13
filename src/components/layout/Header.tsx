import Image from 'next/image';

export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="fixed top-0 z-10 flex h-20 w-full items-center justify-between bg-[var(--color-header-bg)] px-[var(--spacing-page-x-mobile)] backdrop-blur-sm md:px-[var(--spacing-page-x-tablet)] lg:px-[var(--spacing-page-x)]">
      <Image
        src="/assets/login/saa-logo.png"
        alt="Sun Annual Awards 2025"
        width={52}
        height={48}
        className="h-11 w-12 object-contain md:h-12 md:w-[52px]"
        priority
      />
      <div className="flex items-center">
        {children}
      </div>
    </header>
  );
}
