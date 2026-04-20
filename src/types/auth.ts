import type { TranslationStrings } from '@/i18n/translations';

export const AUTH_ERROR_CODES = {
  unauthorized: 'unauthorized',
  oauth_cancelled: 'oauth_cancelled',
  network: 'network',
  session_expired: 'session_expired',
} as const;

export type AuthErrorCode = (typeof AUTH_ERROR_CODES)[keyof typeof AUTH_ERROR_CODES];

export const AUTH_ERROR_MESSAGE_KEYS: Record<AuthErrorCode, keyof TranslationStrings> = {
  unauthorized: 'authErrorUnauthorized',
  oauth_cancelled: 'authErrorOauthCancelled',
  network: 'authErrorNetwork',
  session_expired: 'authErrorSessionExpired',
};

export function isAuthErrorCode(value: string): value is AuthErrorCode {
  return value in AUTH_ERROR_CODES;
}
