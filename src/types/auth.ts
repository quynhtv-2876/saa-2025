export const AUTH_ERROR_CODES = {
  unauthorized: 'unauthorized',
  oauth_cancelled: 'oauth_cancelled',
  network: 'network',
  session_expired: 'session_expired',
} as const;

export type AuthErrorCode = (typeof AUTH_ERROR_CODES)[keyof typeof AUTH_ERROR_CODES];

export const AUTH_ERROR_MESSAGES: Record<AuthErrorCode, string> = {
  unauthorized: 'Vui lòng sử dụng email Sun* để đăng nhập.',
  oauth_cancelled: 'Đăng nhập đã bị hủy.',
  network: 'Không thể kết nối. Vui lòng thử lại.',
  session_expired: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
};

export function isAuthErrorCode(value: string): value is AuthErrorCode {
  return value in AUTH_ERROR_CODES;
}
