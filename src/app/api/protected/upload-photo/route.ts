import { NextRequest, NextResponse } from 'next/server';
import { saveBase64Image } from '@/lib/saveImage';

const uploadPhoto = async (image: string) => {
  try {
    const { publicPath } = saveBase64Image(image, {
      folder: 'public/photo',
      extension: 'png',
    });

    return publicPath;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Фотографію не завантажено';
    throw new Error(message);
  }
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { img } = body;

    const url = await uploadPhoto(img);

    console.log(url);

    return NextResponse.json({ url });
  } catch (err) {
    console.log(1);
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}
