import fs from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  if (req.method !== 'POST') {
    return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405 });
  }

  const { image } = await req.json();

  if (!image) {
    return NextResponse.json({ error: 'No image provided' }, { status: 400 });
  }

  const base64Data = image.replace(/^data:image\/png;base64,/, '');

  const folderPath = path.join(process.cwd(), '', 'screenshots');
  if (!fs.existsSync(folderPath)) fs.mkdirSync(folderPath, { recursive: true });

  const fileName = `screenshot-${Date.now()}.png`;
  const filePath = path.join(folderPath, fileName);

  fs.writeFileSync(filePath, base64Data, 'base64');

  return NextResponse.json({ success: true, url: `/screenshots/${fileName}` }, { status: 200 });
}
