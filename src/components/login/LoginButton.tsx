'use client';

import { useState } from 'react';
import { createClient } from '@/libs/supabase/client';
import { GoogleIcon } from '@/components/icons/GoogleIcon';
import { SpinnerIcon } from '@/components/icons/SpinnerIcon';
import { useTranslation } from '@/i18n/I18nProvider';

export function LoginButton({
  label,
  loadingLabel,
}: {
  label: string;
  loadingLabel: string;
}) {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (isLoading) return;
    setIsLoading(true);

    const supabase = createClient();
    const redirectTo = `${window.location.origin}/auth/callback`;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    });

    if (error) {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogin}
      disabled={isLoading}
      aria-label={t.ariaLoginGoogle}
      className="flex min-h-[44px] w-[246px] items-center justify-center gap-2 rounded bg-[var(--color-btn-login)] px-3 py-3 font-[family-name:var(--font-montserrat)] text-sm font-medium leading-5 text-[var(--color-text-dark)] transition-all hover:bg-[var(--color-btn-login-hover)] hover:shadow-[var(--shadow-btn-hover)] active:scale-[0.98] active:bg-[var(--color-btn-login-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-btn-login)] disabled:cursor-not-allowed disabled:opacity-70 md:w-[280px] md:rounded-md md:px-5 md:py-3.5 md:text-lg md:font-semibold md:leading-6 lg:w-[305px] lg:justify-start lg:rounded-lg lg:px-6 lg:py-4 lg:text-[22px] lg:font-bold lg:leading-7"
    >
      {isLoading ? (
        <>
          <span>{loadingLabel}</span>
          <SpinnerIcon className="h-6 w-6" />
        </>
      ) : (
        <>
          <span>{label}</span>
          <GoogleIcon className="h-6 w-6" />
        </>
      )}
    </button>
  );
}
