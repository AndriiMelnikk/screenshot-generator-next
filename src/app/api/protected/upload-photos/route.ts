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
    const { publicPath } = await saveImg(file, { folder: 'messages', prefix: `${user_id}_` });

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

    const messagesDir = path.join(process.cwd(), 'uploads', 'messages');

    if (!fs.existsSync(messagesDir)) {
      return NextResponse.json({ count: 0 });
    }

    const files = fs.readdirSync(messagesDir);

    const userFiles = files.filter((file) => file.startsWith(`${user_id}_`));

    const count = userFiles.length;

    return NextResponse.json({ count: count });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id: user_id } = await getPayload(req);

    if (!user_id) {
      return NextResponse.json({ message: 'Користувач не знайдений' }, { status: 400 });
    }

    const messagesDir = path.join(process.cwd(), 'uploads', 'messages');

    if (!fs.existsSync(messagesDir)) {
      return NextResponse.json({ deletedCount: 0 });
    }
    const files = fs.readdirSync(messagesDir);

    const userFiles = files.filter((file) => file.startsWith(`${user_id}_`));

    let deletedCount = 0;
    userFiles.forEach((file) => {
      const filePath = path.join(messagesDir, file);
      try {
        fs.unlinkSync(filePath);
        deletedCount++;
      } catch (err) {
        console.error(`Не вдалося видалити файл ${file}:`, err);
      }
    });

    return NextResponse.json({ message: 'Кеш почищено', deletedCount });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 500 });
  }
}
