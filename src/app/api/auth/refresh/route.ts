import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify, SignJWT } from 'jose';
import { STORAGE_KEYS, JWT_SECRET, REFRESH_SECRET } from '@/constants/storage';

export async function POST(req: NextRequest) {
  try {
    const refreshToken = req.cookies.get(STORAGE_KEYS.REFRESH_TOKEN)?.value;
    if (!refreshToken) {
      return NextResponse.json({ message: 'Refresh токен відсутній' }, { status: 401 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let payload: any;
    try {
      const { payload: verifiedPayload } = await jwtVerify(
        refreshToken,
        new TextEncoder().encode(REFRESH_SECRET)
      );
      payload = verifiedPayload;
    } catch {
      return NextResponse.json({ message: 'Недійсний refresh токен' }, { status: 401 });
    }

    const newAccessToken = await new SignJWT({
      id: payload.id,
      name: payload.name,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('1h')
      .sign(new TextEncoder().encode(JWT_SECRET));

    return NextResponse.json({ token: newAccessToken });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 500 });
  }
}
