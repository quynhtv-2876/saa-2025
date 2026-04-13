'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon';
import {
  LOCALES,
  LOCALE_LABELS,
  LOCALE_FLAGS,
  type Locale,
} from '@/i18n/translations';

export function LanguageSelector({
  currentLocale,
  onChange,
}: {
  currentLocale: Locale;
  onChange: (locale: Locale) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (locale: Locale) => {
    document.cookie = `locale=${locale}; path=/; max-age=${365 * 24 * 60 * 60}; samesite=lax`;
    onChange(locale);
    setIsOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chọn ngôn ngữ"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex cursor-pointer items-center gap-0.5 rounded px-2 py-1 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:gap-1 md:px-4 md:py-4"
      >
        <Image
          src={LOCALE_FLAGS[currentLocale]}
          alt={`${LOCALE_LABELS[currentLocale]} flag`}
          width={24}
          height={24}
          className="h-6 w-6"
        />
        <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white md:text-base md:font-bold">
          {LOCALE_LABELS[currentLocale]}
        </span>
        <ChevronDownIcon
          className={`h-6 w-6 text-white transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute right-0 top-full z-20 mt-1 overflow-hidden rounded-lg border border-[var(--color-divider)] bg-[var(--color-bg-dark)] shadow-lg"
        >
          {LOCALES.map((locale) => (
            <button
              key={locale}
              role="option"
              aria-selected={locale === currentLocale}
              onClick={() => handleSelect(locale)}
              className={`flex w-full items-center gap-2 px-4 py-2.5 text-left transition-colors hover:bg-white/10 ${
                locale === currentLocale ? 'bg-white/5' : ''
              }`}
            >
              <Image
                src={LOCALE_FLAGS[locale]}
                alt={`${LOCALE_LABELS[locale]} flag`}
                width={20}
                height={20}
                className="h-5 w-5"
              />
              <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white">
                {LOCALE_LABELS[locale]}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
