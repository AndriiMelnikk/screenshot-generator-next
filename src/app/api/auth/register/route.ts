import { addToCollection } from '@/lib/jsonDb';
import SetToken from '@/lib/setToken';
import bcrypt from 'bcryptjs';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const schema = z.object({
      name: z.string().min(1, 'Імʼя обовʼязкове'),
      password: z.string().min(6, 'Пароль має містити мінімум 6 символів'),
    });
    const { name, password } = schema.parse(body);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await addToCollection(
      'users',
      { name, password: hashedPassword },
      { uniqueFields: ['name'] }
    );

    const response = SetToken({ id: user.id, name: user.name });

    return response;
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ message: err.errors[0]?.message || 'Некоректні дані' }, { status: 400 });
    }
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}