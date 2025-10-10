import fs from 'fs';
import path from 'path';
import mime from 'mime-types';

type SaveFileOptions = {
  folder?: string;
  prefix?: string;
  extension?: string;
};

/**
 * Зберігає файл (Buffer або File) у папку uploads/...
 * Повертає { fileName, filePath, publicPath }
 */
export async function saveImg(file: File, options: SaveFileOptions = {}) {
  const { folder = 'photo', prefix = 'img' } = options;

  // Basic validations
  const maxSizeBytes = 5 * 1024 * 1024; // 5MB
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const size: number = (file as any).size ?? 0;
  if (size <= 0) {
    throw new Error('Порожній файл');
  }
  if (size > maxSizeBytes) {
    throw new Error('Файл завеликий');
  }

  const detectedExt = mime.extension(file.type || '') || file.name.split('.').pop() || 'png';
  const safeExt = (options.extension || detectedExt).toLowerCase();
  const allowed = new Set(['png', 'jpg', 'jpeg', 'webp']);
  if (!allowed.has(safeExt)) {
    throw new Error('Непідтримуваний тип файлу');
  }

  const fileName = `${prefix}_${Date.now()}.${safeExt}`;
  const uploadDir = path.join(process.cwd(), 'uploads', folder);

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const filePath = path.join(uploadDir, fileName);
  await fs.promises.writeFile(filePath, buffer);

  const publicPath = `/${folder}/${fileName}`;

  return { fileName, filePath, publicPath: '/api/uploads' + publicPath };
}
