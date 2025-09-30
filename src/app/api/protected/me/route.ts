import { initDB } from '@/lib/jsonDb';
import { NextResponse } from 'next/server';

export async function GET() {
  const init = await initDB();
  return NextResponse.json({ init });
}
