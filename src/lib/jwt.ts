import 'server-only';
import { SignJWT, jwtVerify } from 'jose';
import { JWT_SECRET, REFRESH_SECRET, TOKEN_TTL } from '@/constants/server-secrets';

export type JwtUser = { id: string; name: string };

const encoder = new TextEncoder();
const accessKey = encoder.encode(JWT_SECRET);
const refreshKey = encoder.encode(REFRESH_SECRET);

export async function createAccessToken(user: JwtUser): Promise<string> {
  return new SignJWT({ id: user.id, name: user.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime(TOKEN_TTL.access)
    .sign(accessKey);
}

export async function createRefreshToken(user: JwtUser): Promise<string> {
  return new SignJWT({ id: user.id, name: user.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime(TOKEN_TTL.refresh)
    .sign(refreshKey);
}

export async function verifyAccessToken(token: string) {
  return jwtVerify(token, accessKey);
}

export async function verifyRefreshToken(token: string) {
  return jwtVerify(token, refreshKey);
}


