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