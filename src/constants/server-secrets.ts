import 'server-only';

export const ACCESS_COOKIE = 'access-token';

const jwtSecret = process.env.JWT_SECRET;
const refreshSecret = process.env.REFRESH_SECRET;

if (!jwtSecret || !refreshSecret) {
  throw new Error('JWT secrets are not configured. Set JWT_SECRET and REFRESH_SECRET in the environment.');
}

export const JWT_SECRET = jwtSecret;
export const REFRESH_SECRET = refreshSecret;

export const TOKEN_TTL = {
  access: '1h',
  refresh: '7d',
  accessCookieSeconds: 15 * 60,
} as const;


