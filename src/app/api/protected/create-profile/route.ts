import fileToBase64 from '@/lib/fileToBase64';
import getPayload from '@/lib/getPayload';
import { addToCollection, deletePublicFile, updateCollection } from '@/lib/jsonDb';
import { saveBase64Image } from '@/lib/saveImage';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id: user_id } = await getPayload(req);

    const { name, lastname, img } = body;

    const url = await uploadPhoto(img);

    const profiles = await addToCollection(
      'users.profiles',
      { name, lastname, img: url },
      { ids: [user_id] }
    );
    return NextResponse.json({ profiles });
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

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id: user_id } = await getPayload(req);

    const { name, lastname, img, id: profile_id, old_img } = body;

    const url = await uploadPhoto(img);

    if (old_img) await deletePublicFile(old_img);

    const data = {
      ...(name && { name }),
      ...(lastname && { lastname }),
      ...(img && { img: url }),
    };

    await updateCollection('users.profiles', data, {
      ids: [user_id, profile_id],
    });

    return NextResponse.json({ profiles: '' });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}
