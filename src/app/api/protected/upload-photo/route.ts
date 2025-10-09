import { NextRequest, NextResponse } from 'next/server';
import { saveImg } from '@/lib/saveImg';
import getPayload from '@/lib/getPayload';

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
    console.log(1);
    const message = err instanceof Error ? err.message : 'Сталася невідома помилка';
    return NextResponse.json({ message }, { status: 409 });
  }
}
