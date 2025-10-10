import { NextRequest, NextResponse } from 'next/server';
import { STORAGE_KEYS } from '@/constants/storage';
import { ACCESS_COOKIE, TOKEN_TTL } from '@/constants/server-secrets';
import { createAccessToken, verifyRefreshToken, type JwtUser } from '@/lib/jwt';

export async function POST(req: NextRequest) {
  try {
    const refreshToken = req.cookies.get(STORAGE_KEYS.REFRESH_TOKEN)?.value;
    if (!refreshToken) {
      return NextResponse.json({ message: 'Refresh токен відсутній' }, { status: 401 });
    }

    try {
      const { payload } = await verifyRefreshToken(refreshToken);
      const claims = payload as Partial<JwtUser>;
      if (!claims.id || !claims.name) {
        return NextResponse.json({ message: 'Недійсний refresh токен' }, { status: 401 });
      }

      const newAccessToken = await createAccessToken({ id: claims.id, name: claims.name });

      const res = NextResponse.json({ token: newAccessToken });
      res.cookies.set({
        name: ACCESS_COOKIE,
        value: newAccessToken,
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: TOKEN_TTL.accessCookieSeconds,
        path: '/',
      });
      return res;
    } catch {
      return NextResponse.json({ message: 'Недійсний refresh токен' }, { status: 401 });
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 500 });
  }
}
