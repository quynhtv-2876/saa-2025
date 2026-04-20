'use client';

import { useEffect, useState, useCallback } from 'react';
import { AUTH_ERROR_MESSAGE_KEYS, isAuthErrorCode } from '@/types/auth';
import { useTranslation } from '@/i18n/I18nProvider';

export function ErrorToast({ errorCode }: { errorCode?: string }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (errorCode && isAuthErrorCode(errorCode)) {
      setMessage(t[AUTH_ERROR_MESSAGE_KEYS[errorCode]]);
      setVisible(true);

      const timer = setTimeout(dismiss, 5000);
      return () => clearTimeout(timer);
    }
  }, [errorCode, dismiss, t]);

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visible, dismiss]);

  if (!visible || !message) return null;

  return (
    <div
      role="alert"
      className="fixed left-1/2 top-24 z-30 -translate-x-1/2 rounded-lg bg-[var(--color-error)]/90 px-6 py-3 font-[family-name:var(--font-montserrat)] text-sm font-medium text-white shadow-lg backdrop-blur-sm animate-in fade-in slide-in-from-top-2"
    >
      {message}
    </div>
  );
}
