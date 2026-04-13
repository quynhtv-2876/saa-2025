export function Footer({ copyright }: { copyright?: string }) {
  const text = copyright ?? 'Bản quyền thuộc về Sun* \u00A9 2025';

  return (
    <footer className="flex w-full items-center justify-center px-[var(--spacing-footer-x)] py-4 md:border-t md:border-[var(--color-divider)] md:py-[30px] lg:py-10">
      <span className="font-[family-name:var(--font-montserrat)] text-xs font-normal text-white md:font-[family-name:var(--font-montserrat-alt)] md:text-sm md:font-semibold lg:text-base lg:font-bold">
        {text}
      </span>
    </footer>
  );
}
