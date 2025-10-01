import fileToBase64 from '@/lib/fileToBase64';
import getPayload from '@/lib/getPayload';
import { addToCollection } from '@/lib/jsonDb';
import { saveBase64Image } from '@/lib/saveImage';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id: user_id } = await getPayload(req);

    const { name, lastname, img } = body;

    const url = await uploadPhoto(img);

    const user = await addToCollection(
      'users.profiles',
      { name, lastname, img: url },
      { ids: [user_id] }
    );
    return NextResponse.json({ user });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}

const uploadPhoto = async (image: string) => {
  try {
    let { publicPath } = saveBase64Image(image, {
      folder: 'public/profiles',
      prefix: 'ava',
      extension: 'png',
    });

    return publicPath;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Фотографію не завантажено';
    throw new Error(message);
  }
};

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
