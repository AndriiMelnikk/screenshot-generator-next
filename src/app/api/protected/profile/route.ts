import { COLLECTIONS_TYPES } from '@/constants/collections';

import getPayload from '@/lib/getPayload';
import {
  addToCollection,
  deleteFromCollection,
  deletePublicFile,
  getCollection,
  updateCollection,
} from '@/lib/jsonDb';
import { saveBase64Image } from '@/lib/saveImage';
import { NextRequest, NextResponse } from 'next/server';

const uploadPhoto = async (image: string) => {
  try {
    const { publicPath } = saveBase64Image(image, {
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

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id: user_id } = await getPayload(req);

    const { name, lastname, img, id: profile_id, old_img } = body;

    const url = await uploadPhoto(img);

    if (old_img) {
      try {
        await deletePublicFile(old_img);
      } catch {}
    }

    const data = {
      ...(name && { name }),
      ...(lastname && { lastname }),
      ...(img && { img: url }),
    };

    await updateCollection('users.profiles', data, {
      ids: [user_id, profile_id],
    });

    return NextResponse.json({});
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const url = req.nextUrl;
    const pageParam = url.searchParams.get('page');
    const search = url.searchParams.get('search')?.toLowerCase() || '';

    const page = pageParam ? parseInt(pageParam, 10) : 1;
    if (page < 1) throw new Error('Невірний параметр page');

    const collectionName = url.searchParams.get('collection') as COLLECTIONS_TYPES;
    if (!collectionName) throw new Error('Не вказана колекція');

    const { id: user_id } = await getPayload(req);

    const data = await getCollection('users.profiles', {
      ids: [user_id],
      filter: [{ name: search }, { lastname: search }],
    });

    return NextResponse.json({ profiles: data });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json();
    const { id: user_id } = await getPayload(req);

    const { id: profile_id, img } = body;

    if (img) {
      try {
        await deletePublicFile(img);
      } catch {}
    }

    const profiles = await deleteFromCollection('users.profiles', { ids: [user_id, profile_id] });
    return NextResponse.json({ profiles });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}
