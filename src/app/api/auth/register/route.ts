import { addToCollection } from '@/lib/jsonDb';
import SetToken from '@/lib/setToken';
import bcrypt from 'bcryptjs';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, password } = body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await addToCollection(
      'users',
      { name, password: hashedPassword },
      { uniqueFields: ['name'] }
    );

    const response = SetToken({ id: user.id, name: user.name });

    return response;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}

//  try {
//     const refreshToken = req.cookies.get(STORAGE_KEYS.REFRESH_TOKEN)?.value;
//     if (!refreshToken) {
//       return NextResponse.json({ message: 'Refresh токен відсутній' }, { status: 401 });
//     }

//     let payload: any;
//     try {
//       const { payload: verifiedPayload } = await jwtVerify(
//         refreshToken,
//         new TextEncoder().encode(REFRESH_SECRET)
//       );
//       payload = verifiedPayload;
//     } catch {
//       return NextResponse.json({ message: 'Недійсний refresh токен' }, { status: 401 });
//     }

//     const newAccessToken = await new SignJWT({
//       id: payload.id,
//       name: payload.name,
//     })
//       .setProtectedHeader({ alg: 'HS256' })
//       .setExpirationTime('1h')
//       .sign(new TextEncoder().encode(JWT_SECRET));

//     return NextResponse.json({ token: newAccessToken });
//   } catch (err) {
//     console.error('Refresh error:', err);
//     return NextResponse.json({ message: 'Помилка сервера' }, { status: 500 });
//   }
