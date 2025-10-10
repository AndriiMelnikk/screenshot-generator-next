import { STORAGE_KEYS } from '@/constants/storage';
import { NextResponse } from 'next/server';
import { ACCESS_COOKIE, TOKEN_TTL } from '@/constants/server-secrets';
import { createAccessToken, createRefreshToken } from '@/lib/jwt';

type User = {
  id: string;
  name: string;
};

const SetToken = async (user: User) => {
  const accessToken = await createAccessToken(user);
  const refreshToken = await createRefreshToken(user);

  const response = NextResponse.json({ token: accessToken });

  response.cookies.set({
    name: STORAGE_KEYS.REFRESH_TOKEN,
    value: refreshToken,
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60,
  });

  response.cookies.set({
    name: ACCESS_COOKIE,
    value: accessToken,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: TOKEN_TTL.accessCookieSeconds,
    path: '/',
  });

  return response;
};

export default SetToken;
