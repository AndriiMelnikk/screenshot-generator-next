// src/app/api/uploads/[...param]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';
import mime from 'mime-types';

export async function GET(request: NextRequest, context: { params: Promise<{ param: string[] }> }) {
  // === ВИПРАВЛЕННЯ: Додайте await перед доступом до параметрів ===
  // Хоча це може здаватися дивним, це вимога Next.js для синхронізації
  // доступу до динамічних параметрів маршруту.

  // Перевірка наявності об'єкта params та його властивості param
  const { param } = await context.params;
  if (!param) {
    return new NextResponse('Invalid route parameters', { status: 400 });
  }

  // !!! Використовуйте params.param безпосередньо, без деструктуризації await,
  // оскільки 'params' вже передано як другий аргумент.
  // Попередня помилка була хибно витлумачена Next.js.

  const filePathSegments = param;

  // Sanitize segments to prevent path traversal
  if (!Array.isArray(filePathSegments) || filePathSegments.some((seg) => seg.includes('..') || seg.includes('/'))) {
    return new NextResponse('Invalid path', { status: 400 });
  }

  if (!filePathSegments || filePathSegments.length === 0) {
    return new NextResponse('File path is missing', { status: 400 });
  }

  // 1. Формування повного шляху до файлу
  const fullFilePath = path.join(process.cwd(), 'uploads', ...filePathSegments);

  // *** ДІАГНОСТИКА: ЛОГУВАННЯ ***
  // console.log('Очікуваний повний шлях:', fullFilePath);
  // *****************************

  const contentType = mime.lookup(fullFilePath);

  if (!fs.existsSync(fullFilePath) || !contentType) {
    console.error(`404: Файл не знайдено за шляхом: ${fullFilePath}`);
    return new NextResponse('Not found or unsupported file type', { status: 404 });
  }

  try {
    // 2. Читання файлу (використовуємо синхронний метод для простоти)
    const fileBuffer = fs.readFileSync(fullFilePath);

    // 3. Відповідь у форматі NextResponse
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Disposition': 'inline',
      },
    });
  } catch (error) {
    console.error('Error reading or sending file:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
