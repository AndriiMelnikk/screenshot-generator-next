import { JWT_SECRET, REFRESH_SECRET, STORAGE_KEYS } from '@/constants/storage';
import { SignJWT } from 'jose';
import { NextResponse } from 'next/server';

type User = {
  id: string;
  name: string;
};

const SetToken = async (user: User) => {
  const accessToken = await new SignJWT({ id: user.id, name: user.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('1h')
    .sign(new TextEncoder().encode(JWT_SECRET));

  const refreshToken = await new SignJWT({ id: user.id, name: user.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(new TextEncoder().encode(REFRESH_SECRET));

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
  return response;
};

export default SetToken;
