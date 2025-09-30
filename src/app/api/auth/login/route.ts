import { NextRequest, NextResponse } from 'next/server';
import bcryptjs from 'bcryptjs';

import { readDB } from '@/lib/jsonDb';
import { STORAGE_KEYS, REFRESH_SECRET, JWT_SECRET } from '@/constants/storage';
import { SignJWT } from 'jose';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, password } = body;

    const db = await readDB();
    const user = db.users?.find((u: any) => u.name === name);
    if (!user) return NextResponse.json({ message: 'Користувач не знайдений' }, { status: 401 });

    const match = await bcryptjs.compare(password, user.password);
    if (!match) return NextResponse.json({ message: 'Невірний пароль' }, { status: 401 });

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
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Помилка сервера' }, { status: 500 });
  }
}
