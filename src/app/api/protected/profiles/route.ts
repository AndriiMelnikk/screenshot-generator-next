import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const user = (req as any).user;
  return NextResponse.json({ user });
}
