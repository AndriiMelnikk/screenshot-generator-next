import { NextRequest, NextResponse } from 'next/server';
import { saveImg } from '@/lib/saveImg';
import getPayload from '@/lib/getPayload';
import path from 'path';
import fs from 'fs';

export async function POST(req: NextRequest) {
  try {
    const { id: user_id } = await getPayload(req);
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ message: 'Файл не передано' }, { status: 400 });
    }
    const { publicPath } = await saveImg(file, { folder: 'message', prefix: user_id });

    return NextResponse.json({ url: publicPath });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { id: user_id } = await getPayload(req);

    if (!user_id) {
      return NextResponse.json({ message: 'Користувач не знайдений' }, { status: 400 });
    }

    const messagesDir = path.join(process.cwd(), 'public', 'message');

    if (!fs.existsSync(messagesDir)) {
      return NextResponse.json({ count: 0 });
    }

    const files = fs.readdirSync(messagesDir);

    const userFiles = files.filter((file) => file.startsWith(`${user_id}`));

    const count = userFiles.length;

    return NextResponse.json({ count: count });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 500 });
  }
}
