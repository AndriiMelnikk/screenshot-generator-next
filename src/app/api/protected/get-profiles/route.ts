import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/jsonDb';
import { COLLECTIONS_TYPES } from '@/constants/collections';
import getPayload from '@/lib/getPayload';

const PAGE_SIZE = 10;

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

    const data = await getCollection('users.profiles', { ids: [user_id] });

    return NextResponse.json({ profiles: data });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}
