'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { PencilIcon } from '@/components/icons/PencilIcon';
import { useTranslation } from '@/i18n/I18nProvider';

export function WidgetButton() {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleWriteKudo = useCallback(() => {
    setIsOpen(false);
    if (pathname === '/kudos') {
      window.dispatchEvent(new CustomEvent('saa:open-write-kudo'));
    } else {
      router.push('/kudos?write=1');
    }
  }, [pathname, router]);

  const handleBackToTop = useCallback(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div ref={containerRef} className="fixed bottom-6 right-6 z-20 hidden md:block">
      {/* Menu */}
      {isOpen && (
        <div
          role="menu"
          className="absolute bottom-[76px] right-0 flex min-w-[200px] flex-col overflow-hidden rounded-lg border border-[var(--color-divider)] bg-[var(--color-bg-dark)] shadow-lg"
        >
          <button
            role="menuitem"
            onClick={handleWriteKudo}
            className="flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/10"
          >
            <PencilIcon className="h-5 w-5 text-[var(--color-text-gold)]" />
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
              {t.widgetWriteKudo}
            </span>
          </button>
          <button
            role="menuitem"
            onClick={handleBackToTop}
            className="flex items-center gap-3 border-t border-[var(--color-divider)] px-4 py-3 text-left transition-colors hover:bg-white/10"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--color-text-gold)]"
              aria-hidden="true"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white">
              {t.widgetBackToTop}
            </span>
          </button>
        </div>
      )}

      {/* Trigger */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-label={t.ariaQuickActions}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="flex h-16 w-[105px] items-center justify-center gap-1.5 rounded-full bg-[var(--color-btn-login)] transition-transform hover:scale-105 active:scale-95"
        style={{ boxShadow: 'var(--shadow-widget)' }}
      >
        <PencilIcon className="h-5 w-5 text-[var(--color-text-dark)]" />
        <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-[var(--color-text-dark)]">
          /
        </span>
        <Image
          src="/assets/login/saa-logo.png"
          alt="SAA"
          width={24}
          height={22}
          className="h-[22px] w-6 object-contain"
        />
      </button>
    </div>
  );
}
