'use client';

import Image from 'next/image';
import { PencilIcon } from '@/components/icons/PencilIcon';

export function WidgetButton() {
  return (
    <button
      onClick={() => {
        // Placeholder for widget action
      }}
      aria-label="Quick actions"
      className="fixed bottom-6 right-6 z-20 hidden h-16 w-[105px] items-center justify-center gap-1.5 rounded-full bg-[var(--color-btn-login)] md:flex"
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
  );
}
