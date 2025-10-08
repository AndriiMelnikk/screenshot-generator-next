import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify, SignJWT } from 'jose';
import { API_PATH_PREFIX } from '@/constants/paths';
import { STORAGE_KEYS, JWT_SECRET, REFRESH_SECRET } from '@/constants/storage';

export async function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith(API_PATH_PREFIX)) return NextResponse.next();

  const authHeader = req.headers.get('authorization');
  const accessToken = authHeader?.split(' ')[1];
  const refreshToken = req.cookies.get(STORAGE_KEYS.REFRESH_TOKEN)?.value;

  if (!accessToken && !refreshToken) {
    console.log('Необхідно авторизуватися');
    return NextResponse.json({ message: 'Необхідно авторизуватися' }, { status: 401 });
  }

  const secretKey = new TextEncoder().encode(JWT_SECRET);
  const refreshSecretKey = new TextEncoder().encode(REFRESH_SECRET);

  try {
    const { payload } = await jwtVerify(accessToken!, secretKey);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (req as any).user = payload;
    return NextResponse.next();
  } catch {
    if (refreshToken) {
      try {
        const { payload: refreshPayload } = await jwtVerify(refreshToken, refreshSecretKey);

        const newAccessToken = await new SignJWT({
          id: refreshPayload.id,
          name: refreshPayload.name,
        })
          .setProtectedHeader({ alg: 'HS256' })
          .setExpirationTime('1h')
          .sign(secretKey);

        const response = NextResponse.next();
        response.headers.set('x-access-token', newAccessToken);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (req as any).user = refreshPayload;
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
