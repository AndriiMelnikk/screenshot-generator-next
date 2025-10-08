import { NextRequest, NextResponse } from 'next/server';
import bcryptjs from 'bcryptjs';

import { readDB } from '@/lib/jsonDb';
import SetToken from '@/lib/setToken';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, password } = body;

    const db = await readDB();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const user = db.users?.find((u: any) => u.name === name);
    if (!user) return NextResponse.json({ message: 'Користувач не знайдений' }, { status: 401 });

    const match = await bcryptjs.compare(password, user.password);
    if (!match) return NextResponse.json({ message: 'Невірний пароль' }, { status: 401 });

    const response = SetToken({ id: user.id, name: user.name });

    return response;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 500 });
  }
}
