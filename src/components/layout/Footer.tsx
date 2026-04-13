import Image from 'next/image';
import Link from 'next/link';

export function Footer({
  copyright,
  navLinks,
  showLogo,
}: {
  copyright?: string;
  navLinks?: Array<{ label: string; href: string }>;
  showLogo?: boolean;
}) {
  const text = copyright ?? 'Bản quyền thuộc về Sun* \u00A9 2025';

  if (navLinks && navLinks.length > 0) {
    return (
      <footer className="w-full border-t border-[var(--color-divider)] px-[var(--spacing-page-x-mobile)] py-6 md:px-[var(--spacing-page-x-tablet)] lg:px-[var(--spacing-page-x)] lg:py-10">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-8">
            {showLogo && (
              <Image
                src="/assets/login/saa-logo.png"
                alt="SAA 2025"
                width={40}
                height={37}
                className="h-[37px] w-10 object-contain"
              />
            )}
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <span className="font-[family-name:var(--font-montserrat)] text-xs font-normal text-white/50 md:text-sm">
            {text}
          </span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="flex w-full items-center justify-center px-[var(--spacing-footer-x)] py-4 md:border-t md:border-[var(--color-divider)] md:py-[30px] lg:py-10">
      <span className="font-[family-name:var(--font-montserrat)] text-xs font-normal text-white md:font-[family-name:var(--font-montserrat-alt)] md:text-sm md:font-semibold lg:text-base lg:font-bold">
        {text}
      </span>
    </footer>
  );
}
