import { NextRequest, NextResponse } from 'next/server';
import { API_PATH_PREFIX } from '@/constants/paths';
import { STORAGE_KEYS } from '@/constants/storage';
import { ACCESS_COOKIE, TOKEN_TTL } from '@/constants/server-secrets';
import { verifyAccessToken, verifyRefreshToken, createAccessToken, type JwtUser } from '@/lib/jwt';

export async function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith(API_PATH_PREFIX)) return NextResponse.next();

  const authHeader = req.headers.get('authorization');
  const accessToken = authHeader?.split(' ')[1];
  const refreshToken = req.cookies.get(STORAGE_KEYS.REFRESH_TOKEN)?.value;

  if (!accessToken && !refreshToken) {
    console.log('Необхідно авторизуватися');
    return NextResponse.json({ message: 'Необхідно авторизуватися' }, { status: 401 });
  }

  try {
    const { payload } = await verifyAccessToken(accessToken!);
    const claims = payload as Partial<JwtUser>;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (req as any).user = claims;
    return NextResponse.next();
  } catch {
    if (refreshToken) {
      try {
        const { payload } = await verifyRefreshToken(refreshToken);
        const claims = payload as Partial<JwtUser>;
        if (!claims.id || !claims.name) {
          return NextResponse.json({ message: 'Недійсний refresh токен' }, { status: 401 });
        }

        const newAccessToken = await createAccessToken({
          id: claims.id,
          name: claims.name,
        });

        const response = NextResponse.next();
        response.headers.set('x-access-token', newAccessToken);
        // Also set a short-lived access cookie for SSR/fetch without localStorage
        response.cookies.set({
          name: ACCESS_COOKIE,
          value: newAccessToken,
          httpOnly: true,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
          maxAge: TOKEN_TTL.accessCookieSeconds,
          path: '/',
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (req as any).user = claims;
        return response;
      } catch {
        console.log('Недійсний refresh токен');
        return NextResponse.json({ message: 'Недійсний refresh токен' }, { status: 401 });
      }
    }
    console.log('Недійсний токен');
    return NextResponse.json({ message: 'Недійсний токен' }, { status: 401 });
  }
}

export const config = {
  matcher: ['/api/protected/:path*'],
};
