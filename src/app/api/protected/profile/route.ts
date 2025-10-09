import { COLLECTIONS_TYPES } from '@/constants/collections';

import getPayload from '@/lib/getPayload';
import {
  addToCollection,
  deleteFromCollection,
  deletePublicFile,
  getCollection,
  updateCollection,
} from '@/lib/jsonDb';
import { saveImg } from '@/lib/saveImg';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { id: user_id } = await getPayload(req);

    const formData = await req.formData();
    const name = formData.get('name') as string;
    const lastname = formData.get('lastname') as string;
    const img = formData.get('img') as File | null;

    if (!name || !lastname) {
      return NextResponse.json({ message: 'Імʼя та прізвище обовʼязкові' }, { status: 400 });
    }

    let imageUrl: string | null = null;

    if (img) {
      const { publicPath } = await saveImg(img, { folder: 'profiles' });
      imageUrl = publicPath;
    }

    const profiles = await addToCollection(
      'users.profiles',
      { name, lastname, img: imageUrl },
      { ids: [user_id] }
    );
    return NextResponse.json({ profiles, message: 'Профіль створено' });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id: user_id } = await getPayload(req);

    const formData = await req.formData();
    const name = formData.get('name') as string;
    const profile_id = formData.get('id') as string;
    const lastname = formData.get('lastname') as string;
    const old_img = formData.get('old_img') as string;
    const img = formData.get('img') as File | null;

    if (old_img) {
      try {
        await deletePublicFile(old_img);
      } catch {}
    }

    let imageUrl: string | null = null;

    if (img) {
      const { publicPath } = await saveImg(img, { folder: 'profiles' });
      imageUrl = '/api/uploads' + publicPath;
    }

    const data = {
      ...(name && { name }),
      ...(lastname && { lastname }),
      ...(img && { img: imageUrl }),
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
